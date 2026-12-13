import { describe, expect, it } from 'vitest';

import { buildPlanRequest } from '../db/app/planRequest';
import { loadPlan, savePlan, type StoredPlan } from '../db/app/plans';
import { loadProfile, saveProfile } from '../db/app/profiles';
import { openTestAppDb } from '../db/testing';
import { PlanInputError, planMeals } from '../solver/plan';
import { addDays } from '../solver/model';
import { loadRecipePool } from '../solver/testing';
import {
  MEAL_TYPES,
  type FixedRecipeMeal,
  type MealType,
  type NutritionTargets,
} from '../solver/types';
import { FOODS, type Food } from './foods';
import {
  carriedFixed,
  declarationFrom,
  declareTarget,
  recomputeAndSave,
  recordedMessage,
  recoveryMessage,
  replaceableRecipes,
} from './declare';

/** レシピはアプリと同じ経路(recipes/*.yaml から作った recipes.db)から読む。 */
const RECIPES = loadRecipePool();
const START = '2026-01-05';
const DAYS = 7;

/** 想定利用者(ボディメイク層)の1日ぶんの目安。卵は避けたい食材として持たせる。 */
const TARGETS: NutritionTargets = { kcal: 1600, proteinG: 60, fatG: 50, carbsG: 230 };

/** 間食なしの3食で組んだ献立。申告できる枠の絞り込みを見るために使う。 */
const THREE_MEALS: readonly MealType[] = ['breakfast', 'lunch', 'dinner'];

/** 保存済みのプロフィールから献立を組み、DB に往復させたところまでを用意する。 */
async function savedPlan(mealTypes?: readonly MealType[]) {
  const { db } = await openTestAppDb();
  const profileId = await saveProfile(db, { name: 'ゆうま', targets: TARGETS, avoidTags: ['卵'] });
  const profile = (await loadProfile(db, profileId))!;
  const plan = planMeals(
    buildPlanRequest({
      recipes: RECIPES,
      profile,
      startDate: START,
      days: DAYS,
      ...(mealTypes === undefined ? {} : { mealTypes }),
    }),
  );
  const planId = await savePlan(db, { profileId, plan });
  return { db, profile, stored: (await loadPlan(db, planId))! };
}

const mealOn = (plan: StoredPlan, date: string, mealType: MealType) =>
  plan.slots.find((slot) => slot.date === date && slot.mealType === mealType)!;

const foodNamed = (name: string): Food => {
  const food = FOODS.find((candidate) => candidate.name === name);
  if (!food) throw new Error(`食べものの表に「${name}」がありません`);
  return food;
};

/** 検索で選んだ食べもので申告する(画面と同じ経路)。 */
const declare = (name: string, date: string, mealType: MealType) =>
  declarationFrom({ food: foodNamed(name), date, mealType });

/** その枠に組んであるのとは別の、避けたいタグを使わない夕食への選び直し。 */
function otherDinner(plan: StoredPlan, date: string): FixedRecipeMeal {
  const before = mealOn(plan, date, 'dinner').recipeId;
  const recipe = RECIPES.find(
    (candidate) =>
      candidate.mealType === 'dinner' && candidate.id !== before && !candidate.tags.includes('卵'),
  )!;
  return { date, mealType: 'dinner', recipeId: recipe.id };
}

describe('declarationFrom', () => {
  it('検索で選んだ食べものを、その枠の固定の食事にする', () => {
    const food = foodNamed('ラーメン（醤油）');

    expect(declarationFrom({ food, date: START, mealType: 'lunch' })).toEqual({
      date: START,
      mealType: 'lunch',
      nutrition: { ...food.nutrition },
      label: 'ラーメン（醤油）',
    });
  });
});

describe('declareTarget', () => {
  it('「献立と違う」は開いた枠、「追加で食べた」は間食の枠に入れる', () => {
    expect(declareTarget('replace', 'dinner')).toEqual({ mealType: 'dinner', label: '夕食' });
    // 追加は献立の枠に居ないので、どの日にもある間食の枠に入れる。
    expect(declareTarget('add', 'dinner')).toEqual({ mealType: 'snack', label: '間食' });
  });

  it('記録したあとの帯は、入れた枠の名前で言う', () => {
    expect(recordedMessage('replace', 'dinner')).toBe('夕食を記録しました');
    expect(recordedMessage('add', 'dinner')).toBe('間食を記録しました');
  });
});

