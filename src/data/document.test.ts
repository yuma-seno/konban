import { describe, expect, it } from 'vitest';

import {
  DOCUMENT_VERSION,
  EMPTY_UPDATED_AT,
  SECTION_KEYS,
  emptyUserData,
  parseUserData,
  serializeUserData,
  updateSection,
} from './document';
import { LATER, samplePantry, sampleProfile } from './testing';

describe('document', () => {
  it('空の文書は4つのセクションを持ち、どれも最古の更新時刻', () => {
    const data = emptyUserData();

    expect(Object.keys(data.sections).sort()).toEqual([...SECTION_KEYS].sort());
    for (const key of SECTION_KEYS) {
      expect(data.sections[key].updatedAt).toBe(EMPTY_UPDATED_AT);
    }
  });

  it('書き換えたセクションだけが変わり、元の文書はそのまま', () => {
    const before = emptyUserData();

    const after = updateSection(before, 'pantry', { items: samplePantry('卵') }, LATER);

    expect(after.sections.pantry).toEqual({ updatedAt: LATER, value: { items: samplePantry('卵') } });
    expect(after.sections.profile).toBe(before.sections.profile);
    expect(before.sections.pantry.updatedAt).toBe(EMPTY_UPDATED_AT);
  });

  it('書き出した文書をそのまま読み戻せる', () => {
    const data = updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま'), LATER);

    expect(parseUserData(serializeUserData(data))).toEqual(data);
  });

  it('読めない文書は null', () => {
    const data = updateSection(emptyUserData(), 'plans', { plans: [] }, LATER);
    const edited = (edit: (value: Record<string, any>) => void) => {
      const value = JSON.parse(serializeUserData(data));
      edit(value);
      return JSON.stringify(value);
    };

    expect(parseUserData('{"version":')).toBeNull();
    expect(parseUserData(edited((value) => (value.version = DOCUMENT_VERSION + 1)))).toBeNull();
    expect(parseUserData(edited((value) => delete value.sections.shopping))).toBeNull();
    expect(parseUserData(edited((value) => (value.sections.plans.updatedAt = 'きのう')))).toBeNull();
  });
});
