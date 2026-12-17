/**
 * 家にあるもの(パントリー)の読み書き(親 Issue §3.4)。
 *
 * 1品1件。同じ食材を2本買えば2件になり、残量は `listPantry` を呼ぶ側が名前で合算する
 * (`src/shopping/buy.ts`)。1件に潰さないのは、買った日が違えば期限も違うため。
 *
 * 残量は推定なので、`quantity` は画面から書き換える(`setPantryQuantity`)。
 */
import type { AppData } from './app';
import { stapleItem } from '../pantry/items';
import { PANTRY_STAPLES } from '../pantry/master';
import type { PantryItem, PantrySection } from './document';

/** 保存する1品。id はデータ層が決めるので渡さない。 */
export type PantryItemInput = Omit<PantryItem, 'id'>;

/** 1品足し、その id を返す。同じ名前があっても足さずに1件増やす。 */
export async function addPantryItem(data: AppData, item: PantryItemInput): Promise<string> {
  const saved = await itemsOf(data);
  const next: PantryItem = { ...item, id: data.newId() };
  await write(data, [...saved, next]);
  return next.id;
}

/** 1品を落とす。 */
export async function removePantryItem(data: AppData, id: string): Promise<void> {
  const saved = await itemsOf(data);
  await write(data, saved.filter((item) => item.id !== id));
}

/** 残量を手で直す。0 を下回らせない。 */
export async function setPantryQuantity(
  data: AppData,
  id: string,
  quantity: number,
): Promise<void> {
  const saved = await itemsOf(data);
  await write(
    data,
    saved.map((item) => (item.id === id ? { ...item, quantity: Math.max(0, quantity) } : item)),
  );
}

/** 保存してあるものを、買った順に返す。 */
export async function listPantry(data: AppData): Promise<PantryItem[]> {
  return itemsOf(data);
}

/**
 * 基本の調味料を「ある」で入れる。画面が家にあるものを読む前に呼ぶ。入れたことは `condimentsSeeded` に残し、2回目からは
 * 何もしない: 利用者が消したものを入れ直さない。印は端末のメタではなくパントリーの
 * セクションに置く。同期されるので、別の端末で消した調味料が、その端末の初回起動で
 * 戻ってこない。既に家にある名前は足さない。
 */
export async function seedBasicCondiments(data: AppData, today: string): Promise<void> {
  const section = await sectionOf(data);
  if (section.condimentsSeeded) return;
  const have = new Set(section.items.map((item) => item.name));
  const added: PantryItem[] = PANTRY_STAPLES.filter((staple) => !have.has(staple.name)).map(
    (staple) => ({ ...(stapleItem(staple.name, today) as Omit<PantryItem, 'id'>), id: data.newId() }),
  );
  await data.write('pantry', { items: [...section.items, ...added], condimentsSeeded: true });
}

async function sectionOf(data: AppData): Promise<PantrySection> {
  return (await data.read()).sections.pantry.value;
}

async function itemsOf(data: AppData): Promise<PantryItem[]> {
  return (await sectionOf(data)).items;
}

/** 品だけを書き換える。印(`condimentsSeeded`)を落とさない。 */
async function write(data: AppData, items: PantryItem[]): Promise<void> {
  await data.write('pantry', { ...(await sectionOf(data)), items });
}
