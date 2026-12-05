/**
 * 献立生成エンジンの数理モデル。目的関数の重み・制約のパラメータと、その理由。
 *
 * ## 目的関数
 *
 * 最小化するのは、日次の栄養乖離(スラック)と、レシピ選択に掛ける小さな嗜好項。
 *
 *   min  Σ_d Σ_n  w_n / target_n * (over[d,n] + under[d,n])
 *      + Σ_d Σ_t Σ_r  (REPEAT_DISCOURAGE * uses(r) - INGREDIENT_REUSE_BONUS * overlap(r)) * x[d,t,r]
 *
 * - 日次目標はハード制約にしない。`over` / `under` のスラックで表し、乖離した分だけ
 *   重み付きで罰する。目標を等号で縛ると、レシピプールが小さい日に「解なし」になる。
 *   この製品は「完璧でない日」を許すので、乖離は罰則で押さえる(親 Issue §1.1)。
 * - over と under の重みは同じ。食べすぎを余計に責めると減点方式の罪悪感に戻る。
 * - 正規化は `target_n` で割る。kcal 1600 とタンパク質 60g を同じ土俵で比べるため。
 * - 栄養素の重みは kcal 1.0 / タンパク質 1.0 / 脂質 0.6 / 炭水化物 0.4。kcal は全体量
 *   そのもの、タンパク質はこの製品の主要ターゲット(ボディメイク層)なので同格に重い。
 *   脂質・炭水化物は kcal と相関して二重に数えられるので軽くする。
 * - `REPEAT_DISCOURAGE * uses(r)` は期間内に使った回数の多いレシピを後回しにする項。
 *   短期の反復上限(ハード制約)だけだと、上限に触れない範囲で同じ数品に寄る。
 * - `-INGREDIENT_REUSE_BONUS * overlap(r)` は、直近の献立と食材が重なるレシピを優遇する
 *   項。買い物の重複集計(親 Issue §3.4)を減らす。食材の和集合は非線形なので、LP には
 *   「すでに買った食材と何品重なるか」という線形の近似で入れる。
 *
 * ## 重みの選び方
 *
 * 買い物の重なりより多様性を重くした(REPEAT_DISCOURAGE > INGREDIENT_REUSE_BONUS が
 * 1食材あたりで釣り合う)。理由は2つ:
 *
 * 1. いまのプールは夕食17品のうち大半が和食の定食で、白米・味噌・しょうゆが既に重なる。
 *    重なりをさらに重くすると、選ばれる夕食が数品に収束する。買い物リストは短くなるが
 *    毎日同じ定食になり、飽きによる離脱(親 Issue §1.1 が最も避けるもの)を招く。
 * 2. 食材ロスは買い物リストの集計(§3.4)が主に担う。献立側では「同じ食材が週に何度も
 *    出る」ことを軽く後押しするだけで足りる。
 *
 * 重みと反復上限は、20件のプールで30日を組んで挙動を測って選んだ。採用値と比較した
数値は PR 説明にある(採用: 再登場1回 0.05、食材1品 0.02)。`model.test.ts` は
反復上限と持ち越し補正の性質を固定する。
 */
import { NUTRIENTS, type NutritionTargets } from './types';

/** 栄養素ごとの目的関数の重み(正規化前)。 */
export const NUTRIENT_WEIGHTS: NutritionTargets = {
  kcal: 1,
  proteinG: 1,
  fatG: 0.6,
  carbsG: 0.4,
};

/**
 * 期間内の使用回数1回あたりの減点。
 *
 * 単位は「目標に対する相対乖離」と同じ。0.05 は kcal 1600 のプロフィールで 80 kcal
 * ぶんの乖離と釣り合う。反復上限(7日に1回)に触れる前の嗜好として効かせる。
 */
export const REPEAT_DISCOURAGE = 0.05;

/**
 * 直近の献立と食材が1品重なるごとの加点。
 *
 * 0.02 は kcal 1600 で 32 kcal ぶん。3品重なるレシピ(定食どうしは珍しくない)で
 * REPEAT_DISCOURAGE 1回ぶんを上回るので、買い物の重なりは「同じくらい使ったレシピ」
 * の間の tie-break として働く。
 */
export const INGREDIENT_REUSE_BONUS = 0.02;

/** 反復回数を数える窓(日)。 */
export const REPEAT_WINDOW_DAYS = 7;

