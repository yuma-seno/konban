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

  // cli.appVersionSource は remote。production の autoIncrement で versionCode と
  // buildNumber がビルドごとに Expo 側で上がる。これが無いと、同じ expo.version の
  // 再提出(提出済み gate の下で版を上げずに流し直すとき)が、ストアの versionCode
  // 重複で弾かれる。docs.expo.dev/build-reference/app-versions/#remote-version-source。
  it('production は autoIncrement を持ち、cli.appVersionSource は remote', () => {
    expect(eas.build.production.autoIncrement).toBe(true);
    expect(eas.cli.appVersionSource).toBe('remote');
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
 * ストア提出スクリプトのプラットフォーム指定と gate。CI では `deploy.on_merge` の各ジョブ
 * (stores-android / stores-ios)が EAS_STORE_PLATFORM で 1 つだけを渡す。1 つの
 * ジョブで両プラットフォームを `--wait` で順に待つと、ジョブの実行時間上限(60分)に
 * 当たる(Android のビルド待ちで時間を使い切り、iOS に着手する前に打ち切られた)。
 * ここでは git と npx をスタブに差して、スクリプトがどの eas-cli 呼び出しをしたかを
 * 記録させて確かめる。gate の「提出済みか」の問い合わせも npx で答える。
 */
const storeScript = fileURLToPath(new URL('./scripts/eas-store-cd.sh', import.meta.url));
/** 走らせたスクリプトの一時ディレクトリ(テストのたびに消す)。 */
let scratch: string[] = [];

// ストア提出スクリプトが platform ごとに何をするかを見る。eas-cli の資格情報解決は
// ここでは動かせない(トークンも Expo 側の状態も無い)ので、シークレットとプラットフォーム
// 指定の扱いだけを確かめる。

type Scenario = {
  /** gate の問い合わせが答える build:list の JSON([] なら未提出)。 */
  buildList?: string;
  /** プラットフォームごとの答え(指定があれば buildList より優先)。 */
  buildListAndroid?: string;
  buildListIos?: string;
};

function runStoreCd(
  platform?: string,
  extraEnv: Record<string, string> = {},
  scenario: Scenario = {},
): { lines: string[]; out: string } {
  const dir = mkdtempSync(join(tmpdir(), 'eas-store-cd-'));
  scratch.push(dir);
  const bin = join(dir, 'bin');
  mkdirSync(bin, { recursive: true });
  const log = join(dir, 'calls.log');
  // gate が読む app.json はチェックアウトの実物を使う(スクリプトは cwd の app.json
  // から expo.version を取るので、ここは実行ディレクトリに置く)。
  copyFileSync(new URL('./app.json', import.meta.url), join(dir, 'app.json'));
  // npx は受け取った引数を全部ログに残して成功したことにする。build:list には
  // buildList の JSON を答える(gate の「提出済みか」の答え)。
  writeFileSync(
    join(bin, 'npx'),
    [
      '#!/bin/sh',
      `echo "npx $*" >> "${log}"`,
      'case "$*" in',
      '  *build:list*android*) cat "${BUILD_LIST_ANDROID:-/dev/null}" ;;',
      '  *build:list*ios*) cat "${BUILD_LIST_IOS:-/dev/null}" ;;',
      'esac',
      'exit 0',
    ].join('\n'),
    { mode: 0o755 },
  );
  // git は deploy のジョブが見る形だけを答える(store の gate は git を使わないが、
  // gate-range.sh を source する eas-cd.sh のテストと共通のスタブ)。
  writeFileSync(
    join(bin, 'git'),
    [
      '#!/bin/sh',
      `echo "git $*" >> "${log}"`,
      'case "$1" in',
      // rev-parse: HEAD はチェックアウトしたコミット、それ以外は自分自身。
      '  rev-parse) echo "$2" ;;',
      '  fetch) exit 0 ;;',
      'esac',
    ].join('\n'),
    { mode: 0o755 },
  );
  if (scenario.buildList !== undefined) {
    writeFileSync(join(dir, 'buildlist.android.json'), scenario.buildList);
    writeFileSync(join(dir, 'buildlist.ios.json'), scenario.buildList);
  }
  if (scenario.buildListAndroid !== undefined) {
    writeFileSync(join(dir, 'buildlist.android.json'), scenario.buildListAndroid);
  }
  if (scenario.buildListIos !== undefined) {
    writeFileSync(join(dir, 'buildlist.ios.json'), scenario.buildListIos);
  }
  const out = execFileSync('bash', [storeScript], {
    cwd: dir,
    env: {
      ...process.env,
      PATH: `${bin}:${process.env.PATH ?? ''}`,
      RUNNER_TEMP: dir,
      EXPO_TOKEN: 'test-token',
      BUILD_LIST_ANDROID: join(dir, 'buildlist.android.json'),
      BUILD_LIST_IOS: join(dir, 'buildlist.ios.json'),
      // CI の外で走らせる(残っている GITHUB_SHA は store の gate が使わない)。
      GITHUB_SHA: '',
      ATOMATON_PUSH_BEFORE: '',
      ATOMATON_PUSH_AFTER: '',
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
    for (const dir of scratch) rmSync(dir, { recursive: true, force: true });
    scratch = [];
  });

  it('EAS_STORE_PLATFORM が未設定なら従来どおり両方(Android のあとに iOS)', () => {
    expect(easCommands(runStoreCd(undefined, {}, { buildList: '[]' }).lines)).toEqual([
      'whoami',
      'init',
      'build:list android',
      'build android',
      'submit android',
      'build:list ios',
      'build ios',
      'submit ios',
    ]);
  });

  it('EAS_STORE_PLATFORM=android は Android のビルドと提出だけ', () => {
    const commands = easCommands(runStoreCd('android', {}, { buildList: '[]' }).lines);
    expect(commands).toEqual(['whoami', 'init', 'build:list android', 'build android', 'submit android']);
    expect(commands.join('\n')).not.toContain(' ios');
  });

  it('EAS_STORE_PLATFORM=ios は iOS のビルドと提出だけ', () => {
    const commands = easCommands(runStoreCd('ios', {}, { buildList: '[]' }).lines);
    expect(commands).toEqual(['whoami', 'init', 'build:list ios', 'build ios', 'submit ios']);
    expect(commands.join('\n')).not.toContain(' android');
  });

  it('EAS_STORE_PLATFORM に android/ios 以外を渡すと失敗する', () => {
    expect(() => runStoreCd('windows')).toThrow();
  });

  // iOS も Android と同じく EXPO_TOKEN だけで進む。Apple の認証は eas-cli が Expo 側の
  // 割り当てから解決する。資格情報が無ければ、その時点で eas-cli が赤く落ちる
  // (黙って飛ばさない)。
  it('iOS は EXPO_TOKEN だけで eas-cli に進む(ASC のシークレットを要求しない)', () => {
    expect(easCommands(runStoreCd('ios', {}, { buildList: '[]' }).lines)).toEqual([
      'whoami',
      'init',
      'build:list ios',
      'build ios',
      'submit ios',
    ]);
  });

  it('EXPO_TOKEN が無ければ notice を出して exit 0(eas-cli は 0 回)', () => {
    const { lines, out } = runStoreCd('ios', { EXPO_TOKEN: '' }, { buildList: '[]' });
    expect(lines.filter((line) => line.includes('eas-cli'))).toEqual([]);
    expect(out).toContain('::notice::');
    expect(out).toContain('EXPO_TOKEN');
  });
});

describe('eas.json の提出と gate の固定', () => {
  // 提出の登録だけして待たない。ビルドの処理とストア側の反映はストア側で進み、
  // CI ジョブが待つべきものではない(ジョブの実行時間上限との兼ね合い)。
  it('submit は --no-wait で呼ぶ', () => {
    const script = readFileSync(new URL('./scripts/eas-store-cd.sh', import.meta.url), 'utf8');
    expect(script).toContain('--no-wait');
    expect(script).not.toMatch(/submit .*--wait(?!-)/);
  });
});

/**
 * ストア提出スクリプトの gate:「この版がすでにストアに提出されているか」で判定する。
 * push の差分方式は、deploy の merge が詰まって取り消されると、後続の deploy が自分の
 * マージコミットだけを比べて「app.json に変更が無い」と答え、版上げを静かに飛ばす
 * (PR #120 の取り消し後の #121 で実際に起きた)。提出済みかは Expo 側の状態なので、
 * push の両端に依存しない。問い合わせは `eas build:list --platform <p> --distribution
 * store --app-version <版> --json`——appVersion はユーザー向けの版(expo.version)、
 * distribution=store はストア提出のために作ったビルドだけに付く(preview の APK は
 * internal)。1 件でも見つかれば提出済み。
 */
describe('store の gate:提出済みかで判定する', () => {
  it('バージョンがすでに提出済みなら notice を出してビルドも提出もしない', () => {
    const { lines, out } = runStoreCd('ios', {}, { buildList: '[{"id":"b1"}]' });
    expect(easCommands(lines)).toEqual(['whoami', 'init', 'build:list ios']);
    expect(out).toContain('::notice::');
    expect(out).toContain('提出済み');
    expect(out).not.toContain('ビルドと提出を行います');
  });

  it('未提出のバージョンは whoami → init → build:list → build → submit の順で進む', () => {
    const { lines, out } = runStoreCd('ios', {}, { buildList: '[]' });
    expect(easCommands(lines)).toEqual(['whoami', 'init', 'build:list ios', 'build ios', 'submit ios']);
    expect(out).toContain('まだストアに提出されていない');
    // gate の問い合わせは、ユーザー向けの版を distribution=store で見る。
    const buildList = lines.find((line) => line.includes('build:list'));
    expect(buildList).toContain('--distribution store');
    expect(buildList).toContain('--app-version');
  });

  it('両プラットフォームを回すとき、提出済みの片方だけをスキップする', () => {
    // Android は提出済み、iOS は未提出。iOS の build と submit だけが走る。
    const { lines } = runStoreCd(undefined, {}, { buildListAndroid: '[{"id":"b1"}]', buildListIos: '[]' });
    expect(
      easCommands(lines).filter((command) => command.startsWith('build') || command.startsWith('submit')),
    ).toEqual([
      'build:list android',
      'build:list ios',
      'build ios',
      'submit ios',
    ]);
    // 両方の gate 問い合わせが走っている(Android の提出済み判定が iOS を保護しない)。
    expect(lines.filter((line) => line.includes('build:list')).length).toBe(2);
  });
});

/**
 * gate-range.sh(push の差分方式)は、ストアに出ないビルドのために残る。
 *
 * - `scripts/eas-cd.sh`(preview の APK): APK はストアに出ないので「提出済みか」で
 *   判定できず、push の差分と版の比較のまま。
 * - `scripts/recipes-cd.sh`(レシピ配信): 配信先に「提出済み」に相当する状態が無い。
 *
 * ストア提出(scripts/eas-store-cd.sh)だけが「提出済みか」の新しい判定に移った。
 * 「3 つのスクリプトが同じ判定を共有する」 guaranty は、移行後は「store だけが移って
 * いて、ほかの 2 つは gate-range.sh を使い続けている」ことと、gate-range.sh の
 * cat-file の欠陥が直っていること、に分けて確かめる。
 */
describe('gate の共有と gate-range.sh の欠陥修正', () => {
  it('eas-cd.sh と recipes-cd.sh は gate の比較対象を scripts/gate-range.sh に任せる', () => {
    for (const path of ['./scripts/eas-cd.sh', './scripts/recipes-cd.sh']) {
      const script = readFileSync(new URL(path, import.meta.url), 'utf8');
      expect(script, path).toContain('gate-range.sh');
      expect(script, path).not.toContain('diff --name-only HEAD^ HEAD');
    }
  });

  // git cat-file -e "X^"^{commit}" は X が存在しないときに X^ の親(祖父母)を見て
  // 「ある」と答えていた。リビジョンの存在確認は rev-parse --verify -q で行う。
  it('gate-range.sh はリビジョンの存在確認に rev-parse --verify を使う(cat-file の祖父母バグの修正)', () => {
    const gateRange = readFileSync(new URL('./scripts/gate-range.sh', import.meta.url), 'utf8');
    expect(gateRange).toContain('git rev-parse --verify -q');
    expect(gateRange).not.toMatch(/git cat-file/);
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
