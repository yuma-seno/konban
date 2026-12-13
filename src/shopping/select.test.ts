import { describe, expect, it } from 'vitest';

import { dayAtPoint, monthCells, selectionRange } from './select';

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

describe('dayAtPoint', () => {
  // 幅 350 の格子。1列 50、1行 44。2025年12月1日は月曜なので先頭が空く。
  const box = { x: 20, y: 100, width: 350 };
  const cells = monthCells('2025-12');

  it('触れた列と行の日付を返す', () => {
    // 1列目(月)の1行目が12月1日。
    expect(dayAtPoint({ x: 20 + 50 + 10, y: 100 + 10 }, box, cells, 44)).toBe('2025-12-01');
    // 2行目の土曜(右端)が12月13日。
    expect(dayAtPoint({ x: 20 + 300 + 10, y: 100 + 44 + 10 }, box, cells, 44)).toBe('2025-12-13');
  });

  it('その日付の上に文字があっても、同じ日付を返す', () => {
    // 指の位置は画面座標なので、セルの中のどこを触っても答えは変わらない。
    expect(dayAtPoint({ x: 20 + 50 + 1, y: 100 + 1 }, box, cells, 44)).toBe('2025-12-01');
    expect(dayAtPoint({ x: 20 + 50 + 48, y: 100 + 43 }, box, cells, 44)).toBe('2025-12-01');
  });

  it('月の外の升目と、格子の外は null', () => {
    // 1行目の日曜は空き。
    expect(dayAtPoint({ x: 20 + 10, y: 100 + 10 }, box, cells, 44)).toBeNull();
    expect(dayAtPoint({ x: 20 - 1, y: 100 + 10 }, box, cells, 44)).toBeNull();
    expect(dayAtPoint({ x: 20 + 10, y: 100 - 1 }, box, cells, 44)).toBeNull();
  });

  it('格子の下の余白は、その月の外として null', () => {
    expect(dayAtPoint({ x: 20 + 10, y: 100 + 44 * 6 }, box, cells, 44)).toBeNull();
  });
});
