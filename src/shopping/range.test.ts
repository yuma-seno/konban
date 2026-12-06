import { describe, expect, it } from 'vitest';

import { defaultRange, endOfWeek, shiftRange, todayIso, weekdayOf } from './range';

describe('todayIso', () => {
  it('端末のローカル時刻の年月日を返す(UTC へ寄せない)', () => {
    // 同じ日なら、朝でも夜でも同じ日付。日付が変わるのは現地の 0 時。
    expect(todayIso(new Date(2026, 0, 5, 3, 0))).toBe('2026-01-05');
    expect(todayIso(new Date(2026, 0, 5, 23, 30))).toBe('2026-01-05');
  });

  it('月日は2桁にそろえる', () => {
    expect(todayIso(new Date(2026, 0, 9, 12, 0))).toBe('2026-01-09');
    expect(todayIso(new Date(2026, 11, 31, 12, 0))).toBe('2026-12-31');
  });
});

describe('defaultRange', () => {
  it('今日から、その週の日曜まで', () => {
    // 2026-01-05 は月曜、その週の日曜は 2026-01-11。
    expect(weekdayOf('2026-01-05')).toBe(1);
    expect(defaultRange('2026-01-05')).toEqual({ from: '2026-01-05', to: '2026-01-11' });
  });

  it('週の途中でも、終わりは同じ日曜', () => {
    for (const date of ['2026-01-05', '2026-01-07', '2026-01-10']) {
      expect(endOfWeek(date)).toBe('2026-01-11');
    }
  });

  it('今日が日曜なら、範囲はその日だけ', () => {
    expect(weekdayOf('2026-01-11')).toBe(0);
    expect(defaultRange('2026-01-11')).toEqual({ from: '2026-01-11', to: '2026-01-11' });
  });

  it('土曜の範囲は翌日の日曜まで', () => {
    expect(defaultRange('2026-01-10')).toEqual({ from: '2026-01-10', to: '2026-01-11' });
  });

  it('月をまたぐ週も日曜で終わる', () => {
    // 2026-01-28 は水曜、その週の日曜は 2026-02-01。
    expect(defaultRange('2026-01-28')).toEqual({ from: '2026-01-28', to: '2026-02-01' });
  });

  it('うるう年をまたいでも日付として進む', () => {
    // 2028-02-28 は月曜、その週の日曜は 2028-03-05(2028 はうるう年)。
    expect(weekdayOf('2028-02-28')).toBe(1);
    expect(defaultRange('2028-02-28')).toEqual({ from: '2028-02-28', to: '2028-03-05' });
  });
});

describe('shiftRange', () => {
  const week = { from: '2026-01-05', to: '2026-01-11' };

  it('開始日を動かしても、終了日は動かない', () => {
    expect(shiftRange(week, 'from', 1)).toEqual({ from: '2026-01-06', to: '2026-01-11' });
    expect(shiftRange(week, 'from', -1)).toEqual({ from: '2026-01-04', to: '2026-01-11' });
  });

  it('終了日を動かしても、開始日は動かない', () => {
    expect(shiftRange(week, 'to', 1)).toEqual({ from: '2026-01-05', to: '2026-01-12' });
    expect(shiftRange(week, 'to', -1)).toEqual({ from: '2026-01-05', to: '2026-01-10' });
  });

  it('開始日が終了日を越えたら、終了日も連れて行く', () => {
    expect(shiftRange({ from: '2026-01-05', to: '2026-01-06' }, 'from', 3)).toEqual({
      from: '2026-01-08',
      to: '2026-01-08',
    });
  });

  it('終了日が開始日を越えたら、開始日も連れて行く', () => {
    expect(shiftRange({ from: '2026-01-05', to: '2026-01-06' }, 'to', -3)).toEqual({
      from: '2026-01-03',
      to: '2026-01-03',
    });
  });

  it('月をまたいでも日付として動く', () => {
    expect(shiftRange({ from: '2026-01-31', to: '2026-02-01' }, 'to', 1)).toEqual({
      from: '2026-01-31',
      to: '2026-02-02',
    });
  });
});
