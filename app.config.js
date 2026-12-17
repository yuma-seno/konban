// @ts-check
/**
 * Expo の設定。
 *
 * 静的な部分は `app.json` が持ち、このファイルが環境変数を重ねる。Expo は
 * `app.config.js` があると `app.json` を base に読み、このファイルの戻り値で
 * 上書きする(`app.json` と両方置くのが公式の推奨形。CD スクリプトとテストが
 * `app.json` の `expo.version` を直接読むので、`app.json` を消さない)。
 *
 * クライアント ID は公開値(秘密鍵ではない)だが、環境ごとに違う値をリポジトリに
 * 固定しないため、`app.json` の `extra` は空文字でコミットしてあり、build 時に
 * 環境変数(`GOOGLE_WEB_CLIENT_ID` / `GOOGLE_IOS_CLIENT_ID`)があればそれで
 * 上書きする。手元なら `.env`(Expo が読む)、EAS なら `eas secret:create` で
 * 置いたシークレット(build 中の環境変数として渡る)。
 *
 * 無いときは空文字のまま残り、`src/data/device.ts` の `googleSignInProvider` が
 * 「この端末では使えない」の stub に落とす。設定手順は docs/google-signin.md。
 *
 * @param {import('expo/config').ConfigContext} context
 * @returns {import('expo/config').ExpoConfig}
 */
export default ({ config }) => {
  const webClientId = process.env.GOOGLE_WEB_CLIENT_ID ?? config.extra?.googleWebClientId ?? '';
  const iosClientId = process.env.GOOGLE_IOS_CLIENT_ID ?? config.extra?.googleIosClientId ?? '';
  // ConfigContext の config は name / slug が省略可の型だが、app.json が持つので実際は揃っている。
  const base = /** @type {import('expo/config').ExpoConfig} */ (config);
  return {
    ...base,
    plugins: /** @type {NonNullable<import('expo/config').ExpoConfig['plugins']>} */ ([
      ...(config.plugins ?? []),
      ...googleSignInPlugins(iosClientId),
    ]),
    extra: {
      ...config.extra,
      googleWebClientId: webClientId,
      googleIosClientId: iosClientId,
    },
  };
};

/**
 * `@react-native-google-signin/google-signin` の config plugin。iOS のクライアント ID
 * (`<数字>-<文字>.apps.googleusercontent.com`)の反転が URL スキーム
 * (`com.googleusercontent.apps.<数字>-<文字>`)になる。plugin は `iosUrlScheme` が無いと
 * prebuild で例外を投げるので、ID が無い・形が違うときは plugin ごと加えない
 * (Android はネイティブモジュールの autolink で足り、iOS は stub に落ちる)。
 *
 * @param {string} iosClientId
 * @returns {Array<[string, { iosUrlScheme: string }]>}
 */
export function googleSignInPlugins(iosClientId) {
  const suffix = '.apps.googleusercontent.com';
  if (!iosClientId.endsWith(suffix)) return [];
  const iosUrlScheme = `com.googleusercontent.apps.${iosClientId.slice(0, -suffix.length)}`;
  return [['@react-native-google-signin/google-signin', { iosUrlScheme }]];
}
