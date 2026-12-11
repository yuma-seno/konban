import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

/**
 * ストア公開用のページ(`docs/store/`)。GitHub Pages がこのファイルをそのまま配るので、
 * ビルドも検証も挟まらない。壊れたリンクだけはここで止める: ストアに登録した URL が
 * 404 でも、審査に出して指摘されるまで誰も気づかない。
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
