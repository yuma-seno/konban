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
  //
  // 例外は EXPO_APPLE_TEAM_ID だけ。キーの代わりではなく、キーから Apple チームを
  // 解決できないときに eas-cli が問い合わせに代えて読む値(`resolveAppleTeamAsync`)。
  it('提出スクリプトが読むシークレットは EXPO_TOKEN と EXPO_APPLE_TEAM_ID だけ', () => {
    const script = readFileSync(new URL('./scripts/eas-store-cd.sh', import.meta.url), 'utf8');
    expect(script).toContain('EXPO_TOKEN');
    expect(script).toContain('EXPO_APPLE_TEAM_ID');
    for (const name of [
      'ASC_API_KEY_P8',
      'ASC_API_KEY_ID',
      'ASC_API_KEY_ISSUER_ID',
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
const previewScript = fileURLToPath(new URL('./scripts/eas-cd.sh', import.meta.url));
/** 走らせたスクリプトの一時ディレクトリ(テストのたびに消す)。 */
let scratch: string[] = [];

/** チェックアウトの先端と、この run が配るコミット。run 48813336776 の実際の値。 */
const HEAD_SHA = '60cd742aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa';
const DISPATCHED_SHA = '7538f29bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb';

type Scenario = {
  /** gate の問い合わせが答える build:list の JSON([] なら未提出)。 */
  buildList?: string;
  /** プラットフォームごとの答え(指定があれば buildList より優先)。 */
  buildListAndroid?: string;
  buildListIos?: string;
  /** --status finished を付けずに問い合わせたときに返す一覧(状態で絞っていない)。 */
  rawBuildListIos?: string;
  /** チェックアウトしたコミット(ジョブが始まった時点のブランチ先端)。 */
  head?: string;
  /** GITHUB_SHA。run が作られた時点のブランチ先端。 */
  githubSha?: string;
  /** dispatch された push の両端(ATOMATON_PUSH_BEFORE / ATOMATON_PUSH_AFTER)。 */
  pushBefore?: string;
  pushAfter?: string;
  /** 「app.json が変わった」と答える 2 点。これ以外の範囲では変更なしを返す。 */
  changedRange?: string;
  /** 手元に無いコミットがある状態にする(rev-parse が失敗し、fetch で探す経路)。 */
  missingCommits?: boolean;
};

function makeBin(dir: string, scenario: Scenario): string {
  const bin = join(dir, 'bin');
  mkdirSync(bin, { recursive: true });
  const log = join(dir, 'calls.log');
  // npx は受け取った引数を全部ログに残して成功したことにする。build:list には
  // buildList の JSON を答える(gate の「提出済みか」の答え)。--status finished が
  // 付いていれば finished の一覧(BUILD_LIST_*)を、付いていなければ状態で絞っていない
  // 一覧(RAW_BUILD_LIST_*)を返す——本物の eas-cli が状態で絞るのをここで再現する。
  // gate が --status finished を付け忘れると、errored / canceled の記録を「提出済み」
  // と読むことになるので、その回帰は RAW の一覧がそれらを含むことで落ちる。
  writeFileSync(
    join(bin, 'npx'),
    [
      '#!/bin/sh',
      `echo "npx $*" >> "${log}"`,
      // eas-cli に届いた EXPO_APPLE_TEAM_ID を記録する(スクリプトが落としたり
      // 上書きしたりしていないことの証拠)。
      `echo "env EXPO_APPLE_TEAM_ID=\${EXPO_APPLE_TEAM_ID:-}" >> "${log}"`,
      'case "$*" in',
      '  *build:list*android*)',
      '    case "$*" in',
      '      *--status\\ finished*) cat "${BUILD_LIST_ANDROID:-/dev/null}" ;;',
      '      *) cat "${RAW_BUILD_LIST_ANDROID:-/dev/null}" ;;',
      '    esac ;;',
      '  *build:list*ios*)',
      '    case "$*" in',
      '      *--status\\ finished*) cat "${BUILD_LIST_IOS:-/dev/null}" ;;',
      '      *) cat "${RAW_BUILD_LIST_IOS:-/dev/null}" ;;',
      '    esac ;;',
      'esac',
      'exit 0',
    ].join('\n'),
    { mode: 0o755 },
  );
  // git は deploy のジョブが見る形だけを答える。diff は「指定された 2 点」でだけ
  // 変更ありを返す——これが、gate-range.sh が実際にどの 2 点を比べたかの証拠になる
  // (eas-cd.sh と gate-range.sh の挙動テストで使う)。
  const fixture = join(dir, 'fixture.previous.json');
  writeFileSync(fixture, '{"expo":{"version":"0.0.1"}}');
  const currentVersion = JSON.parse(
    readFileSync(new URL('./app.json', import.meta.url), 'utf8'),
  ).expo.version;
  const head = scenario.head ?? HEAD_SHA;
  writeFileSync(
    join(bin, 'git'),
    [
      '#!/bin/sh',
      `echo "git $*" >> "${log}"`,
      'case "$1" in',
      // rev-parse --verify: HEAD と、(存在するなら)渡されたリビジョン。missingCommits
      // では HEAD 以外を「手元に無い」ことにして、fetch で探す経路を通す。
      `  rev-parse) if [ "$2" = "HEAD" ]; then echo "${head}"; elif [ -n "\${MISSING_COMMITS:-}" ]; then exit 1; else echo "$2"; fi ;;`,
      '  fetch) exit 0 ;;',
      // 前のコミットの app.json は 0.0.1、配るコミットのものは実物と同じ版。どちらを
      // 見せたかは、渡されたリビジョン(親か、push の始点か)で決める。
      `  show) rev="\${2%%:*}"; if [ "$rev" != "\${rev%^}" ] || [ "$rev" = "\${FAKE_BEFORE:-}" ]; then cat "${fixture}"; else echo '{"expo":{"version":"${currentVersion}"}}'; fi ;;`,
      `  diff) [ "$3 $4" = "${scenario.changedRange ?? 'HEAD^ HEAD'}" ] && echo app.json; exit 0 ;;`,
      'esac',
    ].join('\n'),
    { mode: 0o755 },
  );
  return bin;
}

function runStoreCd(
  platform?: string,
  extraEnv: Record<string, string> = {},
  scenario: Scenario = {},
): { lines: string[]; out: string } {
  const dir = mkdtempSync(join(tmpdir(), 'eas-store-cd-'));
  scratch.push(dir);
  const log = join(dir, 'calls.log');
  // gate が読む app.json はチェックアウトの実物を使う(スクリプトは cwd の app.json
  // から expo.version を取るので、ここは実行ディレクトリに置く)。
  copyFileSync(new URL('./app.json', import.meta.url), join(dir, 'app.json'));
  const bin = makeBin(dir, scenario);
  if (scenario.buildList !== undefined) {
    writeFileSync(join(dir, 'buildlist.android.json'), scenario.buildList);
    writeFileSync(join(dir, 'buildlist.ios.json'), scenario.buildList);
    writeFileSync(join(dir, 'raw.android.json'), scenario.buildList);
    writeFileSync(join(dir, 'raw.ios.json'), scenario.buildList);
  }
  if (scenario.buildListAndroid !== undefined) {
    writeFileSync(join(dir, 'buildlist.android.json'), scenario.buildListAndroid);
  }
  if (scenario.buildListIos !== undefined) {
    writeFileSync(join(dir, 'buildlist.ios.json'), scenario.buildListIos);
  }
  if (scenario.rawBuildListIos !== undefined) {
    writeFileSync(join(dir, 'raw.ios.json'), scenario.rawBuildListIos);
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
      RAW_BUILD_LIST_ANDROID: join(dir, 'raw.android.json'),
      RAW_BUILD_LIST_IOS: join(dir, 'raw.ios.json'),
      // CI の外で走らせる(残っている GITHUB_SHA は store の gate が使わない)。
      GITHUB_SHA: '',
      ATOMATON_PUSH_BEFORE: '',
      ATOMATON_PUSH_AFTER: '',
      // 外の環境変数が混ざらないように空で固定する(各テストが extraEnv で上書きする)。
      EXPO_APPLE_TEAM_ID: '',
      ...(platform ? { EAS_STORE_PLATFORM: platform } : {}),
      ...extraEnv,
    },
  }).toString();
  // npx が 1 回も走らなかった場合(log が作られていない場合)は空配列。
  return { lines: existsSync(log) ? readFileSync(log, 'utf8').split('\n') : [], out };
}

/**
 * gate-range.sh(push の差分方式)の挙動。source するのは scripts/eas-cd.sh(preview
 * の APK。ストアに出ないので「提出済みか」で判定できず、push 差分と版比較のまま)と
 * scripts/recipes-cd.sh。run 48813336776 で stores-ios が実際に踏んだ取り違え——
 * 先のジョブがビルドしている間に main が進み、後続のジョブの HEAD が配るコミットで
 * なくなる——は、この 4 件が守っている回帰。
 */
function runPreviewCd(scenario: Scenario): { lines: string[]; out: string } {
  const dir = mkdtempSync(join(tmpdir(), 'eas-cd-'));
  scratch.push(dir);
  const log = join(dir, 'calls.log');
  copyFileSync(new URL('./app.json', import.meta.url), join(dir, 'app.json'));
  const bin = makeBin(dir, scenario);
  const out = execFileSync('bash', [previewScript], {
    cwd: dir,
    env: {
      ...process.env,
      PATH: `${bin}:${process.env.PATH ?? ''}`,
      RUNNER_TEMP: dir,
      // CI の外でも同じ条件で走らせる(GITHUB_SHA が残っていると、その run の
      // コミットを gate が比べてしまう)。
      GITHUB_SHA: scenario.githubSha ?? '',
      ATOMATON_PUSH_BEFORE: scenario.pushBefore ?? '',
      ATOMATON_PUSH_AFTER: scenario.pushAfter ?? '',
      FAKE_BEFORE: scenario.pushBefore ?? '',
      MISSING_COMMITS: scenario.missingCommits ? '1' : '',
    },
  }).toString();
  // ビルドに進まなかった場合(log が作られていない場合)は空配列。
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

  it('EXPO_TOKEN が無ければ notice を出して exit 0(eas-cli は 0 回)', () => {
    const { lines, out } = runStoreCd('ios', { EXPO_TOKEN: '' }, { buildList: '[]' });
    expect(lines.filter((line) => line.includes('eas-cli'))).toEqual([]);
    expect(out).toContain('::notice::');
    expect(out).toContain('EXPO_TOKEN');
  });

  // eas-cli は ASC キーに Apple チームが紐づいていないと「Apple Team ID:」を問い合わせ、
  // 非対話の CI ではそこに stdin が無いので止まる(resolveAppleTeamAsync →
  // getAppleTeamIdFromEnvironmentOrOptionsAsync)。EXPO_APPLE_TEAM_ID があれば問い合わせずに
  // その値を使う。スクリプトは値を受け取ってそのまま eas-cli に渡すだけ(export も
  // 上書きもしない。ジョブの env に config.yaml の secrets から載る)。
  it('EXPO_APPLE_TEAM_ID があれば、その値でビルドと提出することをログに出す', () => {
    const { lines, out } = runStoreCd('ios', { EXPO_APPLE_TEAM_ID: 'QKZXFCT72' }, { buildList: '[]' });
    expect(out).toContain('QKZXFCT72');
    expect(out).not.toContain('EXPO_APPLE_TEAM_ID が未設定です');
    // 値はスクリプトを通って eas-cli に届く(スクリプトが落としていない)。
    expect(lines).toContain('env EXPO_APPLE_TEAM_ID=QKZXFCT72');
    expect(easCommands(lines)).toEqual(['whoami', 'init', 'build:list ios', 'build ios', 'submit ios']);
  });

  // キーに Apple チームが紐づいていれば値は要らない。ここで止めると、正しく設定された
  // リポジトリの提出まで飛ばしてしまう(チームが付いているかはこの環境から分からない)。
  it('EXPO_APPLE_TEAM_ID が無くても iOS のビルドと提出は止めない(未設定の notice だけ出す)', () => {
    const { lines, out } = runStoreCd('ios', {}, { buildList: '[]' });
    expect(out).toContain('EXPO_APPLE_TEAM_ID が未設定です');
    expect(easCommands(lines)).toEqual(['whoami', 'init', 'build:list ios', 'build ios', 'submit ios']);
  });

  it('Android だけのジョブは EXPO_APPLE_TEAM_ID の notice を出さない', () => {
    const { out } = runStoreCd('android', {}, { buildList: '[]' });
    expect(out).not.toContain('EXPO_APPLE_TEAM_ID');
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
    // 成功したビルドだけを提出済みの根拠にする。errored / canceled の記録はビルドが
    // EAS のサーバーで走っている間にジョブが取り消されても残るもので、それを
    // 「提出済み」と読むと、その版は二度とビルドも提出もされない。
    expect(buildList).toContain('--status finished');
  });

  it('gate は --status finished で問い合わせる(errored のビルドがある版は未提出として進む)', () => {
    // スタブは本物の eas-cli と同じく状態で絞る: --status finished が付いていれば
    // finished の一覧(iOS は提出済みのビルド無しの [] を渡す)を、付いていなければ
    // errored の記録を含む生の一覧を返す。gate が --status finished を付け忘れると
    // errored の記録が「提出済み」と読まれてビルドが飛ぶので、このテストは落ちる。
    const { lines, out } = runStoreCd('ios', {}, {
      buildListIos: '[]',
      rawBuildListIos: '[{"id":"b1","status":"errored"},{"id":"b2","status":"canceled"}]',
    });
    expect(out).not.toContain('提出済みとしてスキップします');
    expect(out).toContain('まだストアに提出されていない');
    expect(easCommands(lines)).toEqual(['whoami', 'init', 'build:list ios', 'build ios', 'submit ios']);
    const buildList = lines.find((line) => line.includes('build:list'));
    expect(buildList).toContain('--status finished');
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
 * gate-range.sh の挙動。scripts/eas-cd.sh(preview の APK)をハーネスで走らせて
 * 確かめる。deploy のジョブは宣言順に 1 つずつ走り、チェックアウトは
 * `ref: refs/heads/main` をジョブが始まった時点で解決する。だから先のジョブがビルド
 * している間に main が進むと、後続のジョブの HEAD は配るコミットではなくなる
 * (run 48813336776 で stores-ios が実際に踏んだ)。gate はそこを見てはいけない。
 */
describe('gate-range.sh が比べる 2 点(scripts/eas-cd.sh 経由)', () => {
  const dispatchedRange = `${DISPATCHED_SHA}^ ${DISPATCHED_SHA}`;

  it('チェックアウトが進んでいても、この run が配るコミット(GITHUB_SHA)で判定する', () => {
    const { lines, out } = runPreviewCd({
      head: HEAD_SHA,
      githubSha: DISPATCHED_SHA,
      changedRange: dispatchedRange,
    });

    // スタブは HEAD^ HEAD では「変更なし」を返す。ビルドまで進んだこと自体が、
    // gate がチェックアウトではなく配るコミットを見た証拠になる。
    expect(
      lines.filter((line) => line.includes('build --platform')),
    ).toContain('npx --yes eas-cli@28.2.0 build --platform android --profile preview --non-interactive --wait');
    expect(lines).toContain(`git diff --name-only ${dispatchedRange} -- app.json`);
    expect(lines.join('\n')).not.toContain('HEAD^ HEAD');
    // 何を比べたのかはログに残す。
    expect(out).toContain('配るコミットは 7538f29');
    expect(out).toContain('60cd742');
  });

  it('HEAD がどこを指していても、比べる 2 点は変わらない', () => {
    const rangeFor = (head: string): string =>
      runPreviewCd({ head, githubSha: DISPATCHED_SHA, changedRange: dispatchedRange })
        .lines.filter((line) => line.startsWith('git diff '))
        .join('\n');

    expect(rangeFor(HEAD_SHA)).toBe(rangeFor('0123456789abcdef0123456789abcdef01234567'));
    expect(rangeFor(HEAD_SHA)).toContain('-- app.json');
  });

  it('dispatch された push が渡されていれば、そちらを使う(GITHUB_SHA より優先)', () => {
    const { lines } = runPreviewCd({
      head: HEAD_SHA,
      githubSha: HEAD_SHA,
      pushBefore: '1111111111111111111111111111111111111111',
      pushAfter: '2222222222222222222222222222222222222222',
      changedRange: '1111111111111111111111111111111111111111 2222222222222222222222222222222222222222',
    });

    expect(lines).toContain(
      'git diff --name-only 1111111111111111111111111111111111111111 2222222222222222222222222222222222222222 -- app.json',
    );
  });

  it('配るコミットがチェックアウトの履歴に無ければ、深くして探し、駄目なら理由を言って止まる', () => {
    let thrown: { stdout?: unknown; stderr?: unknown } | undefined;
    try {
      runPreviewCd({ githubSha: DISPATCHED_SHA, changedRange: dispatchedRange, missingCommits: true });
    } catch (error) {
      thrown = error as { stdout?: unknown; stderr?: unknown };
    }

    expect(String(thrown?.stdout ?? '')).toContain('::warning::');
    expect(String(thrown?.stderr ?? '')).toContain('比較の起点');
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
    // どちらも Expo 側の割り当てを eas-cli が読む。iOS だけは Apple のチーム ID も
    // 渡す——キーに Apple チームが紐づいていないと、非対話ではチーム ID の問い合わせで
    // 止まるため(Android の提出はこの値を使わない)。
    expect(byName['stores-ios'].secrets).toEqual(['EXPO_TOKEN', 'EXPO_APPLE_TEAM_ID']);
    expect(byName['stores-android'].secrets).toEqual(['EXPO_TOKEN']);
    for (const entry of entries.filter((entry) => entry.name.startsWith('stores-'))) {
      expect(entry.commands).toEqual([
        `EAS_STORE_PLATFORM=${entry.name.slice('stores-'.length)} bash scripts/eas-store-cd.sh`,
      ]);
    }
  });
});
