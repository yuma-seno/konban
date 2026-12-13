import { describe, expect, it } from 'vitest';

import { MOTION_IDS } from './motions';
import { MOTION_BY_HOUR, motionIdAt } from './schedule';

/** 指定した曜日・時刻の Date。2026-01-01 は木曜日。 */
function at(dayOffset: number, hour: number): Date {
  const date = new Date(2026, 0, 1, hour, 0, 0);
  date.setDate(date.getDate() + dayOffset);
  return date;
}

describe('動きの割り当て表', () => {
  it('0 時から 23 時まで 1 行ずつある', () => {
    expect(MOTION_BY_HOUR).toHaveLength(24);
  });

  it('10 種すべてが表のどこかで使われている', () => {
    const used = new Set(MOTION_BY_HOUR.flat());
    for (const id of MOTION_IDS) expect(used, id).toContain(id);
  });

  it('時刻と曜日から動きが決まる', () => {
    // 木曜(平日)
    expect(motionIdAt(at(0, 3))).toBe('rest');
    expect(motionIdAt(at(0, 6))).toBe('peek');
    expect(motionIdAt(at(0, 9))).toBe('blink');
    expect(motionIdAt(at(0, 12))).toBe('laugh');
    expect(motionIdAt(at(0, 15))).toBe('yawn');
    expect(motionIdAt(at(0, 18))).toBe('letter');
    expect(motionIdAt(at(0, 20))).toBe('tip');
    expect(motionIdAt(at(0, 22))).toBe('wave');
    // 土曜(週末)
    expect(motionIdAt(at(2, 9))).toBe('spin');
    expect(motionIdAt(at(2, 12))).toBe('hop');
    expect(motionIdAt(at(2, 15))).toBe('wave');
    expect(motionIdAt(at(2, 18))).toBe('letter');
    expect(motionIdAt(at(2, 23))).toBe('spin');
    // 日曜も週末として同じ
    expect(motionIdAt(at(3, 12))).toBe('hop');
  });

  it('同じ時刻なら何度呼んでも同じ動き', () => {
    const date = at(0, 12);
    expect(motionIdAt(date)).toBe(motionIdAt(new Date(date.getTime())));
  });
});
