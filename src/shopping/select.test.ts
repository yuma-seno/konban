import { describe, expect, it } from 'vitest';

import { monthCells, selectionRange } from './select';

describe('selectionRange', () => {
  it('指を置いた日から、指が乗っている日までを範囲にする', () => {
    expect(selectionRange({ anchor: '2025-12-12', hover: '2025-12-14' })).toEqual({
      from: '2025-12-12',
      to: '2025-12-14',
    });
  });

  it('前へ動かしても前後の順に直す', () => {
    expect(selectionRange({ anchor: '2025-12-14', hover: '2025-12-12' })).toEqual({
      from: '2025-12-12',
      to: '2025-12-14',
    });
  });

  it('短く触れただけなら1日ぶん', () => {
    expect(selectionRange({ anchor: '2025-12-12', hover: '2025-12-12' })).toEqual({
      from: '2025-12-12',
      to: '2025-12-12',
    });
  });
});

describe('monthCells', () => {
  it('日曜始まりで、月の外は空き', () => {
    const cells = monthCells('2025-12');

    // 2025年12月1日は月曜。日曜のところが空く。
    expect(cells.slice(0, 3)).toEqual([null, '2025-12-01', '2025-12-02']);
    const days = cells.filter((cell) => cell !== null);
    expect(days).toHaveLength(31);
    expect(days.at(-1)).toBe('2025-12-31');
  });

  it('週の長さに揃える', () => {
    for (const month of ['2025-12', '2026-02', '2026-03']) {
      expect(monthCells(month).length % 7).toBe(0);
    }
  });

  it('うるう年の2月は29日ある', () => {
    const days = monthCells('2024-02').filter((cell) => cell !== null);
    expect(days).toHaveLength(29);
    expect(days.at(-1)).toBe('2024-02-29');
  });
});
