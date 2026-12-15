/**
 * 入口ガード(#204)。
 *
 * 白い画面の正体は、JS バンドルの評価中に投げて React が1度も描かない状態。
 * そのときは expo-router がスプラッシュを隠すコードも、`_layout.tsx` の画面境界も
 * 走らない — あれは「画面コンポーネントが投げたとき」の受け皿で、その手前には届かない。
 *
 * ここはアプリのどのモジュールより先に読まれ、2つの段階の失敗を理由の画面にする。
 *
 * 1. React の根の直下に境界を置く(`AppRegistry.setWrapperComponentProvider`)。
 *    画面のファイルの評価中に投げても、最初の描画のこの境界が受け止める。
 * 2. React に届かない失敗(`loadAppEntry` が入口を読む前に投げたもの、さらに
 *    どこからも受け止められなかった致命的な例外)は、`main` を理由の画面に差し替える。
 *    ネイティブはバンドルの評価が終わってから `runApplication('main')` を呼ぶので、
 *    そこで出る。
 */
import { reloadAppAsync, requireOptionalNativeModule } from 'expo';
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AppRegistry } from 'react-native';

import { FailureScreen } from '../ui/FailureScreen';

/** 画面の境界(`_layout.tsx`)が画面の名前で出すのに対し、こちらは起動。 */
const TITLE = 'アプリを起動できませんでした';

type GlobalHandler = (error: unknown, isFatal?: boolean) => void;

/** RN が `global.ErrorUtils` に置くもの(テストには無いので、無ければ諦める)。 */
interface ErrorUtilsLike {
  getGlobalHandler(): GlobalHandler;
  setGlobalHandler(handler: GlobalHandler): void;
}

/**
 * スプラッシュ。このアプリは expo-splash-screen を入れていないので普通は null。
 * 入っている構成でも、理由の画面がスプラッシュに隠れないよう、失敗したら隠す。
 */
const SplashModule = requireOptionalNativeModule<{ hide?: () => void }>('ExpoSplashScreen');

/**
 * ガードを置く。`index.js` がアプリのモジュールより先に呼ぶ。
 *
 * `setWrapperComponentProvider` はこのアプリのどこも設定しない(1つしか置けない)。
 */
export function installStartupGuard(): void {
  // 他に描かれる surface は開発時の LogBox だけ。どれにも同じ境界を置いて構わない。
  AppRegistry.setWrapperComponentProvider(() => StartupGate);

  const errorUtils = (globalThis as { ErrorUtils?: ErrorUtilsLike }).ErrorUtils;
  if (!errorUtils) {
    return;
  }
  const previous = errorUtils.getGlobalHandler();
  errorUtils.setGlobalHandler((error, isFatal) => {
    // 開発では LogBox に任せる(自前の画面は、そのあとに置く)。
    previous(error, isFatal);
    // 致命的でない例外で、動いている画面を置き換えない。
    if (isFatal) {
      showFailure(error);
    }
  });
}

/**
 * アプリの入口を読む。`index.js` が `installStartupGuard()` のあとに呼ぶ。
 *
 * 入口の評価中に投げたら、ここで受け止めて理由の画面を `main` に立てる。ネイティブは
 * バンドルの評価が終わってから `runApplication('main')` を呼ぶので、それが出る。
 * `installStartupGuard` のグローバルハンドラは同じ画面を、require の連鎖の外で投げた
 * 致命的な例外のために出す(Metro も `guardedLoadModule` で投げたものを
 * `ErrorUtils.reportFatalError` に渡す)。
 */
// `import` は巻き上げられてガードより先に走るので、入口は呼ばれたときに読む。
// Metro は静的な `require` をそのまま依存として辿る。
// eslint-disable-next-line @typescript-eslint/no-require-imports
export function loadAppEntry(load: () => void = () => require('expo-router/entry')): void {
  try {
    load();
  } catch (error) {
    // 原因はコンソールにも残す(開発では LogBox がこれを出す)。
    console.error('アプリの入口を読み込めませんでした', error);
    showFailure(error);
  }
}

/**
 * React の根の直下に置く境界。子(アプリ)の描画が投げたら、理由の画面に差し替える。
 *
 * 経路のファイルの評価は React の最初の描画の中で起きる(ExpoRoot が描画中に
 * `require.context` を引く)。根に境界が無いと、白い画面のまま何も残らない。
 */
class StartupGate extends Component<{ children?: ReactNode }, { error: unknown }> {
  state: { error: unknown } = { error: null };

  static getDerivedStateFromError(error: unknown) {
    return { error };
  }

  componentDidCatch(error: unknown, info: ErrorInfo) {
    // 画面に出ない部分(スタック)はログに残す。
    console.error('アプリの表示に失敗しました', error, info.componentStack);
    hideSplash();
  }

  render() {
    if (this.state.error === null) {
      return this.props.children;
    }
    return <FailureScreen error={this.state.error} retry={reload} title={TITLE} />;
  }
}

/** `main` を理由の画面に差し替える。ネイティブは評価のあと `main` を描く。 */
function showFailure(error: unknown): void {
  hideSplash();
  const StartupFailure = () => <FailureScreen error={error} retry={reload} title={TITLE} />;
  AppRegistry.registerComponent('main', () => StartupFailure);
}

/**
 * 再試行はアプリの読み直し。ここまで壊れていると、描き直しでは何も変わらない
 * (壊れたモジュールは Metro が覚えていて、同じ例外を投げ直すだけ)。
 */
const reload = () => reloadAppAsync('起動できませんでした');

function hideSplash(): void {
  SplashModule?.hide?.();
}
