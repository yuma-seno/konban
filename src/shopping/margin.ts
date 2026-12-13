/**
 * 買う量の丸め(親 Issue §3.4)。
 *
 * レシピの 320g をそのまま買いに行くと、家にある 300g との差 20g のために店に寄る
 * ことになる。食材ごとに「これだけずれても味は変わらない」幅を持たせ、その幅の中で
 * 切り上げる。味を決める調味料は 5%、それ以外は 50%(`master.ts`)。
 *
 * 切り上げしかしないのは、足りないと作れないため。多く買って余るのは冷蔵庫に残る
 * だけで済む。
 */

/** 丸めの刻み(g)。店で読める単位だけを使う。 */
const STEPS = [1, 5, 10, 25, 50, 100, 250, 500, 1000] as const;

/**
 * 必要な量を、`margin` の幅で切り上げる。
 *
 * 刻みは「ずれてよい量(`g × margin`)を超えない、いちばん大きい刻み」にする。320g で
 * 50% なら 160g までずれてよいので刻みは 100g、400g を買う。18g で 5% なら 0.9g まで
 * しかずれられないので 1g 刻み、18g のまま。
 *
 * 刻みは 1g より細かくしない。1g 未満の刻みは店の量りに載らないし、レシピの 0.1g は
 * 栄養計算の精度であって買う量の精度ではない。
 */
export function roundUpWithMargin(g: number, margin: number): number {
  if (g <= 0) return 0;
  const allowed = g * margin;
  const step = [...STEPS].reverse().find((candidate) => candidate <= allowed) ?? 1;
  return Math.ceil(g / step) * step;
}
