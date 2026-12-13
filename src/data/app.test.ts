import { describe, expect, it } from 'vitest';

import { listProfiles, saveProfile } from './profiles';
import { openTestAppData } from './testing';

const TARGETS = { kcal: 1900, proteinG: 90, fatG: 40, carbsG: 250 };

describe('appData', () => {
  it('サインインしているかを返す。サインアウトすると していない になる', async () => {
    const { data } = openTestAppData({ signedIn: true });

    expect(await data.signInStatus()).toEqual({ signedIn: true });

    await data.signOut();
    expect(await data.signInStatus()).toEqual({ signedIn: false });
  });

  it('サインアウトすると、覚えていた文書を捨てる', async () => {
    const { data } = openTestAppData({ signedIn: true });
    await saveProfile(data, { name: 'ゆうま', targets: TARGETS });
    expect(await listProfiles(data)).toHaveLength(1);

    await data.signOut();

    // サインアウトは端末のキャッシュも消す(`store.ts`)。写しが残ると、次の `read` が
    // 前のアカウントの文書を返してしまう。
    expect(await listProfiles(data)).toEqual([]);
  });
});
