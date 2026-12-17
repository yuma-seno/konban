import { describe, expect, it } from 'vitest';

import { emptyUserData, parseUserData } from './document';
import {
  addPantryItem,
  listPantry,
  removePantryItem,
  seedBasicCondiments,
  setPantryQuantity,
} from './pantry';
import { openTestAppData } from './testing';

const SOY = {
  name: 'しょうゆ',
  quantity: 500,
  purchased: 500,
  unit: 'g',
  expiresAt: '2026-06-01',
} as const;

/** 端末に残った文書を、開き直したデータ層から読む(アプリを立ち上げ直したのと同じ)。 */
function reopen(content: string | null) {
  return openTestAppData({ local: parseUserData(content ?? '') ?? emptyUserData() }).data;
}

describe('pantry', () => {
  it('買ったものを買った順に読み出せる', async () => {
    const { data } = openTestAppData();

    const first = await addPantryItem(data, SOY);
    const second = await addPantryItem(data, { ...SOY, name: 'みりん', quantity: 400 });

    expect(await listPantry(data)).toEqual([
      { ...SOY, id: first },
      { ...SOY, name: 'みりん', quantity: 400, id: second },
    ]);
  });

  it('残量は手で直せる。0 より下にはしない', async () => {
    const { data } = openTestAppData();
    const id = await addPantryItem(data, SOY);

    await setPantryQuantity(data, id, 90);
    expect((await listPantry(data))[0].quantity).toBe(90);

    await setPantryQuantity(data, id, -20);
    expect((await listPantry(data))[0].quantity).toBe(0);
  });

  it('消せる(買い間違いを取り消す)', async () => {
    const { data } = openTestAppData();
    const id = await addPantryItem(data, SOY);

    await removePantryItem(data, id);
    expect(await listPantry(data)).toEqual([]);
  });

  it('同じ名前でも買うたびに1件増える(買った日が違えば期限も違う)', async () => {
    const { data } = openTestAppData();

    await addPantryItem(data, SOY);
    await addPantryItem(data, { ...SOY, quantity: 200, expiresAt: '2026-09-01' });

    expect(await listPantry(data)).toHaveLength(2);
  });

  it('端末に書いた内容は、開き直したデータ層からも同じように読める', async () => {
    const { data, file } = openTestAppData();
    const id = await addPantryItem(data, { ...SOY, name: '卵', quantity: 200, expiresAt: '2026-01-05' });

    expect(await listPantry(reopen(file.content))).toEqual([
      { ...SOY, id, name: '卵', quantity: 200, expiresAt: '2026-01-05' },
    ]);
  });

  describe('基本の調味料', () => {
    const TODAY = '2026-06-01';

    it('最初に「ある」で入り、既にあるものは重ねない', async () => {
      const { data } = openTestAppData();
      await addPantryItem(data, SOY);

      await seedBasicCondiments(data, TODAY);

      const items = await listPantry(data);
      const names = items.map((item) => item.name);
      expect(names).toEqual(expect.arrayContaining(['塩', '砂糖', 'しょうゆ', '味噌', 'みりん', '酢', '酒']));
      expect(names.filter((name) => name === 'しょうゆ')).toHaveLength(1);
      expect(items.every((item) => item.quantity > 0)).toBe(true);
    });

    it('一度だけ入り、消した後に開き直しても戻らない', async () => {
      const { data, file } = openTestAppData();
      await seedBasicCondiments(data, TODAY);
      const salt = (await listPantry(data)).find((item) => item.name === '塩')!;

      await removePantryItem(data, salt.id);
      await seedBasicCondiments(data, TODAY);
      expect((await listPantry(data)).some((item) => item.name === '塩')).toBe(false);

      const reopened = reopen(file.content);
      await seedBasicCondiments(reopened, TODAY);
      expect((await listPantry(reopened)).some((item) => item.name === '塩')).toBe(false);
    });
  });
});
