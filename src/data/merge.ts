/**
 * セクション単位のマージ。
 *
 * 全体をまとめて上書きしないのは、片方の端末が買い物リストを、もう片方が献立を
 * 編集したときに、遅く書いたほうが相手の変更ごと消してしまうため。セクションごとに
 * 更新時刻を比べ、新しいほうの値を採る。
 */
import { SECTION_KEYS, type SectionKey, type UserData } from './document';

export type MergeResult = {
  data: UserData;
  /** 同期先のほうが新しくて採ったセクション。端末へ書き戻す対象。 */
  fromRemote: SectionKey[];
  /** 端末のほうが新しくて採ったセクション。同期先へ送る対象。 */
  fromLocal: SectionKey[];
};

/**
 * セクションごとに新しいほうを残した文書を返す。
 *
 * 更新時刻が同じときは端末側を採る。同じミリ秒の書き込みは同じ内容なので、
 * 往復のたびに「送る側が違う」と数えて書き直さないため。同着は `fromLocal` にも
 * `fromRemote` にも入れない(どちらも新しいわけではない)。
 */
export function mergeUserData(local: UserData, remote: UserData): MergeResult {
  const sections = { ...local.sections };
  const fromRemote: SectionKey[] = [];
  const fromLocal: SectionKey[] = [];

  for (const key of SECTION_KEYS) {
    const localAt = timeOf(local.sections[key].updatedAt);
    const remoteAt = timeOf(remote.sections[key].updatedAt);
    if (remoteAt > localAt) {
      fromRemote.push(key);
      assign(sections, key, remote.sections[key]);
    } else if (localAt > remoteAt) {
      fromLocal.push(key);
    }
  }

  return { data: { ...local, sections }, fromRemote, fromLocal };
}

/**
 * セクションを1つ書き込む。4つのセクションは同じ型ではないので、キーで引いた
 * 場所にそのキーの型で書き込む。
 */
function assign<K extends SectionKey>(
  sections: UserData['sections'],
  key: K,
  section: UserData['sections'][K],
): void {
  sections[key] = section;
}

/** 更新時刻を比べられる数にする。 */
function timeOf(updatedAt: string): number {
  return Date.parse(updatedAt);
}
