import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { parseDocument } from 'yaml';
import { afterEach, describe, expect, it } from 'vitest';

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

  // ストアの資格情報(Google のサービスアカウントキー、App Store Connect API キー)は
  // Expo 側に割り当ててある。eas.json がパスを持つと、CI では値の無い環境変数が空文字に
  // なり、eas-json が解決の時点で落ちる(`"serviceAccountKeyPath" is not allowed to be
  // empty`)。だからここには何も書かない。ios の ascAppId だけは人が入れる。
  it('提出プロファイルは鍵のパスを持たず、トラックだけを持つ(キーは Expo 側)', () => {
    expect(eas.submit.production.android).toEqual({ track: 'internal' });
    for (const name of ['ascApiKeyPath', 'ascApiKeyId', 'ascApiKeyIssuerId']) {
      expect(eas.submit.production.ios ?? {}).not.toHaveProperty(name);
    }
  });

  // 鍵の中身をコミットしないことの担保。`$VAR` を書けば CI では空文字にしかならず、
  // 値を書けばそれがリポジトリに載る。どちらもしない、が今の前提。
  it('eas.json は環境変数も鍵の中身も持たない', () => {
    const raw = readFileSync(new URL('./eas.json', import.meta.url), 'utf8');
    expect(raw).not.toMatch(/\$[A-Z_]+/);
  });

  // ASC キーと Apple のチームは GitHub Secrets に置かない。eas-cli は非対話モードでも、
  // EAS 上に割り当てた ASC キーを自分で読んで Apple の認証に使う
  // (`AscApiKeyUtils.tryAuthenticateAppStoreWithEasAscApiKeyAsync`)。GitHub 側に
  // `EXPO_ASC_*` を渡しても同じキーを二重に持つだけで、`eas credentials` でも取り出せない。
  // Google のサービスアカウントキーも同じく Expo 側の割り当てを使う。
  it('提出スクリプトが要るシークレットは EXPO_TOKEN だけ', () => {
    const script = readFileSync(new URL('./scripts/eas-store-cd.sh', import.meta.url), 'utf8');
    expect(script).toContain('EXPO_TOKEN');
    for (const name of [
      'ASC_API_KEY_P8',
      'ASC_API_KEY_ID',
      'ASC_API_KEY_ISSUER_ID',
      'EXPO_APPLE_TEAM_ID',
      'EXPO_APPLE_TEAM_TYPE',
      'EXPO_ASC_API_KEY_PATH',
      'GOOGLE_SERVICE_ACCOUNT_KEY',
    ]) {
      expect(script).not.toContain(name);
    }
  });

  // 同梱レシピDBは生成物で .gitignore 済みのため、EAS にアップロードされない。
  // ビルドサーバーで作らないと、バンドルの時点で assets/db/recipes.db が無い。
  it('同梱レシピDBはビルドサーバーで作る', () => {
    expect(pkg.scripts['eas-build-post-install']).toBe('npm run db:recipes');
  });
});

/**
 * ストア提出スクリプトのプラットフォーム指定。CI では `deploy.on_merge` の各ジョブ
 * (stores-android / stores-ios)が EAS_STORE_PLATFORM で 1 つだけを渡す。1 つの
 * ジョブで両プラットフォームを `--wait` で順に待つと、ジョブの実行時間上限(60分)に
 * 当たる(Android のビルド待ちで時間を使い切り、iOS に着手する前に打ち切られた)。
 * ここでは git と npx をスタブに差して、スクリプトがどの eas-cli 呼び出しをしたかを
 * 記録させて確かめる。gate の版比較には本物の node が使われるので、実物の app.json を
 * 一時ディレクトリにコピーする。
 */
const storeScript = fileURLToPath(new URL('./scripts/eas-store-cd.sh', import.meta.url));
let scratch: string | undefined;

// ストア提出スクリプトが platform ごとに何をするかを見る。eas-cli の資格情報解決は
// ここでは動かせない(トークンも Expo 側の状態も無い)ので、シークレットとプラットフォーム
// 指定の扱いだけを確かめる。

function runStoreCd(
  platform?: string,
  extraEnv: Record<string, string> = {},
): { lines: string[]; out: string } {
  const dir = mkdtempSync(join(tmpdir(), 'eas-store-cd-'));
  scratch = dir;
  const bin = join(dir, 'bin');
  mkdirSync(bin, { recursive: true });
  const log = join(dir, 'calls.log');
  // リダイレクト先の previous ファイルと同じ場所を使うと、シェルが先にファイルを
  // 空にしてから stub が読むことになるので、fixture は別の名前にする。
  const fixture = join(dir, 'fixture.previous.json');
  writeFileSync(fixture, '{"expo":{"version":"0.0.1"}}');
  copyFileSync(new URL('./app.json', import.meta.url), join(dir, 'app.json'));
  // npx は受け取った引数を全部ログに残して成功したことにする。
  writeFileSync(join(bin, 'npx'), `#!/bin/sh\necho "npx $*" >> "${log}"\n`, { mode: 0o755 });
  // git は「履歴がある・app.json が変わった・前の app.json は 0.0.1」を答えるだけ。
  writeFileSync(
    join(bin, 'git'),
    [
      '#!/bin/sh',
      `echo "git $*" >> "${log}"`,
      'case "$1" in',
      '  rev-parse) exit 0 ;;',
      '  diff) echo app.json ;;',
      `  show) cat "${fixture}" ;;`,
      'esac',
    ].join('\n'),
    { mode: 0o755 },
  );
  const out = execFileSync('bash', [storeScript], {
    cwd: dir,
    env: {
      ...process.env,
      PATH: `${bin}:${process.env.PATH ?? ''}`,
      RUNNER_TEMP: dir,
      EXPO_TOKEN: 'test-token',
      ...(platform ? { EAS_STORE_PLATFORM: platform } : {}),
      ...extraEnv,
    },
  }).toString();
  // npx が 1 回も走らなかった場合(log が作られていない場合)は空配列。
  return { lines: existsSync(log) ? readFileSync(log, 'utf8').split('\n') : [], out };
}

