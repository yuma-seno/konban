# エージェント運用

このリポジトリは [atomaton](https://github.com/yuma-seno/atomaton) で動いている。issue と pull request をエージェントが進め、人は判断と、エージェントに許されていない操作を受け持つ。

## どこに何があるか

設定はすべて `.github/atomaton/` にある。置き場所の一覧は [`.github/atomaton/README.md`](../.github/atomaton/README.md) が正。

| パス | 中身 |
| --- | --- |
| `.github/atomaton/config.yaml` | 設定の全部。検証(`checks`)、デプロイ(`deploy`)、マージの方針(`merge`)、巡回(`patrol`)など |
| `.github/atomaton/agent-definitions/<名前>.md` | エージェントの定義。`/<名前>` で呼ばれる |
| `.github/atomaton/skills/` | 必要なときに読み込む手順書 |
| `.github/atomaton/prompt-template.md` | 役割ごとのプロンプトを載せるシステムプロンプト |
| `.github/atomaton/rulesets/main.json` | main のブランチ保護 |

`.github/atomaton-runtime/` と `.github/workflows/` は生成物で、アップグレードで丸ごと置き換わる。直さない。CI やデプロイを変えたいときは `config.yaml` を直す。設定の変更は、マージ後の次の実行から効く。

## エージェント

定義は `.github/atomaton/agent-definitions/` にある 6 つ。

| 名前 | 役割 |
| --- | --- |
| `atomaton` | 最初に呼ぶ窓口。質問に答え、仕事を sub-issue に分け、`engineer` に渡し、子の成果をまとめる |
| `engineer` | 実装できる単位の仕事 1 つを実装し、検証して pull request を開く |
| `reviewer` | pull request 1 つを見て、マージを止める欠陥を探し、マージ方針を適用する |
| `architect` | 作り方を決め、決定を書く。作りはしない |
| `auditor` | 指示された範囲のセキュリティを監査し、証拠つきで報告する。変更しない |
| `designer` | ロゴ・アイコン・パレットなどの視覚物を SVG で作って公開する |

## 現在の設定(`config.yaml`)

- **検証(`checks`)**: `secrets`・`typecheck`・`lint`・`test`・`recipes`。
- **マージ(`merge`)**: `policy: auto`(エージェントがマージしてよい)。ただし `.github/**` の変更は人がマージする(`governed_paths`)。
- **デプロイ(`deploy.on_merge`)**: `recipes`(R2 へのレシピDB)、`store`(`docs/` の公開)、`android-preview`・`stores-android`・`stores-ios`(アプリのビルドと提出)。手動の入口は `on_demand` の `recipes-republish` と `store-republish`。詳細は [r2-setup.md](r2-setup.md)、[eas-build.md](eas-build.md)、[store-submission.md](store-submission.md)。
- **巡回(`patrol`)**: `mode: on`。
- **更新(`update`)**: atomaton の新しいリリースが出たら、エージェントが更新の pull request を開く(`on_new_release: pr-agent`)。

## 人がやること

- エージェントが `.github/**` を変えた pull request のマージ。
- GitHub Secrets の登録([store-submission.md](store-submission.md#シークレット))。
- ストア側のアプリ作成と資格情報の作成([store-submission.md](store-submission.md))。
- エージェントが判断を求めて人を呼んだときの返答。
