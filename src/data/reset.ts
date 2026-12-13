/**
 * 設定の「データを削除」の順(決定文書 §4)。
 *
 * 1. データ層の `deleteAll` で、同期先のファイルと端末のキャッシュを消す。
 * 2. 消せたら `app.db` の行を消す。
 *
 * 逆にしてはいけない。`app.db` を先に消して Drive の消去に失敗すると、端末の表示は
 * 空になったのに次の同期で古い文書が戻ってくる。消せたことを確かめてから次へ進む。
 *
 * 移行済みの印(#148 第4段)の消去は、印の置き場ができたときにこの順の末尾へ足す。
 * いまは印そのものが無い。
 */
import type { AppData } from './app';
import type { DeleteResult } from './store';

export async function deleteEverything(
  data: AppData,
  /** `app.db` に残る行を消す。呼ぶのは `deleteAll` が成功したあとだけ。 */
  clearLocalRows: () => Promise<void>,
): Promise<DeleteResult> {
  const result = await data.deleteAll();
  if (result.status !== 'deleted') return result;
  await clearLocalRows();
  return result;
}
