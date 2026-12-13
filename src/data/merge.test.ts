import { describe, expect, it } from 'vitest';

import { emptyUserData, updateSection } from './document';
import { mergeUserData } from './merge';
import { EARLIER, LATER, samplePantry, sampleProfile } from './testing';

describe('mergeUserData', () => {
  it('セクションごとに新しいほうを採る', () => {
    const local = updateSection(
      updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま'), LATER),
      'pantry',
      { items: samplePantry('卵') },
      EARLIER,
    );
    const remote = updateSection(
      updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま(古い)'), EARLIER),
      'pantry',
      { items: samplePantry('牛乳') },
      LATER,
    );

    const result = mergeUserData(local, remote);

    expect(result.data.sections.profile.value).toEqual(sampleProfile('ゆうま'));
    expect(result.data.sections.pantry.value).toEqual({ items: samplePantry('牛乳') });
    expect(result.fromLocal).toEqual(['profile']);
    expect(result.fromRemote).toEqual(['pantry']);
  });

  it('端末だけが値を持つセクションは、同期先へ送る対象になる', () => {
    const local = updateSection(emptyUserData(), 'shopping', { range: null, purchased: { 卵: true } }, LATER);

    const result = mergeUserData(local, emptyUserData());

    expect(result.data.sections.shopping.value.purchased).toEqual({ 卵: true });
    expect(result.fromLocal).toEqual(['shopping']);
    expect(result.fromRemote).toEqual([]);
  });

  it('同期先だけが値を持つセクションは取り込む(まだ何も無い端末)', () => {
    const remote = updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま'), LATER);

    const result = mergeUserData(emptyUserData(), remote);

    expect(result.data.sections.profile.value).toEqual(sampleProfile('ゆうま'));
    expect(result.fromRemote).toEqual(['profile']);
    expect(result.fromLocal).toEqual([]);
  });

  it('更新時刻が同じなら端末側を残し、どちらも送り直しの対象にしない', () => {
    const local = updateSection(emptyUserData(), 'shopping', { range: null, purchased: { 卵: true } }, LATER);
    const remote = updateSection(emptyUserData(), 'shopping', { range: null, purchased: {} }, LATER);

    const result = mergeUserData(local, remote);

    expect(result.data.sections.shopping.value.purchased).toEqual({ 卵: true });
    expect(result.fromLocal).toEqual([]);
    expect(result.fromRemote).toEqual([]);
  });
});
