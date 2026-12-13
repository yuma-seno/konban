/**
 * 端末のキャッシュ。
 *
 * 書き込みは必ずここを通す(同期先へ送る前に端末へ残す)。読めないときは空の文書を
 * 返す。空のセクションは最古の更新時刻を持つので(`EMPTY_UPDATED_AT`)、壊れた
 * キャッシュが同期先の新しい値を消すことはない。
 */
import { emptyUserData, parseUserData, serializeUserData, type UserData } from './document';

/** キャッシュの置き場所。端末では expo-file-system、テストではメモリ。 */
export type TextFile = {
  /** 中身。無ければ null。 */
  read(): Promise<string | null>;
  write(text: string): Promise<void>;
  remove(): Promise<void>;
};

export type LocalCache = {
  /** 保存した文書。無い・読めないときは空。 */
  read(): Promise<UserData>;
  write(data: UserData): Promise<void>;
  remove(): Promise<void>;
};

export function createLocalCache(file: TextFile): LocalCache {
  return {
    async read() {
      const text = await file.read();
      return text === null ? emptyUserData() : (parseUserData(text) ?? emptyUserData());
    },
    write: (data) => file.write(serializeUserData(data)),
    remove: () => file.remove(),
  };
}
