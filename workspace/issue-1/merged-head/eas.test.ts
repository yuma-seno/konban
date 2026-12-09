import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

/**
 * `eas.json` は EAS Build の設定。値そのものではなく、ビルドが実機に届く形に
 * なっているかを見る。ここが崩れると、ビルドは通っても実機にインストールできない
 * ものが出る(preview がストア向けの AAB になり、iOS は署名の要る実機向けになる)。
 */
const eas = JSON.parse(readFileSync(new URL('./eas.json', import.meta.url), 'utf8'));
const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

describe('eas.json', () => {
  it('development と preview の両方がある', () => {
    expect(Object.keys(eas.build)).toEqual(expect.arrayContaining(['development', 'preview']));
  });

  it('preview の Android は APK(ストアを通さず実機にインストールできる)', () => {
    expect(eas.build.preview.distribution).toBe('internal');
    expect(eas.build.preview.android.buildType).toBe('apk');
  });

  it('preview の iOS はシミュレータ向け(証明書が要らない)', () => {
    expect(eas.build.preview.ios.simulator).toBe(true);
  });

  // ストア提出は AAB と、署名済みの IPA でしかできない。ここが APK に戻ると、
  // ビルドは通るのに Play Console が受け付けない。distribution はプロファイル全体の
  // 設定で、プラットフォームの下に書いても解決時に全体へ持ち上がる(Android にも効く)。
  it('production の Android は AAB、iOS はストア配布(シミュレータ向けではない)', () => {
    expect(eas.build.production.distribution).toBe('store');
    expect(eas.build.production.android.buildType).toBe('app-bundle');
    expect(eas.build.production.ios.simulator).toBe(false);
  });

  it('提出の資格情報は環境変数から読む(鍵をコミットしない)', () => {
    expect(eas.submit.production.android.serviceAccountKeyPath).toBe('$GOOGLE_SERVICE_ACCOUNT_KEY_PATH');
    expect(eas.submit.production.ios.ascApiKeyPath).toBe('$ASC_API_KEY_PATH');
    expect(eas.submit.production.ios.ascApiKeyId).toBe('$ASC_API_KEY_ID');
    expect(eas.submit.production.ios.ascApiKeyIssuerId).toBe('$ASC_API_KEY_ISSUER_ID');
  });

  // eas.json が名前で読む環境変数を、提出スクリプトが用意しているか。ここがずれると
  // 提出のときだけ落ちる(CI では誰も気づかない)。
  it('eas.json が読む環境変数を scripts/eas-store-cd.sh が用意する', () => {
    const script = readFileSync(new URL('./scripts/eas-store-cd.sh', import.meta.url), 'utf8');
    for (const name of ['GOOGLE_SERVICE_ACCOUNT_KEY_PATH', 'ASC_API_KEY_PATH']) {
      expect(script).toMatch(new RegExp(`^export ${name}=`, 'm'));
    }
    expect(script).toMatch(/^for name in .*\bASC_API_KEY_ID\b.*\bASC_API_KEY_ISSUER_ID\b/m);
  });

  // 同梱レシピDBは生成物で .gitignore 済みのため、EAS にアップロードされない。
  // ビルドサーバーで作らないと、バンドルの時点で assets/db/recipes.db が無い。
  it('同梱レシピDBはビルドサーバーで作る', () => {
    expect(pkg.scripts['eas-build-post-install']).toBe('npm run db:recipes');
  });
});
