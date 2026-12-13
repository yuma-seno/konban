/**
 * 献立の保存と読み出し。
 *
 * `MealPlan`(ソルバーの出力)を1食ずつの行に開いて持ち、読み出しで `MealSlot` に
 * 戻す。日ごとの `target`(持ち越し補正つき)や `warnings` は解き直しで決まる値なので
 * 保存しない。保存するのは「どの日に何を食べるか」と栄養だけで、再計算の入力
 * (`buildRecoveryPlanRequest`)はそこから組み立てる。
 */
import { and, desc, eq } from 'drizzle-orm';

import { MEAL_TYPES, type MealPlan, type MealSlot } from '../../solver/types';
import type { AppDatabase } from './driver';
import { mealSlots, plans, type NewMealSlotRow, type MealSlotRow, type Plan } from './schema';

/** 保存した献立のメタデータ。 */
export interface PlanSummary {
  id: number;
  profileId: number;
  /** 期間の初日。`YYYY-MM-DD`。 */
  startDate: string;
  /** 期間の日数。 */
  days: number;
  createdAt: string;
}

/**
 * 保存から読み出した1食。`label` は外食などの申告名で、レシピの食事は null。
 * 申告だったことが `recipeId`(null)だけでなく申告した名前でも分かる。
 */
export interface StoredMealSlot extends MealSlot {
  label: string | null;
}

/** 読み出した献立。 */
export interface StoredPlan extends PlanSummary {
  /** 日付順、同じ日は食タイプの順(`MEAL_TYPES`)。 */
  slots: StoredMealSlot[];
}

export interface SavePlanInput {
  profileId: number;
  plan: MealPlan;
}

/**
 * 献立を保存し、その id を返す。
 *
 * 同じプロフィール・開始日・日数の献立は1つだけ持つ。申告による再計算
 * (親 Issue §3.3)は同じ期間を組み直した結果なので、保存のたびに献立が増えると
 * 一覧が同じ期間の写しで埋まる。既にその期間の献立があれば1食ずつを作り直し、
 * id は変えない(画面が開いている献立を見失わない)。
 *
 * 献立の行と1食ずつの行は1つのトランザクションで書く。途中で落ちたときに、
 * 1食もない献立だけが残らないようにするため。
 */
export async function savePlan(db: AppDatabase, input: SavePlanInput): Promise<number> {
  const { profileId, plan } = input;
  const dates = plan.days.map((day) => day.date);
  const startDate = dates[0];
  if (startDate === undefined) {
    throw new Error('日数のない献立は保存できません(plan.days が空です)');
  }
  const slots = plan.days.flatMap((day) => day.meals);

  return db.transaction(async (tx) => {
    const existing = await tx
      .select({ id: plans.id })
      .from(plans)
      .where(
        and(
          eq(plans.profileId, profileId),
          eq(plans.startDate, startDate),
          eq(plans.days, dates.length),
        ),
      )
      .get();

    let planId = existing?.id;
    if (planId === undefined) {
      const [created] = await tx
        .insert(plans)
        .values({
          profileId,
          startDate,
          days: dates.length,
          createdAt: new Date().toISOString(),
        })
        .returning({ id: plans.id });
      planId = created.id;
    } else {
      // 古い1食ずつが新しい献立に混ざらないよう、先に消してから書き直す。
      await tx.delete(mealSlots).where(eq(mealSlots.planId, planId));
    }

    await tx.insert(mealSlots).values(slots.map((slot) => toRow(planId, slot)));
    return planId;
  });
}

/** 献立のメタデータを、期間の新しい順に返す。 */
export async function listPlans(db: AppDatabase, profileId: number): Promise<PlanSummary[]> {
  const rows = await db
    .select()
    .from(plans)
    .where(eq(plans.profileId, profileId))
    .orderBy(desc(plans.startDate), desc(plans.id));
  return rows.map(toSummary);
}

/**
 * そのプロフィールの、いちばん新しい期間の献立。まだ作っていなければ null。
 *
 * 買い物リストはこれを使う。家族ぶんの献立から新しいものを選ぶと、切り替えた相手では
 * ない人の献立でリストを作ってしまう。
 */
export async function loadLatestPlan(
  db: AppDatabase,
  profileId: number,
): Promise<StoredPlan | null> {
  const [latest] = await listPlans(db, profileId);
  return latest ? loadPlan(db, latest.id) : null;
}

/** 1件読み出す。見つからなければ null。 */
export async function loadPlan(db: AppDatabase, planId: number): Promise<StoredPlan | null> {
  const plan = await db.select().from(plans).where(eq(plans.id, planId)).get();
  if (!plan) return null;

  const rows = await db.select().from(mealSlots).where(eq(mealSlots.planId, planId));
  // 食タイプの並びは `MEAL_TYPES` で決める。SQLite の文字列順は
  // breakfast / dinner / lunch / snack になり、食の順にならない。
  const slots = rows
    .map(toSlot)
    .sort(
      (a, b) =>
        (a.date < b.date ? -1 : a.date > b.date ? 1 : 0) ||
        MEAL_TYPES.indexOf(a.mealType) - MEAL_TYPES.indexOf(b.mealType),
    );
  return { ...toSummary(plan), slots };
}

function toSummary(plan: Plan): PlanSummary {
  return {
    id: plan.id,
    profileId: plan.profileId,
    startDate: plan.startDate,
    days: plan.days,
    createdAt: plan.createdAt,
  };
}

/**
 * 1食を保存する形にする。レシピにない食事(外食の申告)は `label` に表示名を入れ、
 * 読み出したときに申告だったことが分かるようにする。
 */
function toRow(planId: number, slot: MealSlot): NewMealSlotRow {
  return {
    planId,
    date: slot.date,
    mealType: slot.mealType,
    recipeId: slot.recipeId,
    name: slot.name,
    kcal: slot.nutrition.kcal,
    proteinG: slot.nutrition.proteinG,
    fatG: slot.nutrition.fatG,
    carbsG: slot.nutrition.carbsG,
    fixed: slot.fixed,
    label: slot.recipeId === null ? slot.name : null,
  };
}

function toSlot(row: MealSlotRow): StoredMealSlot {
  return {
    date: row.date,
    mealType: row.mealType,
    recipeId: row.recipeId,
    name: row.name,
    label: row.label,
    nutrition: {
      kcal: row.kcal,
      proteinG: row.proteinG,
      fatG: row.fatG,
      carbsG: row.carbsG,
    },
    fixed: row.fixed,
  };
}
