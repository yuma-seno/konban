/**
 * 移行の印(決定文書 §4)。
 *
 * `app.db` から写し終えたことを覚えるのは、文書(`konban-data.json`)ではなく端末に
 * だけ置く別のファイル。文書は Drive と同期する対象なので、印をその中に入れると、
 * 別の端末の印がこの端末の移行を止めてしまう。
 *
 * 印は2つある。`migrated` は「`app.db` から写し終えた」、`reconciled` は「写した内容を
 * 同期先と突き合わせ終えた」。後者が要るのは、サインインせずに移行した端末では移行の
 * 時点で同期先を見ていないため。その端末の初回サインインでだけ採用規則
 * (`store.ts`)を効かせ、以後は普通のセクション単位マージに任せる。
 */
import type { TextFile } from './localCache';

export type MigrationState = {
  /** `app.db` から文書へ写し終えたか。 */
  migrated: boolean;
  /** 写した内容を同期先と突き合わせ終えたか。 */
  reconciled: boolean;
};

export const NOT_MIGRATED: MigrationState = { migrated: false, reconciled: false };

export type MetaStore = {
  /** 保存された印。無いときは未移行。 */
  read(): Promise<MigrationState>;
  write(state: MigrationState): Promise<void>;
  remove(): Promise<void>;
};

export function createMetaStore(file: TextFile): MetaStore {
  return {
    async read() {
      const text = await file.read();
      if (text === null) return NOT_MIGRATED;
      let value: unknown;
      try {
        value = JSON.parse(text);
      } catch {
        return NOT_MIGRATED;
      }
      const { migrated, reconciled } = (value ?? {}) as Partial<MigrationState>;
      return { migrated: migrated === true, reconciled: reconciled === true };
    },
    write: (state) => file.write(JSON.stringify(state)),
    remove: () => file.remove(),
  };
}
