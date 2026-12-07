import { describe, expect, it } from 'vitest';
import { colors } from './index';

/**
 * WCAG の相対輝度からコントラスト比を出す。文字は 4.5:1、図形は 3:1 が基準。
 * ここを下回る色は、地に沈んで読めない(仮トークンの主ボタンは 2.67:1 だった)。
 */
function contrast(a: string, b: string): number {
  const luminance = (hex: string) => {
    const [r, g, b] = hex
      .replace('#', '')
      .match(/../g)!
      .map((pair) => {
        const channel = parseInt(pair, 16) / 255;
        return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
      });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

const TEXT_MINIMUM = 4.5;

describe('色のコントラスト', () => {
  it.each([
    ['本文', colors.text, colors.background],
    ['本文(面の上)', colors.text, colors.surface],
    ['補助の文字', colors.textMuted, colors.background],
    ['補助の文字(面の上)', colors.textMuted, colors.surface],
    ['数値', colors.number, colors.background],
    ['数値(面の上)', colors.number, colors.surface],
    ['主ボタンのラベル', colors.surface, colors.accent],
    ['注意の文字', colors.notice, colors.noticeSoft],
  ])('%s は文字の基準を満たす', (_name, foreground, background) => {
    expect(contrast(foreground, background)).toBeGreaterThanOrEqual(TEXT_MINIMUM);
  });
});
