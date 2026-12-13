import { describe, expect, it } from 'vitest';

import { openTestAppDb } from '../testing';
import { listProfiles, loadProfile, saveProfile, toNutritionProfile, updateProfile } from './profiles';

/** 想定利用者(ボディメイク層)の1日ぶんの目安。 */
const TARGETS = { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 };

describe('profiles', () => {
  it('保存したプロフィールを、保存した順に読み出せる', async () => {
    const { db } = await openTestAppDb();

    const first = await saveProfile(db, { name: 'ゆうま', targets: TARGETS });
    const second = await saveProfile(db, {
      name: '妹',
      targets: { kcal: 1800, proteinG: 55, fatG: 55, carbsG: 250 },
      avoidTags: ['卵', '乳'],
      maxPrepMin: 20,
    });

    expect(await listProfiles(db)).toEqual([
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
    const { db } = await openTestAppDb();
    const id = await saveProfile(db, { name: 'ゆうま', targets: TARGETS, sex: 'female', age: 34 });

    expect(await loadProfile(db, id)).toMatchObject({ sex: 'female', age: 34 });

    await updateProfile(db, id, { name: 'ゆうま', targets: TARGETS, sex: 'male', age: 35 });
    expect(await loadProfile(db, id)).toMatchObject({ sex: 'male', age: 35 });
  });

  it('性別を渡さなければ null のまま。あとから入れた値で上書きされない(#135)', async () => {
    const { db } = await openTestAppDb();
    const id = await saveProfile(db, { name: 'ゆうま', targets: TARGETS });

    expect(await loadProfile(db, id)).toMatchObject({ sex: null, age: null });

    // 画面から性別を選ばずに保存し直しても、既定値で埋まらない。
    await updateProfile(db, id, { name: 'ゆうま', targets: TARGETS, age: 34 });
    expect(await loadProfile(db, id)).toMatchObject({ sex: null, age: 34 });
  });

  it('目的(3択)を保存して読み出せる(#135 の初期設定)', async () => {
    const { db } = await openTestAppDb();
    const id = await saveProfile(db, { name: 'ゆうま', targets: TARGETS, goal: 'build' });

    expect(await loadProfile(db, id)).toMatchObject({ goal: 'build' });

    await updateProfile(db, id, { name: 'ゆうま', targets: TARGETS, goal: 'lose' });
    expect(await loadProfile(db, id)).toMatchObject({ goal: 'lose' });
  });

  it('からだのこと(身長・体重・活動量)を保存して読み出せる(#135)', async () => {
    const { db } = await openTestAppDb();
    const id = await saveProfile(db, {
      name: 'ゆうま',
      targets: TARGETS,
      sex: 'male',
      age: 41,
      goal: 'lose',
      heightCm: 178,
      weightKg: 74.5,
      activity: 'high',
    });

    expect(await loadProfile(db, id)).toMatchObject({
      heightCm: 178,
      weightKg: 74.5,
      activity: 'high',
    });

    await updateProfile(db, id, {
      name: 'ゆうま',
      targets: TARGETS,
      heightCm: 179,
      weightKg: 73,
      activity: 'normal',
    });
    expect(await loadProfile(db, id)).toMatchObject({
      heightCm: 179,
      weightKg: 73,
      activity: 'normal',
    });
  });

  it('1件ずつ読み出せる。無い id は null', async () => {
    const { db } = await openTestAppDb();
    const id = await saveProfile(db, { name: 'ゆうま', targets: TARGETS, avoidTags: ['えび'] });

    expect(await loadProfile(db, id)).toMatchObject({ name: 'ゆうま', avoidTags: ['えび'] });
    expect(await loadProfile(db, id + 1)).toBeNull();
  });

  it('エンジンに渡す形へ変換する(制限なしは調理時間の項を持たない)', async () => {
    const { db } = await openTestAppDb();
    const free = await loadProfile(db, await saveProfile(db, { name: 'ゆうま', targets: TARGETS }));
    const limited = await loadProfile(
      db,
      await saveProfile(db, { name: '妹', targets: TARGETS, avoidTags: ['卵'], maxPrepMin: 20 }),
    );

    expect(toNutritionProfile(free!)).toEqual({ targets: TARGETS, avoidTags: [] });
    expect(toNutritionProfile(limited!)).toEqual({
      targets: TARGETS,
      avoidTags: ['卵'],
      maxPrepMin: 20,
    });
  });

  it('書き換えても行は増えず、id と作成日時はそのまま', async () => {
    const { db } = await openTestAppDb();
    const id = await saveProfile(db, { name: 'ゆうま', targets: TARGETS, avoidTags: ['えび'] });
    const [before] = await listProfiles(db);

    await updateProfile(db, id, {
      name: 'ゆうま(減量中)',
      targets: { kcal: 1500, proteinG: 90, fatG: 40, carbsG: 150 },
      avoidTags: ['えび', '卵'],
      maxPrepMin: 15,
    });

    expect(await listProfiles(db)).toEqual([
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
    const { db } = await openTestAppDb();
    const id = await saveProfile(db, { name: '妹', targets: TARGETS, avoidTags: ['卵'], maxPrepMin: 20 });

    await updateProfile(db, id, { name: '妹', targets: TARGETS });

    expect(await loadProfile(db, id)).toMatchObject({ avoidTags: [], maxPrepMin: null });
  });
});
