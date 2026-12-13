import { describe, expect, it } from 'vitest';

import { estimateTargets } from '../profile/estimate';
import {
  DEFAULT_BODY,
  carriedBody,
  targetsToSave,
  GOALS,
  LIMITS,
  goalDelta,
  goalLabel,
  inRange,
  targetsFor,
  typedFrom,
  weightFromX,
  weightRatio,
} from './body';

describe('からだのこと(初期設定の2段目)', () => {
  it('目的はデザインの3択(痩せたい / 健康でいたい / 体を鍛えたい)の順', () => {
    expect(GOALS.map((goal) => goal.label)).toEqual(['痩せたい', '健康でいたい', '体を鍛えたい']);
    expect(goalLabel('maintain')).toBe('健康でいたい');
  });

  it('3択は維持からの増減で見せる(体重を聞く前に絶対の kcal を出さない)', () => {
    expect(goalDelta('lose')).toBe('1日 −250 kcal');
    expect(goalDelta('maintain')).toBe('1日 そのまま');
    expect(goalDelta('build')).toBe('1日 +300 kcal');
  });

  it('5つの値から1日の目安を出す(目的が目標に効く)', () => {
    const maintain = targetsFor(DEFAULT_BODY, 'maintain');
    expect(maintain).toEqual(
      estimateTargets({
        sex: DEFAULT_BODY.sex,
        weightKg: DEFAULT_BODY.weightKg,
        activity: DEFAULT_BODY.activity,
        goal: 'maintain',
      }),
    );
    expect(targetsFor(DEFAULT_BODY, 'lose').kcal).toBe(maintain.kcal - 250);
  });

  it('体重スライダーは押した位置を 0.5kg 刻みに丸め、端で止まる', () => {
    // 幅 320px で 35〜120kg。
    expect(weightFromX(0, 320)).toBe(LIMITS.weightKg.min);
    expect(weightFromX(320, 320)).toBe(LIMITS.weightKg.max);
    expect(weightFromX(-50, 320)).toBe(LIMITS.weightKg.min);
    expect(weightFromX(9999, 320)).toBe(LIMITS.weightKg.max);
    expect(weightFromX(160, 320)).toBe(77.5);
    // 0.5kg 単位なので、その間の位置は近い方に寄る。
    expect(weightFromX(1, 320) % 0.5).toBe(0);
  });

  it('横幅がまだ測れていなければ最小値(0除算しない)', () => {
    expect(weightFromX(10, 0)).toBe(LIMITS.weightKg.min);
  });

  it('体重の位置と値は互いに戻せる', () => {
    for (const weight of [35, 58, 77.5, 120]) {
      expect(weightFromX(weightRatio(weight) * 320, 320)).toBe(weight);
    }
  });

  it('入力できる範囲の外は受け付けない', () => {
    expect(inRange('age', 34)).toBe(true);
    expect(inRange('age', 14)).toBe(false);
    expect(inRange('heightCm', 165)).toBe(true);
    expect(inRange('heightCm', 250)).toBe(false);
    expect(inRange('weightKg', 58)).toBe(true);
    expect(inRange('weightKg', Number.NaN)).toBe(false);
  });

  it('/profile の保存で、からだのこと(身長・体重・活動量)が消えない', () => {
    const stored = { heightCm: 178, weightKg: 75, activity: 'high' as const };

    // 「玄人」で開いた /profile の保存。体重・活動量は聞いていないので、保存済みの値。
    expect(carriedBody(stored, 'expert', 60, 'normal')).toEqual({
      heightCm: 178,
      weightKg: 75,
      activity: 'high',
    });

    // 「かんたん」で体重を選び直したら、その体重と活動量。
    expect(carriedBody(stored, 'beginner', 73, 'normal')).toEqual({
      heightCm: 178,
      weightKg: 73,
      activity: 'normal',
    });

    // まだ何も保存していない項目は、null で上書きしない(列として入れない)。
    expect(carriedBody({ heightCm: null, weightKg: null, activity: null }, 'expert', null, 'normal')).toEqual(
      {},
    );
  });

  it('設定から開いて何も変えずに保存したら、保存済みの目標をそのまま使う', () => {
    const derived = targetsFor(DEFAULT_BODY, 'maintain');
    const stored = { kcal: 2100, proteinG: 110, fatG: 60, carbsG: 220 };

    // 触っていない: 保存済みの値(手で入れた目標でも置き換えない)。
    expect(
      targetsToSave({ mode: 'easy', typed: derived, derived, stored, edited: false }),
    ).toEqual(stored);
    // 身体の値か目的を変えた: 計算し直した値。
    expect(targetsToSave({ mode: 'easy', typed: derived, derived, stored, edited: true })).toEqual(
      derived,
    );
    // 数値で入力: 入れた値。
    expect(
      targetsToSave({ mode: 'numbers', typed: stored, derived, stored, edited: false }),
    ).toEqual(stored);
    // 初回(保存済みが無い): 計算した値。
    expect(targetsToSave({ mode: 'easy', typed: derived, derived, stored: null, edited: false })).toEqual(
      derived,
    );
  });

  it('数値で入力に切り替えたときは、見積りをそのまま出発点にする', () => {
    const targets = targetsFor(DEFAULT_BODY, 'build');
    const typed = typedFrom(targets);
    expect(typed).toEqual(targets);
    expect(typed).not.toBe(targets);
  });
});
