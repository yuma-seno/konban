/**
 * プロフィールの保存と読み出し(親 Issue §3.1 の入力層の土台)。
 *
 * 保存する形(`ProfileInput`)と読み出した形(`StoredProfile`)を分けてある。id と
 * 作成日時は DB が決めるので、保存する側は渡さない。エンジンが受け取る
 * `NutritionProfile` への変換は `toNutritionProfile` の1か所だけに置き、
 * 避けたいタグや調理時間の上限を呼び出し側が渡し忘れないようにする。
 */
import { asc, eq } from 'drizzle-orm';

import type { Activity, Goal, Sex } from '../../profile/estimate';
import type { NutritionProfile, NutritionTargets } from '../../solver/types';
import type { AppDatabase } from './driver';
import { profiles, type Profile } from './schema';

/** 保存するプロフィール。 */
export interface ProfileInput {
  name: string;
  /** 1日あたりの目標。 */
  targets: NutritionTargets;
  /** 避けたい食材・アレルギー。省略時は空。 */
  avoidTags?: readonly string[];
  /** 1食の調理時間の上限(分)。省略時は制限なし。 */
  maxPrepMin?: number;
  /** 性別と年齢。ビタミン・ミネラルの基準値を引くのに使う(#135)。 */
  sex?: Sex;
  age?: number;
  /** 目的。省略時は null(目標は渡された値をそのまま使う)。 */
  goal?: Goal;
  /** からだのこと。身長・体重・活動量。省略時は null。 */
  heightCm?: number;
  weightKg?: number;
  activity?: Activity;
}

/** 保存済みのプロフィール。 */
export interface StoredProfile {
  id: number;
  name: string;
  targets: NutritionTargets;
  avoidTags: string[];
  maxPrepMin: number | null;
  /** いま献立を組んでいる相手か。 */
  active: boolean;
  /** 未入力なら null(基準値を引けない)。 */
  sex: Sex | null;
  age: number | null;
  goal: Goal | null;
  heightCm: number | null;
  weightKg: number | null;
  activity: Activity | null;
  createdAt: string;
}

/** プロフィールを保存し、その id を返す。 */
export async function saveProfile(db: AppDatabase, input: ProfileInput): Promise<number> {
  const [row] = await db
    .insert(profiles)
    .values({
      name: input.name,
      kcalTarget: input.targets.kcal,
      proteinG: input.targets.proteinG,
      fatG: input.targets.fatG,
      carbsG: input.targets.carbsG,
      avoidTags: [...(input.avoidTags ?? [])],
      maxPrepMin: input.maxPrepMin ?? null,
      active: false,
      sex: input.sex ?? null,
      age: input.age ?? null,
      goal: input.goal ?? null,
      heightCm: input.heightCm ?? null,
      weightKg: input.weightKg ?? null,
      activity: input.activity ?? null,
      createdAt: new Date().toISOString(),
    })
    .returning({ id: profiles.id });

  // 最初の1人は、そのまま献立を組む相手にする。2人目以降は、選んだときに切り替える。
  if ((await activeId(db)) === null) await setActiveProfile(db, row.id);
  return row.id;
}

/**
 * 保存してあるプロフィールを書き換える。行は増やさない(親 Issue §3.1 の編集)。
 *
 * `saveProfile` は常に挿入なので、編集のたびに呼ぶと人数ぶん行が増えていく。編集は
 * 既存の1行を書き換えると決めてあるので、2回目以降の保存はこちらを通す。
 * `createdAt` は最初に保存した時刻のまま残す(編集で並び順が変わらない)。
 */
export async function updateProfile(
  db: AppDatabase,
  profileId: number,
  input: ProfileInput,
): Promise<void> {
  await db
    .update(profiles)
    .set({
      name: input.name,
      kcalTarget: input.targets.kcal,
      proteinG: input.targets.proteinG,
      fatG: input.targets.fatG,
      carbsG: input.targets.carbsG,
      avoidTags: [...(input.avoidTags ?? [])],
      maxPrepMin: input.maxPrepMin ?? null,
      sex: input.sex ?? null,
      age: input.age ?? null,
      goal: input.goal ?? null,
      heightCm: input.heightCm ?? null,
      weightKg: input.weightKg ?? null,
      activity: input.activity ?? null,
    })
    .where(eq(profiles.id, profileId));
}

/**
 * 献立を組む相手を切り替える。家族ぶんあっても、画面が見るのは1人だけ。
 * 誰も選んでいなければ、先頭の1人を使う(列が無かったころの振る舞いと同じ)。
 */
export async function loadActiveProfile(db: AppDatabase): Promise<StoredProfile | null> {
  const saved = await listProfiles(db);
  return saved.find((profile) => profile.active) ?? saved[0] ?? null;
}

/** 選んだ1人だけを「表示中」にする。 */
export async function setActiveProfile(db: AppDatabase, profileId: number): Promise<void> {
  await db.update(profiles).set({ active: false });
  await db.update(profiles).set({ active: true }).where(eq(profiles.id, profileId));
}

async function activeId(db: AppDatabase): Promise<number | null> {
  const row = await db
    .select({ id: profiles.id })
    .from(profiles)
    .where(eq(profiles.active, true))
    .get();
  return row?.id ?? null;
}

/** 保存してあるプロフィールを、保存した順に返す。 */
export async function listProfiles(db: AppDatabase): Promise<StoredProfile[]> {
  const rows = await db.select().from(profiles).orderBy(asc(profiles.id));
  return rows.map(toStoredProfile);
}

/** 1件読み出す。見つからなければ null。 */
export async function loadProfile(db: AppDatabase, profileId: number): Promise<StoredProfile | null> {
  const row = await db.select().from(profiles).where(eq(profiles.id, profileId)).get();
  return row ? toStoredProfile(row) : null;
}

/** エンジンに渡す形へ変換する。 */
export function toNutritionProfile(profile: StoredProfile): NutritionProfile {
  return {
    targets: { ...profile.targets },
    avoidTags: [...profile.avoidTags],
    // 制限なしは「指定しない」で表す(エンジンは undefined を無制限として扱う)。
    ...(profile.maxPrepMin === null ? {} : { maxPrepMin: profile.maxPrepMin }),
  };
}

function toStoredProfile(row: Profile): StoredProfile {
  return {
    id: row.id,
    name: row.name,
    targets: {
      kcal: row.kcalTarget,
      proteinG: row.proteinG,
      fatG: row.fatG,
      carbsG: row.carbsG,
    },
    avoidTags: row.avoidTags,
    maxPrepMin: row.maxPrepMin,
    active: row.active,
    sex: row.sex,
    age: row.age,
    goal: row.goal,
    heightCm: row.heightCm,
    weightKg: row.weightKg,
    activity: row.activity,
    createdAt: row.createdAt,
  };
}
