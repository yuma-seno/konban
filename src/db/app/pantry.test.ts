import { describe, expect, it } from 'vitest';

import { openTestAppDb } from '../testing';
import { addPantryItem, listPantry, removePantryItem, setPantryQuantity } from './pantry';

const SOY = {
  name: 'しょうゆ',
  quantity: 500,
  purchased: 500,
  unit: 'g',
  expiresAt: '2026-06-01',
} as const;

describe('pantry', () => {
  it('買ったものを買った順に読み出せる', async () => {
    const { db } = await openTestAppDb();

    const first = await addPantryItem(db, SOY);
    const second = await addPantryItem(db, { ...SOY, name: 'みりん', quantity: 400 });

    expect(await listPantry(db)).toEqual([
      { ...SOY, id: first },
      { ...SOY, name: 'みりん', quantity: 400, id: second },
    ]);
  });

  it('残量は手で直せる。0 より下にはしない', async () => {
    const { db } = await openTestAppDb();
    const id = await addPantryItem(db, SOY);

    await setPantryQuantity(db, id, 90);
    expect((await listPantry(db))[0].quantity).toBe(90);

    await setPantryQuantity(db, id, -20);
    expect((await listPantry(db))[0].quantity).toBe(0);
  });

  it('消せる(買い間違いを取り消す)', async () => {
    const { db } = await openTestAppDb();
    const id = await addPantryItem(db, SOY);

    await removePantryItem(db, id);
    expect(await listPantry(db)).toEqual([]);
  });
});
