/**
 * からだのこと画面(デザイン 08 の左、02 の 2/2)が扱う値と、その目安(#135)。
 *
 * 画面の部品(`screens.tsx`)から計算を出しておくのは、DOM もナビゲータも無しで
 * 単体テストを書けるようにするため。スライダーの当たり判定もここに置く。
 */
import type { Activity, Goal, Sex } from '../profile/estimate';
import { estimateTargets, goalAdjust } from '../profile/estimate';
import type { NutritionTargets } from '../solver/types';

/** 画面が聞く5つ。身長は目安には効かないが、設計(デザイン 08)が聞いている。 */
export interface BodyValues {
  age: number;
  sex: Sex;
  heightCm: number;
  weightKg: number;
  activity: Activity;
}

/**
 * 画面を開いたときの初期値。デザインの例(34歳・女性・165cm・58kg・ふつう)に
 * 合わせてある。0 や空から始めると、目安が意味の無い数字になる。
 */
export const DEFAULT_BODY: BodyValues = {
  age: 34,
  sex: 'female',
  heightCm: 165,
  weightKg: 58,
  activity: 'normal',
};

/** 入力できる範囲。外は受け付けない(画面が理由を出して止める)。 */
export const LIMITS = {
  age: { min: 15, max: 120 },
  heightCm: { min: 120, max: 220 },
  weightKg: { min: 35, max: 120 },
} as const;

/**
 * 目安の出し方。デザイン 08 の「かんたん」「数値で入力」の2つ。
 * 数値で入力は、見積りを信じない人が kcal と PFC を直接入れる道。
 */
export type BodyMode = 'easy' | 'numbers';

/** 数値で入力に切り替えたときの初期値。見積りを出発点にする。 */
export function typedFrom(targets: NutritionTargets): NutritionTargets {
  return { ...targets };
}

/** 目的の3択。並びはデザイン 02 のとおり。 */
export const GOALS: readonly { value: Goal; label: string; detail: string }[] = [
  { value: 'lose', label: '痩せたい', detail: '少しずつ体重を落とす' },
  { value: 'maintain', label: '健康でいたい', detail: 'いまの体をたもつ' },
  { value: 'build', label: '体を鍛えたい', detail: 'たんぱく質を多めに' },
];

/** 目的の見出し。 */
export function goalLabel(goal: Goal): string {
  return GOALS.find((option) => option.value === goal)?.label ?? '健康でいたい';
}

/**
 * 目的ごとの目安の増減。ようこそ画面の3択は、からだのことを聞く前に選ぶので、
 * 絶対の kcal ではなく維持からの増減で見せる(体重を知らない時点で kcal を出すと、
 * その数字はその人のものではない)。
 */
export function goalDelta(goal: Goal): string {
  const { kcal } = goalAdjust(goal);
  if (kcal === 0) return '1日 そのまま';
  return `1日 ${kcal > 0 ? '+' : '−'}${Math.abs(kcal)} kcal`;
}

/**
 * 画面に出す(そして保存する)1日の目安。
 *
 * 設定から開き直したときに、何も変えずに保存しただけで目標が変わるのを防ぐ。
 * 身体の値も保存しているが、目標を手で入れたプロフィール(数値で入力、玄人モード)では
 * 身体の値から計算した値と保存済みの値が一致しないので、触っていない間は保存済みの
 * 値をそのまま出す。身体の値か目的を変えたときだけ計算し直す。
 */
export function targetsToSave(input: {
  mode: BodyMode;
  typed: NutritionTargets;
  /** いまの身体の値と目的から計算した値。 */
  derived: NutritionTargets;
  /** 保存済みの目標。初回は null。 */
  stored: NutritionTargets | null;
  /** 身体の値か目的を触ったか。 */
  edited: boolean;
}): NutritionTargets {
  if (input.mode === 'numbers') return input.typed;
  if (input.stored === null || input.edited) return input.derived;
  return input.stored;
}

/** 5つの値から1日の目安を出す。 */
export function targetsFor(values: BodyValues, goal: Goal): NutritionTargets {
  return estimateTargets({
    sex: values.sex,
    weightKg: values.weightKg,
    activity: values.activity,
    goal,
  });
}

/**
 * スライダーの当たり判定。トラックの幅 `width` のうち `x` の位置が指す体重。
 * 範囲の外は端に寄せ、0.5kg 単位に丸める。
 */
export function weightFromX(x: number, width: number): number {
  if (width <= 0) return LIMITS.weightKg.min;
  const ratio = Math.min(1, Math.max(0, x / width));
  const raw = LIMITS.weightKg.min + ratio * (LIMITS.weightKg.max - LIMITS.weightKg.min);
  const snapped = Math.round(raw * 2) / 2;
  return Math.min(LIMITS.weightKg.max, Math.max(LIMITS.weightKg.min, snapped));
}

/** `value` がスライダーのどこに置かれるか(0〜1)。 */
export function weightRatio(value: number): number {
  const { min, max } = LIMITS.weightKg;
  return Math.min(1, Math.max(0, (value - min) / (max - min)));
}

/** からだのことのうち、保存済みの値。 */
export interface StoredBody {
  heightCm: number | null;
  weightKg: number | null;
  activity: Activity | null;
}

/** 保存する列。持っていない項目は入れない。 */
export interface BodyColumns {
  heightCm?: number;
  weightKg?: number;
  activity?: Activity;
}

/**
 * プロフィール編集(`/profile`)が書き戻す「からだのこと」(#135)。
 *
 * あの画面は身長を聞かず、体重と活動量は「かんたん」のときだけ聞く。読み込んだ値を
 * 書き戻さないと、初期設定で入れた値が保存のたびに消える(`updateProfile` は渡された
 * 列だけを書き換えるので、渡さなかった列は null になる)。
 * かんたんモードで入れ直したときだけ、その値を使う。
 */
export function carriedBody(
  stored: StoredBody,
  mode: 'beginner' | 'expert',
  enteredWeightKg: number | null,
  enteredActivity: Activity,
): BodyColumns {
  const carried: BodyColumns = {};
  if (stored.heightCm !== null) carried.heightCm = stored.heightCm;
  const weightKg =
    mode === 'beginner' && enteredWeightKg !== null ? enteredWeightKg : stored.weightKg;
  if (weightKg !== null) carried.weightKg = weightKg;
  const activity = mode === 'beginner' ? enteredActivity : stored.activity;
  if (activity !== null) carried.activity = activity;
  return carried;
}

/** 範囲内か。画面は false のとき保存せず、理由を出す。 */
export function inRange(key: keyof typeof LIMITS, value: number): boolean {
  const { min, max } = LIMITS[key];
  return Number.isFinite(value) && value >= min && value <= max;
}
