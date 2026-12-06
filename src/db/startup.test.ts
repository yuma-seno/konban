import { describe, expect, it, vi } from 'vitest';

import { updateRecipesBeforeOpen } from './startup';

const MANIFEST_URL = 'https://cdn.example.com/recipes/manifest.json';

describe('updateRecipesBeforeOpen', () => {
  it('配信先が未設定なら、更新を呼ばずに開く側へ進む', async () => {
    const update = vi.fn(async () => 'updated');

    const attempt = await updateRecipesBeforeOpen({ manifestUrl: null, update });

    expect(attempt).toEqual({ status: 'skipped' });
    expect(update).not.toHaveBeenCalled();
  });

  it('配信先があれば、その URL で更新を終えてから戻る', async () => {
    const order: string[] = [];
    const update = async (manifestUrl: string) => {
      await Promise.resolve();
      order.push(`update:${manifestUrl}`);
    };

    const attempt = await updateRecipesBeforeOpen({ manifestUrl: MANIFEST_URL, update });
    order.push('open');

    expect(attempt).toEqual({ status: 'done' });
    expect(order).toEqual([`update:${MANIFEST_URL}`, 'open']);
  });

  it('更新が投げても起動は止めず、投げたものを返す', async () => {
    const error = new Error('Network request failed');
    const update = async () => {
      throw error;
    };

    const attempt = await updateRecipesBeforeOpen({ manifestUrl: MANIFEST_URL, update });

    expect(attempt).toEqual({ status: 'failed', error });
  });
});
