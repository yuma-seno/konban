/**
 * `src/app/` の route 一覧を、expo-router 自身の `getRoutes` で出す(確認用、コミットしない)。
 * Metro の `require.context`(`node_modules/expo-router/_ctx.*.js`)と同じ正規表現で
 * ファイルを拾い、route 名の判定は expo-router に任せる。
 */
const fs = require('node:fs');
const path = require('node:path');

const root = process.argv[2] ?? '/home/runner/work/konban/konban/src/app';
const filter = /^(?:\.\/)(?!(?:(?:(?:.*\+api)|(?:\+html)|(?:\+middleware)))\.[tj]sx?$).*(?:\.android|\.web)?\.[tj]sx?$/;

function walk(dir, prefix) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const key = `${prefix}${entry.name}`;
    if (entry.isDirectory()) return walk(path.join(dir, entry.name), `${key}/`);
    return [key];
  });
}

const all = walk(root, './');
const keys = all.filter((key) => filter.test(key));

const ctx = () => ({ default: () => null });
ctx.keys = () => keys;
ctx.resolve = (key) => path.join(root, key);
ctx.id = 'route-list-check';

const { getRoutes } = require('/home/runner/work/konban/konban/node_modules/expo-router/build/getRoutes');

const tree = getRoutes(ctx, { platform: 'ios', importMode: 'sync', ignoreRequireErrors: true });

const lines = [];
(function visit(node, depth) {
  lines.push(`${'  '.repeat(depth)}${node.route === '' ? '(root)' : node.route} [${node.type}]`);
  for (const child of node.children ?? []) visit(child, depth + 1);
})(tree, 0);

console.log(`files picked up by require.context: ${keys.length}`);
console.log(keys.filter((key) => key.includes('test')).join('\n') || '(no test file picked up)');
console.log('--- routes');
console.log(lines.join('\n'));