describe('replaceableRecipes', () => {
  it('選び直しの候補は、その食タイプのレシピだけ', () => {
    for (const mealType of MEAL_TYPES) {
      const candidates = replaceableRecipes(RECIPES, mealType);
      expect(candidates.length).toBeGreaterThan(0);
      for (const recipe of candidates) expect(recipe.mealType).toBe(mealType);
    }
  });
});

describe('carriedFixed', () => {
  it('保存してある献立の固定を、申告と選び直しに分けて拾う', async () => {
    const { db, profile, stored } = await savedPlan();
    const selectedOn = addDays(START, 4);
    const selection = otherDinner(stored, selectedOn);
    const declaredOn = addDays(START, 1);

    const reselected = await recomputeAndSave({
      app: db,
      recipes: RECIPES,
      profile,
      plan: stored,
      declarations: [declare('カレーライス', declaredOn, 'dinner')],
      selections: [selection],
    });

    const carried = carriedFixed(reselected.plan, RECIPES);
    // 申告した枠は申告のまま(レシピIDを持たない)戻る。
    expect(carried.declarations).toContainEqual({
      date: declaredOn,
      mealType: 'dinner',
      nutrition: foodNamed('カレーライス').nutrition,
      label: 'カレーライス',
    });
    // 選び直した枠と、申告日までで動かさなかった枠はレシピのまま戻る。
    expect(carried.selections).toContainEqual(selection);
  });

  it('レシピプールから消えたレシピの枠は、選び直しとして戻さない', async () => {
    const { db, profile, stored } = await savedPlan();
    const selectedOn = addDays(START, 4);
    const selection = otherDinner(stored, selectedOn);
    const reselected = await recomputeAndSave({
      app: db,
      recipes: RECIPES,
      profile,
      plan: stored,
      selections: [selection],
    });

    // アプリの更新でレシピDBの版が上がり、そのレシピが消えた状況。
    const pool = RECIPES.filter((recipe) => recipe.id !== selection.recipeId);
    const carried = carriedFixed(reselected.plan, pool);

    expect(carried.selections.map((item) => item.recipeId)).not.toContain(selection.recipeId);
  });
});

