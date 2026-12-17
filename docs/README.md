# ドキュメント

トップの [README](../README.md) に導入と基本の使い方があります。ここは詳細ページへの入口です。

## 目的別の行き先

| 目的 | 読むページ |
| --- | --- |
| 開発に参加する | [development.md](development.md)(環境・`src/` 構成)→ [commands.md](commands.md)(コマンド・テスト)→ [recipes.md](recipes.md)(レシピデータ) |
| 仕様・設計を知りたい | [data-layer.md](data-layer.md)(DB と Drive JSON の関係)、[decisions/148-data-layer.md](decisions/148-data-layer.md)(決定記録)、[Issue #1](https://github.com/yuma-seno/konban/issues/1)(要求仕様) |
| ストア提出を担う | [store-submission.md](store-submission.md)、[eas-build.md](eas-build.md)、[google-signin.md](google-signin.md)、[r2-setup.md](r2-setup.md) |
| エージェント運用を知りたい | [agents.md](agents.md) |

公開ページ(`index.html`(ホーム)・`support/`・`privacy/`・`terms/`)は [../site/](../site/) にあり、Cloudflare Workers が配ります(`/store/…` の旧 URL は `_redirects` で新 URL へ転送)。

## 旧 README・旧文書 → 新ページ

| 旧 | 新 |
| --- | --- |
| README「いまの状態」 | [README](../README.md)「いまの実装状況」「技術スタック」 |
| README「開発の始め方」 | [README](../README.md)「最短の起動」、詳細は [development.md](development.md) |
| README「主要コマンド」 | [README](../README.md)「基本の使い方」、全体は [commands.md](commands.md) |
| README「実機ビルド(EAS Build)」 | [eas-build.md](eas-build.md) |
| README「ストア提出」 | [store-submission.md](store-submission.md) |
| README「人がやること」 | [store-submission.md](store-submission.md) |
| README「シークレット」 | [store-submission.md](store-submission.md) |
| README「レシピデータ」 | [recipes.md](recipes.md) |
| README「構成」 | [README](../README.md)「構成」、詳細は [development.md](development.md) |
| README「ローカルDBを2つに分ける理由」 | [data-layer.md](data-layer.md) |
| README「Google サインインの設定」 | [google-signin.md](google-signin.md) |
| README「エージェント運用」 | [agents.md](agents.md) |
| `docs/148-data-layer-decisions.md` | [decisions/148-data-layer.md](decisions/148-data-layer.md) |
| `designs/cloudflare-r2-setup.md` | [r2-setup.md](r2-setup.md) |
