import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';
import { parseDocument } from 'yaml';

/**
 * ストア公開用のページ(`docs/store/`)。Cloudflare Workers の静的アセットがこのファイルを
 * そのまま配るので(`wrangler.jsonc` の `assets.directory` が `docs/`)、ビルドも検証も
 * 挟まらない。壊れたリンクだけはここで止める: ストアに登録した URL が 404 でも、審査に
 * 出して指摘されるまで誰も気づかない。
 */
const storeDir = fileURLToPath(new URL('./docs/store/', import.meta.url));

/** そのページの中の、同じディレクトリを指すリンク。外部 URL と mailto は対象外。 */
function localLinks(html: string): string[] {
  return [...html.matchAll(/href="([^"#:]+)(?:#[^"]*)?"/g)].map((match) => match[1]);
}

/** リンクを、`docs/store/` からのファイル名に直す。`./` とディレクトリは index.html。 */
function pageFile(href: string): string {
  const path = href.replace(/^\.\//, '');
  return path === '' || path.endsWith('/') ? `${path}index.html` : path;
}

const pages = readdirSync(storeDir).filter((name) => name.endsWith('.html'));

describe('ストア公開用ページ', () => {
  it('サポート・プライバシーポリシー・利用規約の3ページがある', () => {
    expect(pages.sort()).toEqual(['index.html', 'privacy.html', 'terms.html']);
  });

  it.each(pages)('%s のリンク先がすべて存在する', (page) => {
    const html = readFileSync(join(storeDir, page), 'utf8');
    const missing = localLinks(html).filter((href) => !existsSync(join(storeDir, pageFile(href))));
    expect(missing).toEqual([]);
  });

  it.each(pages)('%s から3ページすべてに辿れる', (page) => {
    const html = readFileSync(join(storeDir, page), 'utf8');
    const linked = localLinks(html).map(pageFile);
    expect(linked).toEqual(expect.arrayContaining(['index.html', 'privacy.html', 'terms.html']));
  });
});

/**
 * 配信の設定。上のリンク検証は「docs/ の中が正しい」ことしか見ていないので、公開される木が
 * docs/ であることと、マージのたびに配るジョブがあることは、ここで押さえる。片方だけ直すと
 * テストは緑のままページだけが届かなくなる。
 */
describe('ストア公開用ページの配信', () => {
  const root = fileURLToPath(new URL('./', import.meta.url));

  it('Worker は docs/ をそのまま配る', () => {
    // wrangler.jsonc はコメント入りの JSON。行頭の `//` だけ落として読む。
    const config = JSON.parse(
      readFileSync(join(root, 'wrangler.jsonc'), 'utf8').replace(/^\s*\/\/.*$/gm, ''),
    );
    expect(config.name).toBe('konban-store');
    expect(resolve(root, config.assets.directory)).toBe(resolve(root, 'docs/'));
  });

  it('main へのマージで docs/ を配るジョブと、人が上げ直す入口がある', () => {
    const { deploy } = parseDocument(
      readFileSync(join(root, '.github/atomaton/config.yaml'), 'utf8'),
    ).toJS() as {
      deploy: { on_merge: unknown[]; on_demand: unknown[] };
    };
    const named = (entries: unknown[], name: string) =>
      entries.find((entry) => (entry as { name?: string }).name === name);

    expect(named(deploy.on_merge, 'store')).toEqual({
      name: 'store',
      secrets: ['CLOUDFLARE_API_TOKEN', 'CLOUDFLARE_ACCOUNT_ID'],
      commands: ['bash scripts/store-cd.sh'],
    });
    expect(named(deploy.on_demand, 'store-republish')).toEqual({
      name: 'store-republish',
      secrets: ['CLOUDFLARE_API_TOKEN', 'CLOUDFLARE_ACCOUNT_ID'],
      commands: ['bash scripts/store-cd.sh --republish'],
    });
  });
});
