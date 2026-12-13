/**
 * 買い物リストの売り場分け(親 Issue §3.4)。
 *
 * 店の中を歩く順に並べる。売り場の順はマスタ(`AISLES`)が決め、商品の順は集計した
 * 一覧の順(量の多い順)をそのまま使う。店ごとに棚の順は違うが、同じ売り場のものを
 * まとめて出せば1軒で1周できる。
 */
import { AISLES, ingredientInfo, type Aisle } from '../pantry/master';

export interface AisleGroup<T> {
  aisle: Aisle;
  items: T[];
}

/** 名前を持つものを、売り場ごとにまとめる。空の売り場は出さない。 */
export function groupByAisle<T extends { name: string }>(items: readonly T[]): AisleGroup<T>[] {
  const groups = new Map<Aisle, T[]>();

  for (const item of items) {
    const aisle = ingredientInfo(item.name).aisle;
    const list = groups.get(aisle);
    if (list) {
      list.push(item);
    } else {
      groups.set(aisle, [item]);
    }
  }

  return AISLES.flatMap((aisle) => {
    const list = groups.get(aisle);
    return list ? [{ aisle, items: list }] : [];
  });
}
