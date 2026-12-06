/**
 * 起動の順番。レシピDBは「差分更新 → 開く」の順でしか開かない。
 *
 * 開いたあとに更新が走ると、開いた版のファイルを更新の掃除が消しにいく。順番を
 * 画面や起動の配線ごとに書くと、どの入口から開いたかで入れ替わるので、開く側
 * (`openDatabases()`)から1回だけ呼ぶ。
 */

/** 差分更新を1回通した結果。`failed` でも起動は続く。 */
export type RecipesUpdateAttempt =
  /** 配信先が決まっていない。更新は呼んでいない。 */
  | { status: 'skipped' }
  /** 更新を通した(新しい版が無かった場合も含む)。 */
  | { status: 'done' }
  /** 更新が投げた。手元にある DB のままで起動する。 */
  | { status: 'failed'; error: unknown };

/**
 * 配信先があれば差分更新を通し、終わってから戻る。
 *
 * 更新は投げずに結果で返す(`updateRecipesDb` の約束)。それでもファイル操作が
 * 投げることがあるので、ここで受け止めて起動を止めない。
 */
export async function updateRecipesBeforeOpen(options: {
  /** `manifest.json` の URL。未設定なら null。 */
  manifestUrl: string | null;
  update: (manifestUrl: string) => Promise<unknown>;
}): Promise<RecipesUpdateAttempt> {
  if (options.manifestUrl === null) {
    return { status: 'skipped' };
  }
  try {
    await options.update(options.manifestUrl);
    return { status: 'done' };
  } catch (error) {
    return { status: 'failed', error };
  }
}
