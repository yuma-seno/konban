import { describe, expect, it } from 'vitest';

import { appConfig, recipesUpdateUrl } from './config';

const MANIFEST_URL = 'https://cdn.example.com/recipes/manifest.json';

describe('recipesUpdateUrl', () => {
  it('配信先が未設定なら null(起動時に差分更新を呼ばない)', () => {
    expect(recipesUpdateUrl({ recipesManifestUrl: '' })).toBeNull();
    expect(recipesUpdateUrl({ recipesManifestUrl: '   ' })).toBeNull();
  });

  it('設定されていればその URL を返す', () => {
    expect(recipesUpdateUrl({ recipesManifestUrl: MANIFEST_URL })).toBe(MANIFEST_URL);
    expect(recipesUpdateUrl({ recipesManifestUrl: ` ${MANIFEST_URL} ` })).toBe(MANIFEST_URL);
  });

  it('いまの設定は配信先未定なので、同梱DBのまま動く', () => {
    expect(recipesUpdateUrl(appConfig)).toBeNull();
  });
});
