# Google サインインの設定

development build / ストア用ビルドで「Googleでつづける」を使えるようにする手順。Google Drive の `appDataFolder` にデータを預けるためのサインインで、使わなくてもアプリは端末内だけで動く(「アカウントを作らずに始める」)。データの扱いは [data-layer.md](data-layer.md)。

**誰がやるか:** Google Cloud のプロジェクトを持つ管理者。**いつ:** Google サインインを実機で試す前に 1 回。

## 秘密値はリポジトリに入れない

クライアント ID は公開値(秘密鍵ではない)。ただし環境ごとに違う値をリポジトリに固定しないため、`app.json` の `extra`(`googleWebClientId`、`googleIosClientId`)は空文字でコミットしてある。`app.config.js` が build 時に環境変数 `GOOGLE_WEB_CLIENT_ID` と `GOOGLE_IOS_CLIENT_ID` を `extra` へ写す。アプリは `src/data/device.ts` の `googleSignInProvider` がそれを読む。

- 環境変数が無い(`googleWebClientId` が空)と、`googleSignInProvider` は「この端末では使えない」の stub に落ち、「Googleでつづける」で「この端末ではまだ Google サインインを使えません」と出る。
- iOS の ID(`googleIosClientId`)は設定されているときだけ `configure` に渡る。
- トークンは SecureStore、キャッシュは文書領域に置く。
- `EXPO_PUBLIC_` は付けない。それは JS バンドルへの埋め込み用で、この値はネイティブの設定に渡すため経路が違う。

## 手順

1. [Google Cloud Console](https://console.cloud.google.com/apis/credentials) で OAuth 同意画面を作る(External、アプリ名・サポートメール)。
2. OAuth クライアント ID を作る。
   - **Web アプリケーション**: Android のサインインで使うサーバーのクライアント ID。リダイレクト URI は不要。値を `GOOGLE_WEB_CLIENT_ID` に渡す。
   - **iOS**(Bundle ID `com.yumaseno.konban`): 値を `GOOGLE_IOS_CLIENT_ID` に渡す。同時に発行される iOS の URL スキーム(`com.googleusercontent.apps.<id>` で始まる反転値)は、`app.json` の `plugins` に `["@react-native-google-signin/google-signin", { "iosUrlScheme": "<反転値>" }]` を足して config plugin に Info.plist へ入れさせる。`app.config.js` が `GOOGLE_IOS_CLIENT_ID` から反転値を組み立て、plugin を自動で加える(ID が無いときは plugin ごと外れる)ので、`app.json` に書く必要はない。
   - **Android**(Application type: Android、パッケージ名 `com.yumaseno.konban`、SHA-1 は `eas credentials` で出る証明書のフィンガープリント): このクライアント ID はコードに渡さない。
     - **ストア版は Play Console の「アプリ署名鍵」の SHA-1 も別のクライアントとして登録する。** Google Play が配布時に別の鍵で署名し直すので、アップロード鍵の SHA-1 だけではストア経由のインストールで `DEVELOPER_ERROR` になる。Play Console → アプリの完全性 → アプリ署名 で確認できる。
     - サインインに失敗すると画面にエラーコードが出る。`DEVELOPER_ERROR` は SHA-1 の未登録(または登録先の取り違え)を疑う。
3. 値を build に渡す。
   - 手元: プロジェクト直下の `.env`(Expo が build 時に読む。**コミットしない**)、または `GOOGLE_WEB_CLIENT_ID=... npx expo run:ios` のように渡す。
   - EAS のビルド: EAS の environment variable / secret に同名で置く。`eas.json` に値を書く必要はない。CI の `--local` ビルドはランナーの環境変数から読む。`config.yaml` の `android-preview`・`stores-android`・`stores-ios` の `secrets` に両方入れてあるので、リポジトリの secret に同名で登録する。
4. Drive の権限は `drive.appdata` の 1 つだけ。`src/data/auth.ts` の `DRIVE_APPDATA_SCOPE` を `googleSignInProvider` が要求する。同意画面に出るのはこの 1 つなので、広げない。

## 実機での確認

1. `npx expo run:ios` / `npx expo run:android` で development build を作る(ネイティブモジュールを使うので Expo Go では動かない)。
2. ようこそ画面の「Googleでつづける」で Google の同意画面が出て、承認すると初回設定に進む。
3. 設定 → アカウントでサインイン状態が見える。サインアウトして、もう一度サインインできる。
4. アプリを消して入れ直すとサインイン状態が消えている。「アカウントを作らずに始める」でもサインインなしで動く。
