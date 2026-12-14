# #148 データ層接続に先立つ決定(文書スキーマ・id・差し込み口・移行)

#148(app.db をやめて `openUserDataStore` のデータ層に画面を接続する)の実装前に確定する事項。#149 で architect の決定を受け、#151(base `atomaton/issue-148`)のツリー上の `src/data/*`・`src/db/app/*` を実読して検証した結果を反映している。**この文書は決定のみを残す。実装は #148 が行う。**

## 検証済みの前提(#149 の「要確認」3点)

1. **版の不一致時は静かに空扱いし、上書きしない。** `parseUserData` は `version !== DOCUMENT_VERSION` で `null` を返し(`src/data/document.ts:174`)、store はそれを `corrupt` として返し Drive を書き換えない(`src/data/store.ts:106-109`)。版を上げる実装側の追加の防御は不要。
2. **トークンが無ければ Drive を呼ばない分岐は既にある。** `sync` は `accessToken() === null` を先に見て `signed-out` で返り(`src/data/store.ts:87-89`)、`deleteAll` も同様(`src/data/store.ts:180`)。テストも既にある(`src/data/store.test.ts:64`)。
3. **「移行済み」の印の置き場は無い。** `LocalCache` は文書 1 つだけを扱い、鍵値の置き場を持たない(`src/data/localCache.ts:25-34`)。印は**文書とは別の端末ローカルファイル**に置く。`src/data/device.ts:27-40` の `TextFile` の実装パターンを 2 つ目のファイル(例: `konban-meta.json`)にそのまま使う。印を文書の中のフラグにしない理由: 文書は Drive と同期する対象であり、端末ローカルの事実(移行済みか)を同期すると、他端末の印が自分の移行を止めてしまう。**印は補助であって移行の主条件ではない**(次節)。

## 1. 文書の形は画面側の保存形に寄せ、`DOCUMENT_VERSION` を 2 に上げる

理由: 文書はまだ誰にも書かれていない(版 1 の文書が Drive にある端末は無い)。一方、画面・ソルバー・テストは画面側の形に依存している。`parseUserData` が版違いを `corrupt` として捨てるのは検証済みなので、上げた版で旧文書が静かに無視され、上書きもされない。

変える点(文書側を画面側に合わせる):

- `Member`(`src/data/document.ts:28-41`): `avoidTags` / `maxPrepMin` は既にある。**足すのは `createdAt` と `active`**。`active` がないと「いま献立を組んでいる相手」の選択が `profiles[0]` に落ちる — 画面は `profiles.active` で選択中を決めている(`src/db/app/profiles.ts:44`・`:121`、`src/db/app/profiles.ts:126-127` の切り替え)。プロフィールごとの目標は画面側が持つ形(`src/db/app/profiles.ts:37-53`)に寄せ、`ProfileSection` が持つ単一の `goal` / `targets`(`src/data/document.ts:44-50`)は本人ぶんに限らず家族ぶんもメンバー側へ移す。
- **`Goal` の値は画面側の `'lose' | 'maintain' | 'build'` に直す。** 文書の `'lose' | 'keep' | 'build'`(`src/data/document.ts:22`)と画面・保存(`src/profile/estimate.ts:34`、`src/db/app/schema.ts:55`)が食い違っている。「画面側に寄せる」なら `keep` は `maintain` になり、固定値を置く `src/data/testing.ts:125` も直す対象。
- `PantryItem`(`src/data/document.ts:79-86`): `amountG` / `expiresOn` を、画面が持つ `quantity` / `purchased` / `unit` / `expiresAt`(`src/db/app/schema.ts:122-128`、`src/db/app/pantry.ts:16`)に置き換える。
- `SavedPlan`(`src/data/document.ts:56-63`): `profileId`(`Member.id` を指す)を足す。1 食は画面側の `recipeId` / `fixed` / `label` を持つ形(`src/db/app/schema.ts:98`・`:105`・`:107`)とし、日ごとの `target` と `warnings` は保存しない — 解き直しで決まる値であり、現行の `src/db/app/plans.ts:4-8` と同じ方針。

