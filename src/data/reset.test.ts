import { describe, expect, it } from 'vitest';

import { openTestAppData } from './testing';
import { deleteEverything } from './reset';
import { listPantry } from './pantry';
import { listProfiles, saveProfile } from './profiles';

const TARGETS = { kcal: 1900, proteinG: 90, fatG: 40, carbsG: 250 };

/** 消す前に、消えるはずのものがある状態を作る。 */
async function seeded(signedIn: boolean) {
  const { data, drive } = openTestAppData({ signedIn });
  await saveProfile(data, { name: 'ゆうま', targets: TARGETS });
  return { data, drive };
}

/** 消えた順に呼ばれた段を記録する。 */
function steps(log: string[], fail: string | null = null) {
  const step = (name: string) => async () => {
    log.push(name);
    if (name === fail) throw new Error('消せませんでした');
  };
  return { clearAppDbRows: step('app.db'), clearMigrationMark: step('印') };
}

describe('deleteEverything', () => {
  it('同期先を消せたら、端末の行を消してから印を消す', async () => {
    const { data, drive } = await seeded(true);
    const log: string[] = [];

    const result = await deleteEverything(data, steps(log));

    expect(result).toEqual({ status: 'deleted' });
    expect(drive.removes).toBe(1);
    expect(log).toEqual(['app.db', '印']);
    expect(await listProfiles(data)).toEqual([]);
  });

  it('同期先を消せなかったら、端末の行にも印にも触れずに失敗を返す', async () => {
    const { data, drive } = await seeded(true);
    drive.failure = new Error('通信できません');
    const log: string[] = [];

    const result = await deleteEverything(data, steps(log));

    // ここで端末を先に消すと、次の起動で Drive から古い文書が戻ってくる。
    expect(result).toEqual({ status: 'pending', reason: 'offline' });
    expect(log).toEqual([]);
    expect(await listProfiles(data)).toHaveLength(1);
  });

  it('サインインしていなければ、端末の行を消して終わる', async () => {
    const { data, drive } = await seeded(false);
    const log: string[] = [];

    const result = await deleteEverything(data, steps(log));

    expect(result).toEqual({ status: 'deleted' });
    expect(drive.removes).toBe(0);
    expect(log).toEqual(['app.db', '印']);
    expect(await listPantry(data)).toEqual([]);
  });

  it('app.db の行を消せなかったら、印は残す(消し残した行を移行し直さない)', async () => {
    const { data } = await seeded(false);
    const log: string[] = [];

    await expect(deleteEverything(data, steps(log, 'app.db'))).rejects.toThrow('消せませんでした');

    // 印が残っていれば、次の起動で消し残した行が文書へ写ることはない。
    expect(log).toEqual(['app.db']);
  });
});
