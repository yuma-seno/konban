/**
 * 献立の作り直し。プロフィールの保存・「この人の献立を組み直す」・食べたものの記録が
 * 同じ道を通る。
 *
 * 計算は一瞬で終わることがあるが、作り直していると伝わる画面は一瞬では読めない。
 * そこで最低表示時間を、計算と並べて待つ(`Promise.all`)。計算が長ければ終わるまで待つ。
 */
import type { PlanProgress } from '../solver/plan';
import { generateAndSavePlan, type EnsurePlanInput, type EnsuredPlan } from './ensure';

/** 作り直しの画面を出しておく最低の長さ(ミリ秒)。 */
export const REBUILD_MIN_MS = 2000;

/** `work` と最低時間の両方が終わるまで待ち、`work` の結果を返す。`work` が失敗すれば待たずに失敗する。 */
export async function withMinimumDuration<T>(
  work: Promise<T>,
  minMs: number = REBUILD_MIN_MS,
): Promise<T> {
  const [result] = await Promise.all([work, new Promise<void>((resolve) => setTimeout(resolve, minMs))]);
  return result;
}

/** 今日から組み直して保存し、最低表示時間が過ぎてから返す。 */
export function rebuildPlan(
  input: EnsurePlanInput,
  onProgress?: PlanProgress,
  minMs: number = REBUILD_MIN_MS,
): Promise<EnsuredPlan> {
  return withMinimumDuration(generateAndSavePlan(input, onProgress), minMs);
}
