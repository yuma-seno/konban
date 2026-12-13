// Verification for the fetch-body change in .github/atomaton-runtime/tools/mcp/web.ts.
// It takes the bundled fetch-body region out of the bundle and runs it, so what is
// checked is the shipped code rather than a copy of it.
import { strict as assert } from 'node:assert';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const BUNDLE = process.argv[2] ?? '/home/runner/work/konban/konban/.github/atomaton-runtime/tools/mcp/web.ts';
const source = readFileSync(BUNDLE, 'utf8');

const start = source.indexOf('// src/domain/work/workspace.ts');
const end = source.indexOf('// src/entrypoints/tools/mcp/web.ts', start);
assert.ok(start > 0 && end > start, 'the fetch-body region is not where this script looks for it');
const region = source.slice(start, end);

const TOOL_OUTPUT_BUDGET = Number(/var TOOL_OUTPUT_BUDGET = (\d+);/.exec(source)[1]);

let written = null;
const build = new Function(
  'createHash',
  'mkdirSync',
  'writeFileSync',
  'TOOL_OUTPUT_BUDGET',
  `${region}\nreturn { saveFetchBody, fetchBodyNote, FETCH_BODY_FILE_BUDGET };`,
);
const { saveFetchBody, fetchBodyNote, FETCH_BODY_FILE_BUDGET } = build(
  createHash,
  () => {},
  (path, content) => {
    written = { path, content };
  },
  TOOL_OUTPUT_BUDGET,
);

const request = { url: 'https://example.test/12-mascot-anim.svg', method: 'GET' };
function save(text, budget = TOOL_OUTPUT_BUDGET) {
  written = null;
  const saved = saveFetchBody(request, text, budget);
  return { ...saved, file: written.content };
}
function markerLength(chars) {
  return `\n\n[${chars} characters dropped from the end]`.length;
}

// (a) the #140 SVG: one line of 40,519 characters, with `keySplines` values straddling the
// offsets a 500-character wrap used to break at.
const head = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">';
const piece = '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10" keySplines="0.42 0 0.58 1"/>';
const tail = '</svg>';
let body = '';
while (head.length + body.length + piece.length + tail.length <= 40519) body += piece;
body += ' '.repeat(40519 - head.length - body.length - tail.length);
const svg = head + body + tail;
assert.equal(svg.length, 40519);
assert.equal(svg.includes('\n'), false);
assert.ok(svg.includes('keySplines="0.42 0 0.58 1"') && svg.startsWith(head) && svg.endsWith(tail));

const a = save(svg);
console.log('(a) 40,519-character single-line SVG');
console.log(`    file: ${a.lines} line(s), ${a.file.length} chars, identical to the response: ${a.file === svg}, newline inserted: ${a.file.includes('\n')}`);
console.log(`    note:${fetchBodyNote(a).replaceAll(a.saved_to, '<saved path>').replaceAll(String(FETCH_BODY_FILE_BUDGET), '<file budget>')}`);
assert.equal(a.file, svg, '(a) the saved file is not the response byte for byte');
assert.equal(a.file.includes('\n'), false, '(a) a newline the response did not have was saved');
assert.equal(a.lines, 1, '(a) the SVG was saved as more than one line');
assert.equal(a.dropped, 0);
assert.equal(a.saved, svg.length);
assert.equal(a.shown, TOOL_OUTPUT_BUDGET);
assert.equal(a.continue_at, 1);

