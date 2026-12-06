/**
 * 申告の導線(親 Issue §3.3)。1タップ申告とレシピの選び直しを、再計算と保存につなぐ。
 *
 * 画面はここだけを通して献立を組み直す。`buildRecoveryPlanRequest` → `planMeals` →
 * `savePlan` の3手を画面ごとに書くと、片方の画面だけが選び直しを渡し忘れ、申告の
 * たびに選び直しが解き直しへ戻る。再計算に何を渡すかの決め方もここに1か所だけ置く。
 */
import type { AppDatabase } from '../db/app/driver';
import { buildRecoveryPlanRequest } from '../db/app/planRequest';
import { loadPlan, savePlan, type StoredPlan } from '../db/app/plans';
import type { StoredProfile } from '../db/app/profiles';
import { planMeals } from '../solver/plan';
import type {
  EngineRecipe,
  FixedExternalMeal,
  FixedRecipeMeal,
  MealType,
  NutritionTargets,
} from '../solver/types';

/** 1タップ申告の選択肢。 */
export interface DeclarationOption {
  /** 申告名。献立の表示にもそのまま出る。 */
  label: string;
  /** この選択肢を出す食タイプ。 */
  mealTypes: readonly MealType[];
  /** よくある1食ぶんの栄養。 */
  nutrition: NutritionTargets;
}

/**
 * 既定の申告名と、その1食ぶんの栄養の目安。
 *
 * 1タップで済ませる以上、利用者に数値を打たせない。申告の栄養はそのまま帳尻の計算に
 * 入る(食べすぎた分だけ翌日以降の目標が下がる)ので、空欄では申告した意味がない。
 * だから「よくある1食ぶん」の目安をここに置く。実測ではない。
 *
 * 食タイプを絞ってあるのは、献立にない食タイプへの申告をエンジンが `PlanInputError`
 * で弾くため。どの食タイプにも1つ以上は出るようにしてある(呼び出し側は枠の食タイプで
 * 引くだけ。空になることはない)。
 */
export const DECLARATION_OPTIONS: readonly DeclarationOption[] = [
  {
    label: 'ラーメン食べた',
    mealTypes: ['lunch', 'dinner'],
    nutrition: { kcal: 950, proteinG: 32, fatG: 35, carbsG: 120 },
  },
  {
    label: '飲み会だった',
    mealTypes: ['dinner'],
    nutrition: { kcal: 1200, proteinG: 40, fatG: 45, carbsG: 130 },
  },
  {
    label: '自炊サボった',
    mealTypes: ['lunch', 'dinner'],
    nutrition: { kcal: 800, proteinG: 28, fatG: 30, carbsG: 100 },
  },
  {
    label: '朝は食べなかった',
    mealTypes: ['breakfast'],
    nutrition: { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 },
  },
  {
    label: 'おやつを食べた',
    mealTypes: ['snack'],
    nutrition: { kcal: 250, proteinG: 3, fatG: 14, carbsG: 30 },
  },
];

/** その枠の食タイプで出せる申告。 */
export function declarationOptionsFor(mealType: MealType): DeclarationOption[] {
  return DECLARATION_OPTIONS.filter((option) => option.mealTypes.includes(mealType));
}

/**
 * 1タップ申告を、エンジンに渡す固定の食事にする。
 *
 * 申告に要るのは名前と栄養だけなので、`DeclarationOption` でないもの(コンビニの
 * 組み合わせで選んだ食事)も同じ経路にのせられる。
 */
export function toDeclaration(
  declared: Pick<DeclarationOption, 'label' | 'nutrition'>,
  date: string,
  mealType: MealType,
): FixedExternalMeal {
  return { date, mealType, nutrition: { ...declared.nutrition }, label: declared.label };
}

/**
 * 選び直しの候補。その食タイプのレシピだけを、プールの並びで返す。
 *
 * プロフィールの条件(避けたいタグ・調理時間の上限)では絞らない。絞ると、条件から
 * 外れるレシピを選びたい利用者には「候補が無い」ことしか伝わらない。選んだあとに
 * 条件外なら、エンジンが `warnings` に残すので、画面はそれを淡く出せばよい。
 */
export function replaceableRecipes(
  recipes: readonly EngineRecipe[],
  mealType: MealType,
): EngineRecipe[] {
  return recipes.filter((recipe) => recipe.mealType === mealType);
}

/** 保存してある献立が「動かさない」と記録している枠。 */
export interface CarriedFixed {
  declarations: FixedExternalMeal[];
  selections: FixedRecipeMeal[];
}

