/**
 * app.db(ユーザーデータ)のマイグレーション。
 *
 * 適用済みの版は SQLite 自身が持つ `PRAGMA user_version` に記録する。版は 1 から
 * 連番で、`appMigrations` の順に適用する。
 *
 * drizzle-kit の生成するマイグレーションは使っていない。React Native では生成された
 * SQL を babel-plugin-inline-import で JS に埋めこむ工程が要り、Babel と Metro の
 * 設定を両方足すことになる。いま足す SQL は数行なので、工程を増やすより、実行する
 * SQL がそのままコードに読める形で持つほうが安全に読める。
 */

/** SQL を実行できる最小の口。expo-sqlite の SQLiteDatabase がそのまま満たす。 */
export type SqlRunner = {
  execAsync(source: string): Promise<void>;
  getFirstAsync<T>(source: string): Promise<T | null>;
};

export type Migration = {
  /** 1 から連番。適用済みの版と比べて大きいものだけを流す。 */
  readonly version: number;
  readonly sql: string;
};

export const appMigrations: readonly Migration[] = [
  {
    version: 1,
    sql: `
      CREATE TABLE profiles (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        kcal_target INTEGER NOT NULL,
        protein_g INTEGER NOT NULL,
        fat_g INTEGER NOT NULL,
        carbs_g INTEGER NOT NULL,
        created_at TEXT NOT NULL
      );
    `,
  },
];

/**
 * 未適用のマイグレーションを順に流し、適用後の版を返す。
 * 1 件ごとにトランザクションを切り、途中で失敗したらその 1 件を巻き戻す。
 */
export async function migrateAppDb(
  db: SqlRunner,
  migrations: readonly Migration[] = appMigrations,
): Promise<number> {
  const current = await readVersion(db);
  const pending = migrations.filter((migration) => migration.version > current);

  for (const migration of pending) {
    await db.execAsync('BEGIN');
    try {
      await db.execAsync(migration.sql);
      // `PRAGMA user_version` は値をバインドできない。埋まるのは上の定義にある
      // 番号だけで、外から来た値は入らない。
      await db.execAsync(`PRAGMA user_version = ${migration.version}`);
      await db.execAsync('COMMIT');
    } catch (error) {
      await db.execAsync('ROLLBACK');
      throw error;
    }
  }

  return pending.at(-1)?.version ?? current;
}

async function readVersion(db: SqlRunner): Promise<number> {
  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  return row?.user_version ?? 0;
}