/**
 * 窓の中で同じレシピを使ってよい回数。
 *
 * `ceil(window / poolSize)`。プールが窓より大きければ 1(7日に1回まで)、プールが
 * 1品しかない食タイプ(いまの朝食・昼食・間食)は 7 になり、実質的に制限しない。
 * 選択肢がないのに制限すると解けなくなるため、品数から自動で決める。
 */
export function repeatCap(poolSize: number, window: number = REPEAT_WINDOW_DAYS): number {
  return Math.max(1, Math.ceil(window / Math.max(1, poolSize)));
}

/**
 * 持ち越しの差額を取り戻す日数。
 *
 * 残り全日数で薄く割ると、申告直後の翌日はほとんど変わらず「帳尻を合わせてくれた」
 * 手応えがない。1週間で戻し、戻りきらない分はまた次の1週間へ持ち越す(親 Issue §3.3
 * の「明日〜日曜日」のリカバリー)。
 */
export const CARRY_RECOVERY_DAYS = 7;

/**
 * 持ち越し補正の上限。日次目標に対する比。
 *
 * 前半で食べ足りなくても、翌日を目標の ±20% より先へは動かさない。1日の乱れを
 * 1日で取り返すと、その日が極端な献立になって「完璧でない日」を許す設計に反する。
 * 差額は CARRY_RECOVERY_DAYS で割って配るので、期間が長ければ最終的に戻る。
 */
export const CARRY_CLAMP_RATIO = 0.2;

/**
 * 設計上の日次許容: 素の日次目標に対する相対乖離の平均がこれ以下。
 *
 * 「完璧でない日」を許す設計なので、0 にはしない。日次目標を等号で縛らずスラックで
 * 押さえる以上、日ごとに数 % のずれは残る。テストはこの値と下の最大値で測る。
 */
export const DAILY_TOLERANCE_RATIO = 0.1;

/** 設計上の日次許容: どの日もこれを超えない。 */
export const DAILY_MAX_TOLERANCE_RATIO = 0.25;

/** 設計上の期間合計の許容。帳尻合わせが効いていれば月ではほぼ一致する。 */
export const PERIOD_TOLERANCE_RATIO = 0.05;

export function zeroNutrition(): NutritionTargets {
  return { kcal: 0, proteinG: 0, fatG: 0, carbsG: 0 };
}


export function nutritionOf(recipe: {
  kcal: number;
  proteinG: number;
  fatG: number;
  carbsG: number;
}): NutritionTargets {
  return {
    kcal: recipe.kcal,
    proteinG: recipe.proteinG,
    fatG: recipe.fatG,
    carbsG: recipe.carbsG,
  };
}

export function subtractNutrition(a: NutritionTargets, b: NutritionTargets): NutritionTargets {
  return {
    kcal: a.kcal - b.kcal,
    proteinG: a.proteinG - b.proteinG,
    fatG: a.fatG - b.fatG,
    carbsG: a.carbsG - b.carbsG,
  };
}

/** 目標に対する重み付き相対乖離。LP のスラックと同じ尺度。 */

/**
 * その日の目標に持ち越し補正を入れる。
 *
 * `carry` は「これまでの日で目標に足りなかった量」の累計(足りないが正)。次の
 * CARRY_RECOVERY_DAYS 日で割って配り、1日あたり ±CARRY_CLAMP_RATIO で頭打ちにする。
 */
export function adjustTargets(
  base: NutritionTargets,
  carry: NutritionTargets,
  remainingDays: number,
): NutritionTargets {
  const share = Math.min(CARRY_RECOVERY_DAYS, Math.max(1, remainingDays));
  const adjusted = zeroNutrition();
  for (const nutrient of NUTRIENTS) {
    const limit = base[nutrient] * CARRY_CLAMP_RATIO;
    const correction = Math.max(-limit, Math.min(limit, carry[nutrient] / share));
    adjusted[nutrient] = base[nutrient] + correction;
  }
  return adjusted;
}

/** `YYYY-MM-DD` の日付を日数ぶん進める。 */
export function addDays(date: string, days: number): string {
  const parsed = new Date(`${date}T00:00:00Z`);
  parsed.setUTCDate(parsed.getUTCDate() + days);
  return parsed.toISOString().slice(0, 10);
}
