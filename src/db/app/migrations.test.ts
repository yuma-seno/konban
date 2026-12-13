import { DatabaseSync } from 'node:sqlite';

import { describe, expect, it } from 'vitest';

import { appMigrations, migrateAppDb, type Migration } from './migrations';
import { nodeSqlRunner, tableColumnNames, tableNames } from '../testing';

const latestVersion = appMigrations[appMigrations.length - 1].version;

function userVersion(db: DatabaseSync): number {
  const row = db.prepare('PRAGMA user_version').get();
  return Number(row?.user_version ?? 0);
}

describe('migrateAppDb', () => {
  it('空の DB にすべて適用し、版を最新にする', async () => {
    const db = new DatabaseSync(':memory:');

    await expect(migrateAppDb(nodeSqlRunner(db))).resolves.toBe(latestVersion);

    expect(userVersion(db)).toBe(latestVersion);
    expect(tableColumnNames(db, 'profiles')).toContain('kcal_target');
  });

  it('2 回目は何も適用しない', async () => {
    const db = new DatabaseSync(':memory:');
    const runner = nodeSqlRunner(db);
    await migrateAppDb(runner);

    // 適用し直せば CREATE TABLE が「もうある」で落ちる。
    await expect(migrateAppDb(runner)).resolves.toBe(latestVersion);

    expect(userVersion(db)).toBe(latestVersion);
  });

  it('適用済みより新しいものだけを流す', async () => {
    const db = new DatabaseSync(':memory:');
    db.exec('PRAGMA user_version = 1');
    const migrations: Migration[] = [
      { version: 1, sql: 'CREATE TABLE one (id INTEGER);' },
      { version: 2, sql: 'CREATE TABLE two (id INTEGER);' },
      { version: 3, sql: 'INSERT INTO two (id) VALUES (7);' },
    ];

    await expect(migrateAppDb(nodeSqlRunner(db), migrations)).resolves.toBe(3);

    expect(tableNames(db)).toEqual(['two']);
    expect(db.prepare('SELECT id FROM two').all()).toEqual([{ id: 7 }]);
    expect(userVersion(db)).toBe(3);
  });

  it('途中で失敗したマイグレーションは巻き戻し、版を上げない', async () => {
    const db = new DatabaseSync(':memory:');
    const migrations: Migration[] = [
      { version: 1, sql: 'CREATE TABLE one (id INTEGER);' },
      { version: 2, sql: 'CREATE TABLE two (id INTEGER); THIS IS NOT SQL;' },
    ];

    await expect(migrateAppDb(nodeSqlRunner(db), migrations)).rejects.toThrow();

    expect(userVersion(db)).toBe(1);
    expect(tableNames(db)).toEqual(['one']);
  });

  it('途中の版まで適用した DB に、残りを足せる', async () => {
    const db = new DatabaseSync(':memory:');
    await migrateAppDb(nodeSqlRunner(db), appMigrations.slice(0, 1));
    // 版 1 の時点のプロフィール。列を足すマイグレーションで消えないことを見る。
    db.exec(
      `INSERT INTO profiles (name, kcal_target, protein_g, fat_g, carbs_g, created_at)
       VALUES ('ゆうま', 1600, 60, 50, 230, '2026-01-01T00:00:00.000Z')`,
    );

    await expect(migrateAppDb(nodeSqlRunner(db))).resolves.toBe(latestVersion);

    // AUTOINCREMENT を使うと SQLite 自身が sqlite_sequence を作る。
    expect(tableNames(db).filter((name) => !name.startsWith('sqlite_'))).toEqual([
      'meal_slots',
      'pantry_items',
      'plans',
      'profiles',
    ]);
    expect(db.prepare('SELECT name, avoid_tags, max_prep_min FROM profiles').all()).toEqual([
      { name: 'ゆうま', avoid_tags: '[]', max_prep_min: null },
    ]);
  });

  it('版5の端末にも、あとから足した列と表が入る', async () => {
    const db = new DatabaseSync(':memory:');
    const runner = nodeSqlRunner(db);
    // からだのこと(#135)まで適用した端末。ここへ `active` とパントリーが後追いで入る。
    await migrateAppDb(runner, appMigrations.slice(0, 5));
    db.exec(
      `INSERT INTO profiles (name, kcal_target, protein_g, fat_g, carbs_g, created_at)
       VALUES ('ゆうま', 1600, 60, 50, 230, '2026-01-01T00:00:00.000Z')`,
    );
    expect(tableColumnNames(db, 'profiles')).not.toContain('active');

    await expect(migrateAppDb(runner)).resolves.toBe(latestVersion);

    expect(tableColumnNames(db, 'profiles')).toContain('active');
    expect(tableNames(db)).toContain('pantry_items');
    // 既にいる1人が、そのまま献立を組む相手になる。
    expect(db.prepare('SELECT active FROM profiles').all()).toEqual([{ active: 1 }]);
  });

  it('版は 1 からの連番(飛び番や重複は静かに飛ばされる)', () => {
    expect(appMigrations.map((migration) => migration.version)).toEqual(
      appMigrations.map((_, index) => index + 1),
    );
  });
});
