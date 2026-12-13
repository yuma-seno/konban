/**
 * 設定の「データを削除」の順(決定文書 §4)。
 *
 * 1. データ層の `deleteAll` で、同期先のファイルと端末のキャッシュを消す。
 * 2. 消せたら `app.db` の行を消す。
 * 3. 最後に移行済みの印を消して、初回の状態に戻す。
 *
 * 逆にしてはいけない。`app.db` を先に消して Drive の消去に失敗すると、端末の表示は
 * 空になったのに次の同期で古い文書が戻ってくる。印は最後 — 行を消す前に印を消すと、
 * 消し残った行が「移行していない端末のデータ」として次の起動で文書へ写り、消したはずの
 * ものが戻ってくる。
 */
import type { AppData } from './app';
import type { DeleteResult } from './store';

export async function deleteEverything(
  data: AppData,
  steps: {
    /** `app.db` に残る行を消す。呼ぶのは `deleteAll` が成功したあとだけ。 */
    clearAppDbRows: () => Promise<void>;
    /** 移行済みの印を消す。最後に呼ぶ。 */
    clearMigrationMark: () => Promise<void>;
  },
): Promise<DeleteResult> {
  const result = await data.deleteAll();
  if (result.status !== 'deleted') return result;
  await steps.clearAppDbRows();
  await steps.clearMigrationMark();
  return result;
}
