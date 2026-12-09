/**
 * アプリの設定値。
 *
 * ビルド時の環境変数ではなく、コードに置いて型で読む。設定は起動時にしか読まれず、
 * 値が無いときに黙って別の経路に落ちるより、空であることが型で見えているほうがよい。
 */
export type AppConfig = {
  /**
   * 配信されているレシピDBの `manifest.json` の URL。
   *
   * 配信先が決まるまでは空文字列。空のときは起動時の差分更新を呼ばず、同梱の DB の
   * まま静かに動く(`recipesUpdateUrl` を参照)。
   *
   * 配信(CD)はバケットの公開ドメインを API から決め(scripts/recipes-release.mjs の
   * `base-url`)、この値と食い違えば配信を止める。空のままなら、入れるべき URL を
   * ログの notice に出す。
   */
  recipesManifestUrl: string;
};

export const appConfig: AppConfig = {
  recipesManifestUrl: 'https://pub-4b9df7260a3c4ee0a8e0d8c6040590a6.r2.dev/manifest.json',
};

/**
 * 起動時の差分更新に使う `manifest.json` の URL。未設定なら null。
 *
 * 「呼ぶかどうか」の判断をここ 1 か所に置く。DB を開く側(`openDatabases()`)には
 * 条件を書かず、配信先が決まったら `appConfig` に URL を入れるだけで更新が始まる。
 */
export function recipesUpdateUrl(config: AppConfig): string | null {
  const url = config.recipesManifestUrl.trim();
  return url === '' ? null : url;
}
