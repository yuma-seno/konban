# Issue #149 run notes — 文書スキーマ等の決定 (#148 を Engineer Ready に)

## 状況 (run 1, 2026-12-13)
- architect の決定は本 issue のスレッド上にある(4点 + 実装着手順 4段)。これを #148 に返すのが完了条件。
- 作業ツリーが古い: HEAD=06469a4 (PR #147 マージ前) だが origin/main=9b13f6e は #147 済み。
  `.git/shallow` のため sync_branch が diverged と誤判定し、checkout/reset/merge は shell guard で全部拒否。
  → reload_environment で環境を作り直した。この run の次のターンで確認すること。
- リロード後やること:
  1. `ls src/data` で document.ts / store.ts / index.ts / localCache.ts が読めることを確認。
  2. architect の「要確認」3点を検証:
     a. DOCUMENT_VERSION 不一致時に文書を静かに空扱いして上書きしないか (store.ts / document.ts)。
     b. store の load/save がトークン無しで Drive を呼ばない分岐を持つか (store.ts)。drive.test.ts に相当テストがあるか。
     c. キャッシュ置き場 (localCache.ts) に「移行済み」印を置けるか。
  3. 確認結果を反映した決定ドキュメントを書く (docs/ か src/data/document.ts doc コメント…実装しない方針なので docs/ 配下のメモ + この issue のブランチにコミット)。ブランチは親 #148 のブランチ(無ければ main)から。
  4. commit_and_push → create_pr (reviewer は engineer)。PR と issue コメントで決定を #148 に届け、#148 を Engineer Ready に。
  5. 変更は決定文書のみ。実装 (コード) は書かない。

## architect 決定の骨子 (詳細は本 issue の architect コメント参照)
1. 文書の形は画面側 (src/db/app) に寄せる。Member に avoidTags/maxPrepMin/createdAt、PantryItem は quantity/unit/purchased/expiresAt、SavedPlan に profileId/startDate/days/createdAt/slots。target と warnings は保存しない。DOCUMENT_VERSION を 1 つ上げる。
2. id は文字列 UUID (expo-modules-core の uuid)。1食ごとの id は持たず (date, mealType) 一意。献立の同一性は (profileId, startDate, days)。
3. GoogleAuthProvider の差し込み口は openUserDataStore に渡すプロバイダ 1 か所 (src/data/index.ts の createGoogleAuthProvider 的関数)。トークン無しでは Drive を呼ばない。
4. 移行は「ローカル文書が空 + app.db に profiles 行あり + 移行済み印なし」の 3 条件。数値 id は UUID に振り直し。削除は deleteAll 成功後に app.db 行をトランザクションで消す。app.db のテーブルは今回は落とさない。
