import { describe, expect, it } from 'vitest';

import { emptyUserData, parseUserData } from './document';
import {
  listProfiles,
  loadActiveProfile,
  loadProfile,
  saveProfile,
  setActiveProfile,
  toNutritionProfile,
  updateProfile,
} from './profiles';
import { openTestAppData } from './testing';

/** 想定利用者(ボディメイク層)の1日ぶんの目安。 */
const TARGETS = { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 };

/** 端末に残った文書を、開き直したデータ層から読む(アプリを立ち上げ直したのと同じ)。 */
function reopen(content: string | null) {
  return openTestAppData({ local: parseUserData(content ?? '') ?? emptyUserData() }).data;
}

describe('profiles', () => {
  it('保存したプロフィールを、保存した順に読み出せる', async () => {
    const { data } = openTestAppData();

    const first = await saveProfile(data, { name: 'ゆうま', targets: TARGETS });
    const second = await saveProfile(data, {
      name: '妹',
      targets: { kcal: 1800, proteinG: 55, fatG: 55, carbsG: 250 },
      avoidTags: ['卵', '乳'],
      maxPrepMin: 20,
    });

    expect(await listProfiles(data)).toEqual([
      {
        id: first,
        name: 'ゆうま',
        targets: TARGETS,
        avoidTags: [],
        maxPrepMin: null,
        active: true,
        sex: null,
        age: null,
        goal: null,
        heightCm: null,
        weightKg: null,
        activity: null,
        createdAt: expect.any(String),
      },
      {
        id: second,
        name: '妹',
        targets: { kcal: 1800, proteinG: 55, fatG: 55, carbsG: 250 },
        avoidTags: ['卵', '乳'],
        maxPrepMin: 20,
        active: false,
        sex: null,
        age: null,
        goal: null,
        heightCm: null,
        weightKg: null,
        activity: null,
        createdAt: expect.any(String),
      },
    ]);
  });

  it('年齢と性別を保存して読み出せる(#135 の基準値に使う)', async () => {
    const { data } = openTestAppData();
    const id = await saveProfile(data, { name: 'ゆうま', targets: TARGETS, sex: 'female', age: 34 });

    expect(await loadProfile(data, id)).toMatchObject({ sex: 'female', age: 34 });

    await updateProfile(data, id, { name: 'ゆうま', targets: TARGETS, sex: 'male', age: 35 });
    expect(await loadProfile(data, id)).toMatchObject({ sex: 'male', age: 35 });
  });

  it('性別を渡さなければ null のまま。あとから入れた値で上書きされない(#135)', async () => {
    const { data } = openTestAppData();
    const id = await saveProfile(data, { name: 'ゆうま', targets: TARGETS });

    expect(await loadProfile(data, id)).toMatchObject({ sex: null, age: null });

    // 画面から性別を選ばずに保存し直しても、既定値で埋まらない。
    await updateProfile(data, id, { name: 'ゆうま', targets: TARGETS, age: 34 });
    expect(await loadProfile(data, id)).toMatchObject({ sex: null, age: 34 });
  });

  it('目的(3択)を保存して読み出せる(#135 の初期設定)', async () => {
    const { data } = openTestAppData();
    const id = await saveProfile(data, { name: 'ゆうま', targets: TARGETS, goal: 'build' });

    expect(await loadProfile(data, id)).toMatchObject({ goal: 'build' });

    await updateProfile(data, id, { name: 'ゆうま', targets: TARGETS, goal: 'lose' });
    expect(await loadProfile(data, id)).toMatchObject({ goal: 'lose' });
  });

  it('からだのこと(身長・体重・活動量)を保存して読み出せる(#135)', async () => {
    const { data } = openTestAppData();
    const id = await saveProfile(data, {
      name: 'ゆうま',
      targets: TARGETS,
      sex: 'male',
      age: 41,
      goal: 'lose',
      heightCm: 178,
      weightKg: 74.5,
      activity: 'high',
    });

    expect(await loadProfile(data, id)).toMatchObject({
      heightCm: 178,
      weightKg: 74.5,
      activity: 'high',
    });

    await updateProfile(data, id, {
      name: 'ゆうま',
      targets: TARGETS,
      heightCm: 179,
      weightKg: 73,
      activity: 'normal',
    });
    expect(await loadProfile(data, id)).toMatchObject({
      heightCm: 179,
      weightKg: 73,
      activity: 'normal',
    });
  });

  it('1人ずつ読み出せる。無い id は null', async () => {
    const { data } = openTestAppData();
    const id = await saveProfile(data, { name: 'ゆうま', targets: TARGETS, avoidTags: ['えび'] });

    expect(await loadProfile(data, id)).toMatchObject({ name: 'ゆうま', avoidTags: ['えび'] });
    expect(await loadProfile(data, 'いない-id')).toBeNull();
  });

  it('エンジンに渡す形へ変換する(制限なしは調理時間の項を持たない)', async () => {
    const { data } = openTestAppData();
    const free = await loadProfile(
      data,
      await saveProfile(data, { name: 'ゆうま', targets: TARGETS }),
    );
    const limited = await loadProfile(
      data,
      await saveProfile(data, { name: '妹', targets: TARGETS, avoidTags: ['卵'], maxPrepMin: 20 }),
    );

    expect(toNutritionProfile(free!)).toEqual({ targets: TARGETS, avoidTags: [] });
    expect(toNutritionProfile(limited!)).toEqual({
      targets: TARGETS,
      avoidTags: ['卵'],
      maxPrepMin: 20,
    });
  });

  it('書き換えても人は増えず、id と作成日時はそのまま', async () => {
    const { data } = openTestAppData();
    const id = await saveProfile(data, { name: 'ゆうま', targets: TARGETS, avoidTags: ['えび'] });
    const [before] = await listProfiles(data);

    await updateProfile(data, id, {
      name: 'ゆうま(減量中)',
      targets: { kcal: 1500, proteinG: 90, fatG: 40, carbsG: 150 },
      avoidTags: ['えび', '卵'],
      maxPrepMin: 15,
    });

    expect(await listProfiles(data)).toEqual([
      {
        id,
        name: 'ゆうま(減量中)',
        targets: { kcal: 1500, proteinG: 90, fatG: 40, carbsG: 150 },
        avoidTags: ['えび', '卵'],
        maxPrepMin: 15,
        active: true,
        sex: null,
        age: null,
        goal: null,
        heightCm: null,
        weightKg: null,
        activity: null,
        createdAt: before.createdAt,
      },
    ]);
  });

  it('書き換えで避けたいタグと調理時間の上限を外すと、空と制限なしに戻る', async () => {
    const { data } = openTestAppData();
    const id = await saveProfile(data, {
      name: '妹',
      targets: TARGETS,
      avoidTags: ['卵'],
      maxPrepMin: 20,
    });

    await updateProfile(data, id, { name: '妹', targets: TARGETS });

    expect(await loadProfile(data, id)).toMatchObject({ avoidTags: [], maxPrepMin: null });
  });

  it('最初の1人が献立を組む相手になり、切り替えると1人だけが選ばれる', async () => {
    const { data } = openTestAppData();
    const first = await saveProfile(data, { name: 'ゆうま', targets: TARGETS });
    const second = await saveProfile(data, { name: '妹', targets: TARGETS });

    expect((await loadActiveProfile(data))?.id).toBe(first);

    await setActiveProfile(data, second);
    expect((await loadActiveProfile(data))?.id).toBe(second);
    // 選ばれていない人は active が下りる。
    expect((await loadProfile(data, first))?.active).toBe(false);
  });

  it('誰も選んでいなければ先頭の1人を使う', async () => {
    const { data } = openTestAppData();
    const id = await saveProfile(data, { name: 'ゆうま', targets: TARGETS });

    await setActiveProfile(data, 'いない-id');
    expect((await loadActiveProfile(data))?.id).toBe(id);
  });

  it('端末に書いた内容は、開き直したデータ層からも同じように読める', async () => {
    const { data, file } = openTestAppData();
    const id = await saveProfile(data, {
      name: 'ゆうま',
      targets: TARGETS,
      avoidTags: ['卵'],
      sex: 'female',
      goal: 'maintain',
    });

    expect(await loadProfile(reopen(file.content), id)).toMatchObject({
      name: 'ゆうま',
      targets: TARGETS,
      avoidTags: ['卵'],
      sex: 'female',
      goal: 'maintain',
      active: true,
    });
  });
});
