import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";
import { parseDocument } from "yaml";

/**
 * ストア公開用のページ(`site/` の `index.html` と `support/`・`privacy/`・`terms/`)。
 * Cloudflare Workers の静的アセットがこのファイルをそのまま配るので(`wrangler.jsonc` の
 * `assets.directory` が `site/`)、ビルドも検証も挟まらない。壊れたリンクだけはここで止める:
 * ストアや OAuth 同意画面に登録した URL が 404 でも、審査で指摘されるまで誰も気づかない。
 */
const siteDir = fileURLToPath(new URL("./site/", import.meta.url));

/** 公開 URL のパスと、それを配るファイル。 */
const pages: Record<string, string> = {
  "/": "index.html",
  "/support/": "support/index.html",
  "/privacy/": "privacy/index.html",
  "/terms/": "terms/index.html",
};

/** そのページの中の、サイト内を指す絶対パスのリンク。外部 URL と mailto は対象外。 */
function localLinks(html: string): string[] {
  return [...html.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)].map(
    (match) => match[1],
  );
}

/** リンクを、`site/` からのファイル名に直す。末尾が `/` のものは index.html。 */
function pageFile(href: string): string {
  const path = href.slice(1);
  return path === "" || path.endsWith("/") ? `${path}index.html` : path;
}

describe("ストア公開用ページ", () => {
  it.each(Object.entries(pages))("%s は %s で直接開ける", (_url, file) => {
    expect(existsSync(join(siteDir, file))).toBe(true);
  });

  it("Google の所有権確認ファイルがルートに、中身そのままで置かれている", () => {
    const name = "google440b69c03358345b.html";
    expect(readFileSync(join(siteDir, name), "utf8").trim()).toBe(
      `google-site-verification: ${name}`,
    );
  });

  it("ホームはリダイレクトではなくページそのもの", () => {
    expect(readFileSync(join(siteDir, "index.html"), "utf8")).not.toContain(
      'http-equiv="refresh"',
    );
  });

  it.each(Object.values(pages))("%s のリンク先がすべて存在する", (page) => {
    const html = readFileSync(join(siteDir, page), "utf8");
    const missing = localLinks(html).filter(
      (href) => !existsSync(join(siteDir, pageFile(href))),
    );
    expect(missing).toEqual([]);
  });

  it.each(Object.values(pages))("%s から4ページすべてに辿れる", (page) => {
    const html = readFileSync(join(siteDir, page), "utf8");
    expect(localLinks(html)).toEqual(
      expect.arrayContaining(Object.keys(pages)),
    );
  });

  it("旧 /store/ の URL は新 URL へ転送される", () => {
    const rules = readFileSync(join(siteDir, "_redirects"), "utf8");
    for (const rule of [
      "/store/ /support/",
      "/store/privacy.html /privacy/",
      "/store/terms.html /terms/",
    ]) {
      expect(rules).toContain(rule);
    }
  });
});

/**
 * 配信の設定。上のリンク検証は「site/ の中が正しい」ことしか見ていないので、公開される木が
 * site/ であることと、マージのたびに配るジョブがあることは、ここで押さえる。片方だけ直すと
 * テストは緑のままページだけが届かなくなる。
 */
describe("ストア公開用ページの配信", () => {
  const root = fileURLToPath(new URL("./", import.meta.url));

  it("Worker は site/ をそのまま配る", () => {
    // wrangler.jsonc はコメント入りの JSON。行頭の `//` だけ落として読む。
    const config = JSON.parse(
      readFileSync(join(root, "wrangler.jsonc"), "utf8").replace(
        /^\s*\/\/.*$/gm,
        "",
      ),
    );
    expect(config.name).toBe("konban-store");
    expect(resolve(root, config.assets.directory)).toBe(resolve(root, "site/"));
  });

  it("main へのマージで site/ を配るジョブと、人が上げ直す入口がある", () => {
    const { deploy } = parseDocument(
      readFileSync(join(root, ".github/atomaton/config.yaml"), "utf8"),
    ).toJS() as {
      deploy: { on_merge: unknown[]; on_demand: unknown[] };
    };
    const named = (entries: unknown[], name: string) =>
      entries.find((entry) => (entry as { name?: string }).name === name);

    expect(named(deploy.on_merge, "store")).toEqual({
      name: "store",
      secrets: ["CLOUDFLARE_API_TOKEN", "CLOUDFLARE_ACCOUNT_ID"],
      commands: ["bash scripts/store-cd.sh"],
    });
    expect(named(deploy.on_demand, "store-republish")).toEqual({
      name: "store-republish",
      secrets: ["CLOUDFLARE_API_TOKEN", "CLOUDFLARE_ACCOUNT_ID"],
      commands: ["bash scripts/store-cd.sh --republish"],
    });
  });
});