// eas-cli の呼び出しだけを抜き出して「サブコマンド --platform X」の形にする。
function easCommands(lines: string[]): string[] {
  return lines
    .filter((line) => line.includes('eas-cli'))
    .map((line) => {
      const platform = /--platform (\S+)/.exec(line)?.[1];
      return platform ? `${line.split(' ')[3]} ${platform}` : line.split(' ')[3];
    });
}

describe('scripts/eas-store-cd.sh のプラットフォーム指定', () => {
  afterEach(() => {
    if (scratch) rmSync(scratch, { recursive: true, force: true });
    scratch = undefined;
  });

  it('EAS_STORE_PLATFORM が未設定なら従来どおり両方(Android のあとに iOS)', () => {
    expect(easCommands(runStoreCd().lines)).toEqual([
      'whoami',
      'init',
      'build android',
      'submit android',
      'build ios',
      'submit ios',
    ]);
  });

  it('EAS_STORE_PLATFORM=android は Android のビルドと提出だけ', () => {
    const commands = easCommands(runStoreCd('android').lines);
    expect(commands).toEqual(['whoami', 'init', 'build android', 'submit android']);
    expect(commands.join('\n')).not.toContain('ios');
  });

  it('EAS_STORE_PLATFORM=ios は iOS のビルドと提出だけ', () => {
    const commands = easCommands(runStoreCd('ios').lines);
    expect(commands).toEqual(['whoami', 'init', 'build ios', 'submit ios']);
    expect(commands.join('\n')).not.toContain('android');
  });

  it('EAS_STORE_PLATFORM に android/ios 以外を渡すと失敗する', () => {
    expect(() => runStoreCd('windows')).toThrow();
  });

  // iOS も Android と同じく EXPO_TOKEN だけで進む。Apple の認証は eas-cli が Expo 側の
  // 割り当てから解決する。資格情報が無ければ、その時点で eas-cli が赤く落ちる
  // (黙って飛ばさない)。
  it('iOS は EXPO_TOKEN だけで eas-cli に進む(ASC のシークレットを要求しない)', () => {
    expect(easCommands(runStoreCd('ios').lines)).toEqual([
      'whoami',
      'init',
      'build ios',
      'submit ios',
    ]);
  });

  it('EXPO_TOKEN が無ければ notice を出して exit 0(eas-cli は 0 回)', () => {
    const { lines, out } = runStoreCd('ios', { EXPO_TOKEN: '' });
    expect(lines.filter((line) => line.includes('eas-cli'))).toEqual([]);
    expect(out).toContain('::notice::');
    expect(out).toContain('EXPO_TOKEN');
  });
});

/**
 * `config.yaml` の `deploy.on_merge`。1 エントリが 1 ジョブで、stores はプラットフォーム
 * ごとに分かれている(1 つのジョブで両方待つと 60 分上限に当たるため)。インデントの
 * 崩れ(2 個目の `- name:` の段違い)はここで検出する。
 */
describe('config.yaml のストア提出ジョブ', () => {
  it('stores は stores-android と stores-ios に分かれ、各ジョブは 1 プラットフォームだけ渡す', () => {
    const doc = parseDocument(readFileSync(new URL('./.github/atomaton/config.yaml', import.meta.url), 'utf8'));
    const entries = (
      doc.toJS() as { deploy: { on_merge: { name: string; secrets?: string[]; commands?: string[] }[] } }
    ).deploy.on_merge;
    expect(entries.map((entry) => entry.name)).toEqual([
      'recipes',
      'android-preview',
      // Android を先に: 提出が通る可能性があるのは Android だけ(eas.json に
      // ascAppId が入るまで iOS はどの道でも落ちる)。fail-fast で後続が止まる
      // ので、落ちるものを前に置かない。
      'stores-android',
      'stores-ios',
    ]);
    const byName = Object.fromEntries(entries.map((entry) => [entry.name, entry]));
    // 資格情報(ASC キー、証明書・プロファイル、サービスアカウントキー、キーストア)は
    // どちらも Expo 側の割り当てを eas-cli が読むので、シークレットは EXPO_TOKEN だけ。
    expect(byName['stores-ios'].secrets).toEqual(['EXPO_TOKEN']);
    expect(byName['stores-android'].secrets).toEqual(['EXPO_TOKEN']);
    for (const entry of entries.filter((entry) => entry.name.startsWith('stores-'))) {
      expect(entry.commands).toEqual([
        `EAS_STORE_PLATFORM=${entry.name.slice('stores-'.length)} bash scripts/eas-store-cd.sh`,
      ]);
    }
  });
});