`slots` の組み立て・分解は `savePlan` / `loadPlan` の変換を文書側へ移すだけで済むようにし、`StoredPlan` を作る変換は 1 か所に集める。

## 2. id は文字列(UUID)に統一する

理由: 数値 autoincrement を端末をまたいで使うと、実害は「セクション単位マージで負けた側が消える」だけでは済まない。2 台で最初のプロフィールを作るとどちらも id 1 になり、マージが members と plans を別セクションとして新しい側を丸ごと採る(`src/data/merge.ts`)ため、**片方の端末の献立が、もう片方の端末のプロフィールを指す**。行が消えるより気づきにくい。この説明は `document.ts` の id の定義に書き残す。

- **id の生成は `newId` として注入する。** この層は `now`・`TextFile`・`fetch` を注入する作り(`src/data/store.ts:53-59`、`src/data/device.ts:27-40`・`:60`)なので、それに合わせる。端末側(`device.ts`)は `expo-modules-core` の `uuid` を渡す(依存追加なし)、テストは決定的な偽物を注入する。`expo-modules-core` の `uuid` は `globalThis.expo.uuidv4` が無いと例外を投げ、vitest では常に無いため、直呼びすると文書層のテストが落ちる(`node_modules/expo-modules-core/build/uuid/index.js:3-9`)。
- 1 食ごとの id は持たない。`(date, mealType)` が献立内で一意で、これは `meal_slots_position` と同じ制約(`src/db/app/schema.ts:109`)。
- 献立の同一性は `(profileId, startDate, days)`(`plans_period`、`src/db/app/schema.ts:77`)のまま。画面が開いている献立を見失わない `savePlan` の性質は、献立の id を変えずに 1 食ずつを作り直すことで保つ(その実装は `src/db/app/plans.ts:78-89`)。

## 3. `GoogleAuthProvider` の差し込み口は 1 か所、トークンが無いあいだは Drive に出ない

- 差し込み口は `openUserDataStore({ provider })`(`src/data/device.ts:60`)に渡す `GoogleAuthProvider` が唯一。画面は `store.signIn()` / `store.signOut()` しか呼ばない。本物の実装は development build の人作業で、差し替えはこの 1 か所に渡す関数を替えるだけ。#148 の受け入れ基準「差し替え口が 1 つであることがコードで読める」は `device.ts` の構造が既に満たす。
- **差し替え前の暫定実装(サインインが常に「この端末では使えない」を返すもの)は、この PR にはまだ無いので #148 で作る。** 現在 `src/data/` にある偽物はテスト用だけ(`src/data/store.test.ts:41`、`src/data/auth.test.ts:19`)。暫定実装は `restore()` で常にセッション無し、`signIn()` は「使えない」を返し、welcome 画面はそれを表示してローカルだけで先に進める。
- セッション無しのとき `save` / `load` は端末のキャッシュだけを読み書きし Drive を呼ばない — 既存の実装とテストで確認済み(前提 2)。
- 実アカウントでの Drive 読み書きは CI で検証できないため、development build での手順を #148 の PR に書く。

## 4. 移行と削除

**移行**は次の条件が全部成り立つときだけ、1 回だけ行う:

