import { afterEach, describe, expect, it, vi } from 'vitest';

import { withMinimumDuration } from './rebuild';

describe('withMinimumDuration', () => {
  afterEach(() => vi.useRealTimers());

  it('計算が早く終わっても、最低時間が過ぎるまで返さない', async () => {
    vi.useFakeTimers();
    let settled = false;
    const result = withMinimumDuration(Promise.resolve('done'), 2000).then((value) => {
      settled = true;
      return value;
    });

    await vi.advanceTimersByTimeAsync(1999);
    expect(settled).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    expect(await result).toBe('done');
  });

  it('計算が長ければ、終わるまで返さない', async () => {
    vi.useFakeTimers();
    let finish: (value: string) => void = () => {};
    const work = new Promise<string>((resolve) => (finish = resolve));
    let settled = false;
    const result = withMinimumDuration(work, 2000).then((value) => {
      settled = true;
      return value;
    });

    await vi.advanceTimersByTimeAsync(5000);
    expect(settled).toBe(false);
    finish('late');
    expect(await result).toBe('late');
  });
});
