/**
 * データ層の入口。画面はここだけを見る。
 *
 * 画面が読み書きするのは `openAppData()` が返す1つだけで、プロフィール・献立・買い物・
 * パントリーの関数(`profiles.ts` / `plans.ts` / `pantry.ts`)はすべてそこを通る。
 * `app.db` は画面から書かれない。
 *
 * ## `app.db` からの移行方針
 *
 * 同期するのはこの層が持つ JSON 1ファイルで、2つの置き場所を同時に書かない。
 *
 * 1. `app.db` に残っている `profiles`・`plans`・`pantry_items` は、決定文書 §4 の
 *    条件が揃ったときだけ、1回だけ文書へ写す(`store.ts` の `migrateLegacyOnce`)。
 * 2. 主条件は「同期先のプロフィールセクションが空」。2台目以降の端末では空でないので
 *    移行しない。サインインしていない端末は同期先を見られないため、この条件だけを
 *    飛ばしてローカルへ写し、初回サインインの採用規則に任せる。
 * 3. 移行したあとは `app.db` の当該テーブルを書かない。行は消さずに残す(戻せる
 *    ように)。以後の正は JSON 側。
 * 4. `deleteAll` が消すのは Drive のファイルと端末のキャッシュだけ。`app.db` に残る
 *    行は `deleteEverything`(`reset.ts`)が `deleteAll` の成功後に消し、移行済みの印は
 *    そのあとで消す。
 */
export { createAppData } from './app';
export type { AppData } from './app';
export { clearMigrationMark, openAppData, openUserDataStore } from './device';
export { describeSignInError, DRIVE_APPDATA_SCOPE } from './auth';
export { SECTION_KEYS } from './document';
export {
  addPantryItem,
  listPantry,
  removePantryItem,
  seedBasicCondiments,
  setPantryQuantity,
} from './pantry';
export type { PantryItemInput } from './pantry';
export {
  listPlans,
  loadLatestPlan,
  loadPlan,
  savePlan,
} from './plans';
export type { PlanSummary, SavePlanInput, StoredMealSlot, StoredPlan } from './plans';
export {
  listProfiles,
  loadActiveProfile,
  loadProfile,
  saveProfile,
  setActiveProfile,
  toNutritionProfile,
  updateProfile,
} from './profiles';
export type { ProfileInput, StoredProfile } from './profiles';
export { deleteEverything } from './reset';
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
