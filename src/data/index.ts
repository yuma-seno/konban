/**
 * データ層の入口。画面はここだけを見る。
 *
 * ## `app.db` からの移行方針
 *
 * いまの画面は `app.db`(SQLite)のプロフィールと献立を読んでいる。同期するのは
 * この層が持つ JSON 1ファイルで、2つの置き場所を同時に書かない。
 *
 * 1. 画面がこの層へ切り替わるとき、初回のサインインで `app.db` の `profiles` と
 *    `plans` を読み、プロフィールセクションと献立セクションへ写して `save` する。
 *    `profiles` の1件目が本人、残りが家族。
 * 2. 移行したかどうかの印は持たない。同期先のプロフィールセクションが空で、手元の
 *    `app.db` にプロフィールがあるときだけ写す。2台目以降の端末では同期先が空で
 *    ないので、この条件は成り立たない。
 * 3. 移行したあとは `app.db` の当該テーブルを書かない。行は消さずに残す(戻せる
 *    ように)。以後の正は JSON 側。
 * 4. `deleteAll` が消すのは Drive のファイルと端末のキャッシュだけ。`app.db` を読む
 *    画面が残っているあいだは、削除の画面が `app.db` 側の破棄も呼ぶ。切り替えが
 *    終わったら起動時に `app.db` を消す。
 */
export { openUserDataStore } from './device';
export { DRIVE_APPDATA_SCOPE } from './auth';
export { SECTION_KEYS } from './document';
export type { GoogleAuthProvider, GoogleTokens } from './auth';
export type {
  Activity,
  Goal,
  Id,
  Member,
  PantryItem,
  PantrySection,
  PlansSection,
  ProfileSection,
  SavedMeal,
  SavedPlan,
  Section,
  SectionKey,
  SectionValues,
  Sex,
  ShoppingSection,
  UserData,
} from './document';
export type {
  DeleteResult,
  LoadResult,
  SaveResult,
  SignInResult,
  UnsyncedReason,
  UserDataStore,
} from './store';
