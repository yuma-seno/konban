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

describe('deleteEverything', () => {
  it('同期先を消せたら、端末の行も消す', async () => {
    const { data, drive } = await seeded(true);
    let cleared = 0;

    const result = await deleteEverything(data, async () => {
      cleared += 1;
    });

    expect(result).toEqual({ status: 'deleted' });
    expect(drive.removes).toBe(1);
    expect(cleared).toBe(1);
    expect(await listProfiles(data)).toEqual([]);
  });

  it('同期先を消せなかったら、端末の行には触れずに失敗を返す', async () => {
    const { data, drive } = await seeded(true);
    drive.failure = new Error('通信できません');
    let cleared = 0;

    const result = await deleteEverything(data, async () => {
      cleared += 1;
    });

    // ここで端末を先に消すと、次の起動で Drive から古い文書が戻ってくる。
    expect(result).toEqual({ status: 'pending', reason: 'offline' });
    expect(cleared).toBe(0);
    expect(await listProfiles(data)).toHaveLength(1);
  });

  it('サインインしていなければ、端末の行を消して終わる', async () => {
    const { data, drive } = await seeded(false);
    let cleared = 0;

    const result = await deleteEverything(data, async () => {
      cleared += 1;
    });

    expect(result).toEqual({ status: 'deleted' });
    expect(drive.removes).toBe(0);
    expect(cleared).toBe(1);
    expect(await listPantry(data)).toEqual([]);
  });
});
