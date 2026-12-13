import { describe, expect, it } from 'vitest';

import { emptyUserData, serializeUserData, updateSection } from './document';
import type { LegacyRows } from './legacy';
import { listPantry } from './pantry';
import { loadPlan, listPlans } from './plans';
import { listProfiles } from './profiles';
import { openTestAppData, samplePantry, samplePlans, sampleProfile } from './testing';

const EARLIER = '2026-01-01T00:00:00.000Z';

/** `app.db` に残っている行。(1人ぶん・1食の献立・1品のパントリー) */
const LEGACY: LegacyRows = {
  profiles: [
    {
      id: 1,
      name: 'ゆうま',
      kcalTarget: 1900,
      proteinG: 90,
      fatG: 40,
      carbsG: 250,
      avoidTags: ['卵'],
      maxPrepMin: 20,
      active: true,
      sex: 'male',
      age: 34,
      heightCm: 172,
      weightKg: 66,
      activity: 'normal',
      goal: 'maintain',
      createdAt: EARLIER,
    },
  ],
  plans: [{ id: 7, profileId: 1, startDate: '2026-01-05', days: 1, createdAt: EARLIER }],
  mealSlots: [
    {
      planId: 7,
      date: '2026-01-05',
      mealType: 'breakfast',
      recipeId: 'recipe-1',
      name: 'ごはんと味噌汁',
      kcal: 400,
      proteinG: 15,
      fatG: 8,
      carbsG: 65,
      fixed: false,
      label: null,
    },
  ],
  pantryItems: [
    { name: '卵', quantity: 8, purchased: 10, unit: '個', expiresAt: '2026-01-09' },
  ],
};

describe('app.db からの移行', () => {
  it('サインインしていない端末はローカル文書へ写し、Drive は呼ばない', async () => {
    const { data, drive, meta } = openTestAppData({ legacy: LEGACY });

    const [profile] = await listProfiles(data);

    expect(drive.writes).toEqual([]);
    expect(drive.content).toBeNull();
    expect(profile.name).toBe('ゆうま');
    expect(meta.state).toEqual({ migrated: true, reconciled: false });
  });

  it('サインイン済みで同期先が空なら、写した内容をそのまま上げる', async () => {
    const { data, drive } = openTestAppData({ legacy: LEGACY, signedIn: true });

    await data.read();

    const [profile] = await listProfiles(data);
    expect(profile.name).toBe('ゆうま');
    expect(JSON.parse(drive.content ?? '{}').sections.profile.value.members).toHaveLength(1);
    expect(JSON.parse(drive.content ?? '{}').sections.plans.value.plans).toHaveLength(1);
  });

  it('同期先にプロフィールがある端末では移行しない(同じ人が2人になるため)', async () => {
    const remote = updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま(クラウド)'), EARLIER);
    const { data, meta } = openTestAppData({
      legacy: LEGACY,
      signedIn: true,
      remote: serializeUserData(remote),
    });

    expect(await listProfiles(data)).toHaveLength(1);
    expect((await listProfiles(data))[0].name).toBe('ゆうま(クラウド)');
    expect(await listPantry(data)).toEqual([]);
    expect(meta.state.migrated).toBe(false);
  });

  it('端末の文書に既に中身があれば移行しない', async () => {
    const local = updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま(端末)'), EARLIER);
    const { data, meta } = openTestAppData({ legacy: LEGACY, local });

    expect((await listProfiles(data))[0].name).toBe('ゆうま(端末)');
    expect(meta.state.migrated).toBe(false);
  });

  it('印が立っていれば、app.db の行が残っていても写さない', async () => {
    const { data } = openTestAppData({
      legacy: LEGACY,
      migration: { migrated: true, reconciled: true },
    });

    expect(await listProfiles(data)).toEqual([]);
  });

  it('app.db に行が無ければ何もしない', async () => {
    const { data, meta } = openTestAppData();

    expect(await listProfiles(data)).toEqual([]);
    expect(meta.state.migrated).toBe(false);
  });

  it('数値の id は UUID に振り直し、献立は同じ人の uuid を指す', async () => {
    const { data } = openTestAppData({ legacy: LEGACY });

    const [profile] = await listProfiles(data);
    const [plan] = await listPlans(data, profile.id);

    expect(profile.id).not.toBe('1');
    expect(plan.profileId).toBe(profile.id);
    const saved = await loadPlan(data, plan.id);
    expect(saved?.slots).toHaveLength(1);
    expect(saved?.slots[0].nutrition).toEqual({ kcal: 400, proteinG: 15, fatG: 8, carbsG: 65 });
  });

  it('写した献立・買い物・パントリーは、同じ内容で開ける', async () => {
    const { data } = openTestAppData({ legacy: LEGACY });

    const [profile] = await listProfiles(data);
    const latest = await loadPlan(data, (await listPlans(data, profile.id))[0].id);

    expect(latest?.slots).toEqual([
      {
        date: '2026-01-05',
        mealType: 'breakfast',
        recipeId: 'recipe-1',
        name: 'ごはんと味噌汁',
        label: null,
        nutrition: { kcal: 400, proteinG: 15, fatG: 8, carbsG: 65 },
        fixed: false,
      },
    ]);
    expect(await listPantry(data)).toMatchObject([
      { name: '卵', quantity: 8, purchased: 10, unit: '個', expiresAt: '2026-01-09' },
    ]);
  });
});