/**
 * 保存してある献立から、再計算に引き継ぐ固定を拾う。
 *
 * `app.db` のスキーマは選び直しの列を持たないが、`savePlan` は1食ずつを `fixed` ごと
 * 保存する。だから選び直した枠も申告した枠も、次の再計算の入力にそのまま戻せる。
 * 拾わずに今回の申告だけを渡すと、申告の無い期間では固定が1つも無くなり、2回目の
 * 再計算で選び直しが解き直しに戻る。
 *
 * レシピプールから消えた枠は選び直しとして戻さない。`FixedRecipeMeal` はレシピIDを
 * エンジンが引くので、戻すと `PlanInputError` になり、申告そのものが通らなくなる。
 * 済んだ食事なら `buildRecoveryPlanRequest` が栄養と名前で固定するので、表示も
 * 栄養も残る。
 */
export function carriedFixed(plan: StoredPlan, recipes: readonly EngineRecipe[]): CarriedFixed {
  const known = new Set(recipes.map((recipe) => recipe.id));
  const declarations: FixedExternalMeal[] = [];
  const selections: FixedRecipeMeal[] = [];

  for (const slot of plan.slots) {
    if (!slot.fixed) continue;
    if (slot.recipeId === null) {
      declarations.push({
        date: slot.date,
        mealType: slot.mealType,
        nutrition: { ...slot.nutrition },
        label: slot.label ?? slot.name,
      });
    } else if (known.has(slot.recipeId)) {
      selections.push({ date: slot.date, mealType: slot.mealType, recipeId: slot.recipeId });
    }
  }

  return { declarations, selections };
}

export interface RecomputeInput {
  app: AppDatabase;
  /** `recipes.db` から読んだレシピプール。 */
  recipes: readonly EngineRecipe[];
  profile: StoredProfile;
  /** いま画面に出ている献立。 */
  plan: StoredPlan;
  /** この操作で申告した食事。 */
  declarations?: readonly FixedExternalMeal[];
  /** この操作で選び直した枠。 */
  selections?: readonly FixedRecipeMeal[];
}

export interface RecomputedPlan {
  /** 保存して読み出した、差し替え後の献立。 */
  plan: StoredPlan;
  /** 組み直したときの注意書き(プロフィールの条件外の固定)。 */
  warnings: string[];
}

/**
 * 申告・選び直しを受けて、同じ期間を組み直し、保存して読み出す。
 *
 * 保存してある献立が記録している固定を毎回引き継ぐので、再計算を何度続けても選び直しは
 * 解き直しに戻らない。この操作で選んだ枠は、引き継いだ固定より優先する(前に申告した枠を
 * 選び直したとき、残った申告が勝って選んだレシピが黙って消えるのを避ける)。
 *
 * 入力が前提を満たさないときは `planMeals` の `PlanInputError` をそのまま投げる。
 * 保存は組み直しが通ってからなので、そこで止まったときは何も書かれず、画面に出ている
 * 献立は前のまま残る。
 */
export async function recomputeAndSave(input: RecomputeInput): Promise<RecomputedPlan> {
  const carried = carriedFixed(input.plan, input.recipes);
  const declared = input.declarations ?? [];
  const selected = input.selections ?? [];
  // この操作が選んだ枠は、保存してある献立の記録より優先する。
  const replaced = new Set([...declared, ...selected].map(slotKey));
  const keepCarried = <T extends { date: string; mealType: MealType }>(items: readonly T[]) =>
    items.filter((item) => !replaced.has(slotKey(item)));

  const plan = planMeals(
    buildRecoveryPlanRequest({
      recipes: input.recipes,
      profile: input.profile,
      plan: input.plan,
      declarations: [...keepCarried(carried.declarations), ...declared],
      selections: [...keepCarried(carried.selections), ...selected],
    }),
  );

  const planId = await savePlan(input.app, { profileId: input.profile.id, plan });
  const stored = await loadPlan(input.app, planId);
  if (!stored) throw new Error('保存した献立を読み出せませんでした');
  return { plan: stored, warnings: plan.warnings };
}

/**
 * 組み直しに失敗したときの、画面に出す案内。
 *
 * エンジンのメッセージは枠の名前とレシピIDで書いてある。そのまま出すと「何を選び直せば
 * よいか」ではなく「何かが壊れた」と読めるので、まず献立が無事であることを伝え、理由は
 * 添えるだけにする。
 */
export function recoveryMessage(error: unknown): string {
  const detail = error instanceof Error ? error.message : String(error);
  return `組み直せませんでした。献立は前のままです。もう一度選び直せます。(${detail})`;
}

function slotKey(slot: { date: string; mealType: MealType }): string {
  return `${slot.date}:${slot.mealType}`;
}
