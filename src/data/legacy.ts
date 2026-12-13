/**
 * `app.db` からの移行(決定文書 §4)。
 *
 * 画面が `app.db` を書かなくなったあとも、その端末には移行前の行が残っている。
 * その行を文書の形に写すのがここ。条件(同期先が空・ローカル文書が空・行がある・
 * まだ移行していない)と印は `store.ts` が持ち、ここは渡された行を写すだけ。
 *
 * 数値の id は `newId` で UUID に振り直し、`plans.profile_id` は同じ対応表で写す。
 * 数値のまま持つと、2台が同じ数値を採番したときに片方の献立がもう片方のプロフィールを
 * 指す(`document.ts` の `Id` の説明)。
 *
 * 写したセクションの更新時刻は移行した時刻。空のままのセクションは最古の時刻を
 * 持つので(`EMPTY_UPDATED_AT`)、同期先にある値を消さない。
 */
import type { PantryUnit } from '../pantry/items';
import type { Activity, Goal } from '../profile/estimate';
import type { MealType } from '../solver/types';
import {
  emptyUserData,
  updateSection,
  type Member,
  type PantryItem,
  type SavedMeal,
  type SavedPlan,
  type UserData,
} from './document';

/** `app.db` の `profiles` 1行。列の名前と型は `src/db/app/schema.ts` に合わせる。 */
export type LegacyProfile = {
  id: number;
  name: string;
  kcalTarget: number;
  proteinG: number;
  fatG: number;
  carbsG: number;
  avoidTags: string[];
  maxPrepMin: number | null;
  active: boolean;
  sex: 'male' | 'female' | null;
  age: number | null;
  heightCm: number | null;
  weightKg: number | null;
  activity: Activity | null;
  goal: Goal | null;
  createdAt: string;
};

/** `app.db` の `plans` 1行。 */
export type LegacyPlan = {
  id: number;
  profileId: number;
  startDate: string;
  days: number;
  createdAt: string;
};

/** `app.db` の `meal_slots` 1行。 */
export type LegacyMealSlot = {
  planId: number;
  date: string;
  mealType: MealType;
  recipeId: string | null;
  name: string;
  kcal: number;
  proteinG: number;
  fatG: number;
  carbsG: number;
  fixed: boolean;
  label: string | null;
};

/** `app.db` の `pantry_items` 1行。 */
export type LegacyPantryItem = {
  name: string;
  quantity: number;
  purchased: number;
  unit: PantryUnit;
  expiresAt: string;
};

/** `app.db` に残っている旧ユーザーデータ。 */
export type LegacyRows = {
  profiles: LegacyProfile[];
  plans: LegacyPlan[];
  mealSlots: LegacyMealSlot[];
  pantryItems: LegacyPantryItem[];
};

export const NO_LEGACY_ROWS: LegacyRows = {
  profiles: [],
  plans: [],
  mealSlots: [],
  pantryItems: [],
};

/**
 * 文書がまだ何も入っていないか(移行の条件 2)。
 *
 * 買い物リストの「買い終えた」は、印だけが残っていても中身は無いので空とみなす。
 */
export function isEmptyUserData(data: UserData): boolean {
  const { profile, plans, shopping, pantry } = data.sections;
  return (
    profile.value.members.length === 0 &&
    plans.value.plans.length === 0 &&
    pantry.value.items.length === 0 &&
    shopping.value.range === null &&
    !Object.values(shopping.value.purchased).some(Boolean)
  );
}

/** `app.db` の行を文書に写す。id は振り直す。 */
export function migrateLegacyData(
  rows: LegacyRows,
  options: { newId: () => string; now: () => number },
): UserData {
  const at = new Date(options.now()).toISOString();
  const profileIds = new Map<number, string>();

  const members: Member[] = rows.profiles.map((row, index) => {
    const id = options.newId();
    profileIds.set(row.id, id);
    return {
      id,
      name: row.name,
      // `app.db` に本人か家族かの列は無い。並びの先頭が本人で、あとから足した人が
      // 家族(`profiles.ts` の `saveProfile` と同じ)。
      relation: index === 0 ? 'self' : 'family',
      age: row.age,
      sex: row.sex,
      heightCm: row.heightCm,
      weightKg: row.weightKg,
      activity: row.activity,
      goal: row.goal,
      targets: { kcal: row.kcalTarget, proteinG: row.proteinG, fatG: row.fatG, carbsG: row.carbsG },
      avoidTags: [...row.avoidTags],
      maxPrepMin: row.maxPrepMin,
      active: row.active,
      createdAt: row.createdAt,
    };
  });

  const plans: SavedPlan[] = rows.plans.flatMap((plan) => {
    const profileId = profileIds.get(plan.profileId);
    // 外部キーがあるので普通は起きない。対応の無いプロフィールを指す献立は写さない。
    if (profileId === undefined) return [];
    return [
      {
        id: options.newId(),
        profileId,
        startDate: plan.startDate,
        days: plan.days,
        createdAt: plan.createdAt,
        meals: rows.mealSlots
          .filter((slot) => slot.planId === plan.id)
          .map((slot) => toSavedMeal(slot)),
      },
    ];
  });

  let data = emptyUserData();
  if (members.length > 0) data = updateSection(data, 'profile', { members }, at);
  if (plans.length > 0) data = updateSection(data, 'plans', { plans }, at);
  if (rows.pantryItems.length > 0) {
    data = updateSection(
      data,
      'pantry',
      { items: rows.pantryItems.map((item) => toPantryItem(item, options.newId())) },
      at,
    );
  }
  return data;
}

/** 1食。1食ごとの id は持たない(`(date, mealType)` が献立の中で一意)。 */
function toSavedMeal(slot: LegacyMealSlot): SavedMeal {
  return {
    date: slot.date,
    mealType: slot.mealType,
    recipeId: slot.recipeId,
    name: slot.name,
    nutrition: { kcal: slot.kcal, proteinG: slot.proteinG, fatG: slot.fatG, carbsG: slot.carbsG },
    fixed: slot.fixed,
    label: slot.label,
  };
}

function toPantryItem(item: LegacyPantryItem, id: string): PantryItem {
  return {
    id,
    name: item.name,
    quantity: item.quantity,
    purchased: item.purchased,
    unit: item.unit,
    expiresAt: item.expiresAt,
  };
}