1. **同期先のプロフィールセクションが空である。** 最初の `sync` の結果で判定する: Drive に文書が無い、または文書はあるがプロフィールセクションが空のとき。これが無いと 2 台目が移行を走らせ、移行したセクションの更新時刻が now になるため `sync` がセクションごとに新しい側を丸ごと採り(`src/data/store.ts:111`、`src/data/merge.ts:33-35`)、**移行したプロフィールが Drive 側の値を上書きして同じ人が 2 人になる** — 「再移行はしない」(下)が避けようとしている事態そのもの。`src/data/index.ts:12-14` は同じ問題に対し「同期先のプロフィールセクションが空で、手元の `app.db` にプロフィールがあるときだけ写す」と決めている。この文書はそこに端末ローカルの印を補助として足す形で、主条件は同じ「同期先が空」である点が既存の決定との違い。
   - **サインインしていない端末ではこの条件は判定できない**(`sync` は `accessToken()` が null なら Drive を読まず `signed-out` を返す、`src/data/store.ts:85-89`)。判定を待つと、暫定サインイン実装(§3)のままの全端末で移行が永久に起きず、`app.db` にデータを持つ既存利用者の画面が #148 の切り替え後に空になる。そこで **サインインしていない端末は条件 1 を飛ばしてローカル文書への移行だけを行い**(印と `app.db` の行の有無だけを見る)、Drive への反映は初回サインインの採用規則(下)に委ねる。
2. 端末のローカル文書が空である。
3. `app.db` の `profiles` に行がある。
4. 端末に「移行済み」の印が無い(前提 3 の別ファイルに置く)。

- 数値 id はその場で UUID に振り直し(§2 の `newId`)、`plans.profile_id` も同じ対応表で写す。
- 順序は「ローカル文書に保存 → 印を立てる」で、Drive へのアップロードの成否には依存させない(サインイン前から使える形を保つため)。印が立っていれば、同期先が空に見えても再移行しない。
- 初回サインイン時に Drive 側に文書があれば、既存のセクション単位マージに任せ、`app.db` からの再移行はしない(2 台とも移行すると同じ人が 2 人になるため)。
  - **サインインしていない端末で移行したデータの初回サインインの扱い。** 移行済みローカルのセクションは更新時刻が now なので、そのままマージすると Drive 側の値を丸ごと置き換え、別端末のプロフィール・献立を消す(`src/data/store.ts:111`、`src/data/merge.ts:33-35`)。そこで **印が立っている端末の初回サインインでは、Drive のプロフィールセクションと献立セクションが空でなければ Drive 側を採り、移行済みローカルのその 2 セクションを捨てる。空なら移行済みローカルをそのまま上げる。** 理由: Drive にデータがあるということは別端末がすでに同じ人を同期しており、そちらのほうが新しい(端末ローカルの移行データは `app.db` の時点までしかない)。新しいほうを採るのは merge と同じ向き。買い物・パントリーのセクションは参照をまたがないので採用規則の対象にせず、既存のセクション単位マージに任せる(サインイン前にローカルで加えた買い物・パントリーの変更は残る。プロフィール・献立のサインイン前の変更は Drive 側があるときに限って失われる — これを、移行をサインインまで遅らせて画面を空にすることとの引き換えとして明示的に取る)。

**削除**(設定の「データを削除」)は次の順:

1. `store.deleteAll()`。失敗したら `app.db` には触れずエラーを画面に出す(Drive の消去に失敗したのにローカルだけ消えると、次回の同期で復活する)。
2. 成功したら `app.db` の `meal_slots` → `plans` → `profiles` を 1 つのトランザクションで消す。
3. **「移行済み」の印のファイルを消す。** `app.db` の行も消えているので、印を残す意味が無く、消して初回状態に戻すのが単純。

`app.db` のテーブルは今回は落とさない(行を消すだけ)。テーブルを落とすマイグレーションは移行が全端末に行き渡ったあとの別の仕事にする — ロールバックの余地を残すため。

## 実装の着手順(#148 を分ける目安)

1. 文書スキーマ(1・2)と `DOCUMENT_VERSION` の更新、`store` / `merge` のテスト更新。
2. `app.db` を使う `src/db/app/*` の呼び出しをデータ層に差し替える。`src/plan/{ensure,declare,flow}.test.ts` も同時に更新。
3. 差し込み口と暫定サインイン実装(3)、welcome 画面の `store.signIn()`。
4. 移行と削除(4)。
