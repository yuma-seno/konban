import { describe, expect, it } from 'vitest';

import { emptyUserData, serializeUserData, updateSection } from './document';
import { createLocalCache } from './localCache';
import { LATER, memoryFile, sampleProfile } from './testing';

describe('localCache', () => {
  it('書いた文書をそのまま読み戻す', async () => {
    const cache = createLocalCache(memoryFile());
    const data = updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま'), LATER);

    await cache.write(data);

    expect(await cache.read()).toEqual(data);
  });

  it('まだ無ければ空の文書', async () => {
    const cache = createLocalCache(memoryFile());

    expect(await cache.read()).toEqual(emptyUserData());
  });

  it('壊れていても空の文書(同期先の値を消さない)', async () => {
    const cache = createLocalCache(memoryFile('{"version":1,"sections":'));

    expect(await cache.read()).toEqual(emptyUserData());
  });

  it('消すと空に戻る', async () => {
    const file = memoryFile();
    const cache = createLocalCache(file);
    await cache.write(updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま'), LATER));

    await cache.remove();

    expect(file.content).toBeNull();
    expect(await cache.read()).toEqual(emptyUserData());
  });

  it('別の版が保存した文書は読まない', async () => {
    const data = updateSection(emptyUserData(), 'profile', sampleProfile('ゆうま'), LATER);
    const previous = JSON.stringify({ ...JSON.parse(serializeUserData(data)), version: 1 });
    const cache = createLocalCache(memoryFile(previous));

    expect(await cache.read()).toEqual(emptyUserData());
  });
});