describe('サインインせずに移行した端末の初回サインイン', () => {
  /** 移行だけ済んだ端末(サインインしていない)。 */
  function migratedOffline(options: { remote?: string | null } = {}) {
    return openTestAppData({ legacy: LEGACY, ...options });
  }

  it('同期先にプロフィールがあれば Drive を採り、移行した分は捨てる', async () => {
    const remote = updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま(クラウド)'), EARLIER);
    const { data, meta, drive } = migratedOffline({ remote: serializeUserData(remote) });
    await data.read();

    const result = await data.signIn();

    expect(result.status).toBe('signed-in');
    expect((await listProfiles(data))[0].name).toBe('ゆうま(クラウド)');
    expect(await listPlans(data, (await listProfiles(data))[0].id)).toEqual([]);
    expect(meta.state).toEqual({ migrated: true, reconciled: true });
    // 移行した献立を Drive へ上げていない。
    expect(JSON.parse(drive.content ?? '{}').sections.plans.value.plans).toEqual([]);
  });

  it('同期先が空なら、移行した内容をそのまま上げる', async () => {
    const { data, drive } = migratedOffline();
    await data.read();

    await data.signIn();

    const [profile] = await listProfiles(data);
    expect(profile.name).toBe('ゆうま');
    expect(JSON.parse(drive.content ?? '{}').sections.profile.value.members).toHaveLength(1);
    expect(await listPantry(data)).toHaveLength(1);
  });

  it('買い物とパントリーは採用規則の対象にせず、通常のマージに任せる', async () => {
    const remote = updateSection(
      updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま(クラウド)'), EARLIER),
      'pantry',
      { items: samplePantry('牛乳') },
      EARLIER,
    );
    const { data } = migratedOffline({ remote: serializeUserData(remote) });
    await data.read();

    await data.signIn();

    // 移行したパントリーは更新時刻が now なので、古い Drive の値に勝つ。
    expect((await listPantry(data)).map((item) => item.name)).toEqual(['卵']);
  });

  it('採用規則のあとは印を立て、以後は普通のマージに任せる', async () => {
    const { data, meta } = migratedOffline();
    await data.read();
    await data.signIn();

    expect(meta.state).toEqual({ migrated: true, reconciled: true });
    expect((await listProfiles(data))[0].name).toBe('ゆうま');
  });
});

describe('同期先にある献立とプロフィール', () => {
  it('同期先の献立が残っていれば、移行した献立で置き換えない', async () => {
    const remote = updateSection(
      updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま(クラウド)'), EARLIER),
      'plans',
      samplePlans('2026-01-03'),
      EARLIER,
    );
    const { data } = openTestAppData({ legacy: LEGACY, remote: serializeUserData(remote) });
    await data.read();

    await data.signIn();

    const [profile] = await listProfiles(data);
    expect(profile.name).toBe('ゆうま(クラウド)');
    expect((await listPlans(data, profile.id)).map((plan) => plan.startDate)).toEqual(['2026-01-03']);
  });
});