describe('recomputeAndSave', () => {
  it('検索して選んだ食べもので、申告した枠だけが申告に変わり、同じ期間のまま保存される', async () => {
    const { db, profile, stored } = await savedPlan();
    const declaredOn = addDays(START, 2);
    const food = foodNamed('ラーメン（醤油）');

    const result = await recomputeAndSave({
      app: db,
      recipes: RECIPES,
      profile,
      plan: stored,
      declarations: [declarationFrom({ food, date: declaredOn, mealType: 'dinner' })],
    });

    // 同じ期間の献立を差し替える(保存のたびに献立が増えない)。
    expect(result.plan.id).toBe(stored.id);
    expect(result.plan.slots.map((slot) => slot.date)).toEqual(
      stored.slots.map((slot) => slot.date),
    );

    expect(mealOn(result.plan, declaredOn, 'dinner')).toMatchObject({
      recipeId: null,
      name: 'ラーメン（醤油）',
      label: 'ラーメン（醤油）',
      nutrition: food.nutrition,
      fixed: true,
    });
    // 申告日より後は解き直され、レシピの食事に戻る。
    for (const slot of result.plan.slots.filter((slot) => slot.date > declaredOn)) {
      expect(slot.recipeId).not.toBeNull();
    }
    // 読み直しても同じものが返る(画面が次に開くのはこの献立)。
    expect(await loadPlan(db, stored.id)).toEqual(result.plan);
    expect(result.warnings).toEqual([]);
  });

  it('申告した日までは買い物の済んだ分として動かさず、翌日から組み直す', async () => {
    const { db, profile, stored } = await savedPlan();
    const declaredOn = addDays(START, 3);

    const result = await recomputeAndSave({
      app: db,
      recipes: RECIPES,
      profile,
      plan: stored,
      declarations: [declare('牛丼', declaredOn, 'dinner')],
    });

    // 申告した日までは1食も変わらない(申告した枠を除く)。買い物が済んだ分に
    // 触れないことがこの画面の約束なので、栄養も名前もそのまま残る。済んだ食事は
    // 再計算で「動かさない」と記録されるが、食べるものは変わらないので比べない。
    const bought = (plan: StoredPlan) =>
      plan.slots
        .filter(
          (slot) =>
            slot.date <= declaredOn && !(slot.date === declaredOn && slot.mealType === 'dinner'),
        )
        .map(({ fixed: _fixed, ...slot }) => slot);
    expect(bought(result.plan)).toEqual(bought(stored));

    // 翌日から先は解き直され、前の献立のままではない。固定もされていない。
    const future = (plan: StoredPlan) => plan.slots.filter((slot) => slot.date > declaredOn);
    expect(future(result.plan)).not.toEqual(future(stored));
    for (const slot of future(result.plan)) expect(slot.fixed).toBe(false);
  });

  it('選び直しはレシピの固定として保存され、条件外なら warnings に残る', async () => {
    const { db, profile, stored } = await savedPlan();
    const selectedOn = addDays(START, 4);
    // 避けたいタグ(卵)を持つ夕食を、あえて選び直す。
    const carbonara = RECIPES.find((recipe) => recipe.id === 'carbonara')!;

    const result = await recomputeAndSave({
      app: db,
      recipes: RECIPES,
      profile,
      plan: stored,
      selections: [{ date: selectedOn, mealType: 'dinner', recipeId: carbonara.id }],
    });

    expect(mealOn(result.plan, selectedOn, 'dinner')).toMatchObject({
      recipeId: carbonara.id,
      name: carbonara.name,
      fixed: true,
    });
    // 叱らずに、選んだとおりにしたことだけを伝える。
    expect(result.warnings).toHaveLength(1);
  });

  it('選び直しを含む献立で申告の再計算を2回続けても、選び直しは解き直しに戻らない', async () => {
    const { db, profile, stored } = await savedPlan();
    const selectedOn = addDays(START, 4);
    const selection = otherDinner(stored, selectedOn);

    // 1回目は選び直しだけ。申告はまだ無い。
    const first = await recomputeAndSave({
      app: db,
      recipes: RECIPES,
      profile,
      plan: stored,
      selections: [selection],
    });
    expect(mealOn(first.plan, selectedOn, 'dinner').recipeId).toBe(selection.recipeId);

    // 2回目・3回目は申告だけを渡す。選び直しは渡さない。
    const second = await recomputeAndSave({
      app: db,
      recipes: RECIPES,
      profile,
      plan: first.plan,
      declarations: [declare('カレーライス', addDays(START, 1), 'dinner')],
    });
    expect(mealOn(second.plan, selectedOn, 'dinner')).toMatchObject({
      recipeId: selection.recipeId,
      fixed: true,
    });

    const third = await recomputeAndSave({
      app: db,
      recipes: RECIPES,
      profile,
      plan: second.plan,
      declarations: [declare('ラーメン（醤油）', addDays(START, 2), 'lunch')],
    });
    expect(mealOn(third.plan, selectedOn, 'dinner')).toMatchObject({
      recipeId: selection.recipeId,
      fixed: true,
    });
  });

  it('申告を2回続けても、先に申告した枠は申告のまま残る', async () => {
    const { db, profile, stored } = await savedPlan();
    // 先に後の日を申告し、そのあと前の日を申告する。先の申告は申告日より後にあるので、
    // 保存してある献立から拾い直さないと解き直しに戻ってしまう。
    const laterOn = addDays(START, 5);
    const earlierOn = addDays(START, 1);

    const first = await recomputeAndSave({
      app: db,
      recipes: RECIPES,
      profile,
      plan: stored,
      declarations: [declare('カレーライス', laterOn, 'dinner')],
    });
    const second = await recomputeAndSave({
      app: db,
      recipes: RECIPES,
      profile,
      plan: first.plan,
      declarations: [declare('ラーメン（醤油）', earlierOn, 'lunch')],
    });

    expect(mealOn(second.plan, laterOn, 'dinner')).toMatchObject({
      recipeId: null,
      name: 'カレーライス',
      fixed: true,
    });
    expect(mealOn(second.plan, earlierOn, 'lunch')).toMatchObject({
      recipeId: null,
      name: 'ラーメン（醤油）',
      fixed: true,
    });
  });

  it('選び直した枠に前の申告が残っていても、この操作で選んだレシピを採る', async () => {
    const { db, profile, stored } = await savedPlan();
    const date = addDays(START, 2);
    const declared = await recomputeAndSave({
      app: db,
      recipes: RECIPES,
      profile,
      plan: stored,
      declarations: [declare('ラーメン（醤油）', date, 'dinner')],
    });

    const picked = otherDinner(declared.plan, date);
    const reselected = await recomputeAndSave({
      app: db,
      recipes: RECIPES,
      profile,
      plan: declared.plan,
      selections: [picked],
    });

    expect(mealOn(reselected.plan, date, 'dinner')).toMatchObject({
      recipeId: picked.recipeId,
      fixed: true,
    });
  });

  it('レシピプールから消えた枠があっても、申告の再計算は通る', async () => {
    const { db, profile, stored } = await savedPlan();
    const selectedOn = addDays(START, 4);
    const selection = otherDinner(stored, selectedOn);
    const reselected = await recomputeAndSave({
      app: db,
      recipes: RECIPES,
      profile,
      plan: stored,
      selections: [selection],
    });

    // レシピDBの版が上がって、選び直したレシピが消えた状況。
    const pool = RECIPES.filter((recipe) => recipe.id !== selection.recipeId);
    const result = await recomputeAndSave({
      app: db,
      recipes: pool,
      profile,
      plan: reselected.plan,
      declarations: [declare('カレーライス', addDays(START, 1), 'dinner')],
    });

    // 消えたレシピは選び直しとして戻さず、その枠だけ解き直す。申告はそのまま入る。
    expect(mealOn(result.plan, selectedOn, 'dinner').recipeId).not.toBe(selection.recipeId);
    expect(mealOn(result.plan, addDays(START, 1), 'dinner')).toMatchObject({
      recipeId: null,
      name: 'カレーライス',
    });
  });

  it('「追加で食べた」は、その日の間食を置き換える(枠は日付と食タイプで1つ)', async () => {
    const { db, profile, stored } = await savedPlan();
    const date = addDays(START, 1);
    const planned = mealOn(stored, date, 'snack');
    expect(planned.recipeId).not.toBeNull();

    const result = await recomputeAndSave({
      app: db,
      recipes: RECIPES,
      profile,
      plan: stored,
      declarations: [declare('ラーメン（醤油）', date, declareTarget('add', 'dinner').mealType)],
    });

    // 組んであった間食は献立から消え、申告したものだけがその枠に残る。
    // 足す形にするには1つの枠に複数の食べものが要るので、いまは置き換えで通している。
    expect(mealOn(result.plan, date, 'snack')).toMatchObject({
      recipeId: null,
      name: 'ラーメン（醤油）',
      fixed: true,
    });
    expect(mealOn(result.plan, date, 'snack').nutrition.kcal).toBe(
      foodNamed('ラーメン（醤油）').nutrition.kcal,
    );
  });

  it('献立にない食タイプの申告は弾かれ、保存してある献立は変わらない', async () => {
    const { db, profile, stored } = await savedPlan(THREE_MEALS);

    await expect(
      recomputeAndSave({
        app: db,
        recipes: RECIPES,
        profile,
        plan: stored,
        declarations: [declare('ヨーグルト', addDays(START, 2), 'snack')],
      }),
    ).rejects.toThrow(PlanInputError);

    // 画面は案内を出すだけで済む。献立は前のまま残る。
    expect(await loadPlan(db, stored.id)).toEqual(stored);
  });
});

describe('recoveryMessage', () => {
  it('献立が前のままだと伝え、理由も残す', () => {
    const message = recoveryMessage(
      new PlanInputError(`${START} の snack はこの献立の対象外です`),
    );

    expect(message).toContain('献立は前のままです');
    expect(message).toContain('対象外');
  });
});