// (b) a response with its own newlines: line numbers and character offsets line up, and
// reading from `continue_at` resumes exactly where the shown prefix stopped.
const lines = ['ab', 'x'.repeat(15), 'y'.repeat(9000), 'z'.repeat(200), 'w'.repeat(12000), 'end'];
const bText = lines.join('\n');
const b = save(bText);
assert.equal(b.file, bText, '(b) the saved file is not the response byte for byte');
assert.equal(b.lines, lines.length, '(b) the file does not hold one line per response line');
assert.equal(b.dropped, 0);
const bStarts = [];
let at = 0;
for (const line of lines) {
  bStarts.push(at);
  at += line.length + 1;
}
const expectedBoundary = bStarts.reduce((last, startOf, i) => (i > 0 && startOf <= TOOL_OUTPUT_BUDGET ? i : last), 0);
assert.equal(b.shown, bStarts[expectedBoundary], '(b) the shown prefix does not end on a response line');
assert.equal(b.continue_at, expectedBoundary + 1, '(b) continue_at is not the line the shown prefix stops before');
const resumed = b.file.split('\n').slice(b.continue_at - 1).join('\n');
assert.equal(resumed, bText.slice(b.shown), '(b) the continuation from continue_at is not the rest of the response');
console.log('(b) response with its own newlines (line lengths 2, 15, 9000, 200, 12000, 3)');
console.log(`    shown ${b.shown} chars, continue_at line ${b.continue_at}: reading from there gives exactly text.slice(${b.shown})`);

// (c) past the file ceiling: every whole line that fits is kept, and the marker says where
// it stopped.
const big = [];
for (let i = 0; big.join('\n').length <= FETCH_BODY_FILE_BUDGET + 50000; i += 1) big.push(`${i} ${'n'.repeat(79)}`);
const cText = big.join('\n');
const c = save(cText);
const cRoom = FETCH_BODY_FILE_BUDGET - markerLength(cText.length);
assert.ok(cText.length > FETCH_BODY_FILE_BUDGET);
assert.ok(c.saved > 0, '(c) nothing was kept');
assert.equal(c.dropped, cText.length - c.saved);
assert.ok(c.file.endsWith(`[${c.dropped} characters dropped from the end]`), '(c) the dropped marker is missing or miscounted');
assert.equal(c.file.slice(0, c.saved), cText.slice(0, c.saved), '(c) the kept front is not the front of the response');
assert.ok(c.saved <= cRoom, '(c) more was kept than the file holds');
const cNextEnd = cText.indexOf('\n', c.saved + 1);
assert.ok(c.saved === cRoom || cNextEnd + 1 > cRoom, '(c) the file holds less of the response than its room allows');
const cResume = c.file.split('\n').slice(c.continue_at - 1).join('\n');
assert.ok(cResume.startsWith(cText.slice(c.shown, c.saved)), '(c) reading from continue_at does not resume where the shown prefix stopped');
assert.ok(fetchBodyNote(c).includes('characters were not saved anywhere'));
console.log('(c) past the file ceiling with natural lines');
console.log(`    kept ${c.saved} of ${cText.length} chars (room ${cRoom}), dropped ${c.dropped}, ${c.lines} lines in the file`);

// (c2) a single line past the file ceiling: the front is still kept, cut mid-line.
const wide = 'q'.repeat(FETCH_BODY_FILE_BUDGET + 50000);
const c2 = save(wide);
assert.ok(c2.saved > 0, '(c2) a single line past the ceiling saves nothing');
assert.equal(c2.saved, FETCH_BODY_FILE_BUDGET - markerLength(wide.length));
assert.equal(c2.file.slice(0, c2.saved), wide.slice(0, c2.saved));
assert.ok(c2.file.endsWith(`[${c2.dropped} characters dropped from the end]`));
assert.equal(c2.dropped, wide.length - c2.saved);
console.log('(c2) one line past the file ceiling');
console.log(`    kept ${c2.saved} of ${wide.length} chars, dropped ${c2.dropped}`);

// (d) the width wrap and the surrogate guard it needed are gone from the bundle.
assert.equal(/FETCH_BODY_LINE_WIDTH/.test(source), false, '(d) FETCH_BODY_LINE_WIDTH is still in the bundle');
assert.equal(/isHighSurrogate/.test(source), false, '(d) the surrogate chunking is still in the bundle');
console.log('(d) FETCH_BODY_LINE_WIDTH and isHighSurrogate are gone from the bundle');

console.log('\nall checks passed');
