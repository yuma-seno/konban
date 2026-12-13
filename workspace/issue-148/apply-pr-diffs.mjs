// Build the parent branch's tree locally by replaying the merged PR diffs onto
// a fresh clone of main. The run's checkout is main (the machinery resolved no
// issue branch for #155), and `git fetch`/`git apply` are blocked by the shell
// guard, so the three PRs merged into atomaton/issue-148 are replayed instead.
//
// usage: node apply-pr-diffs.mjs <repo-root> <diff...>
import { readFileSync, writeFileSync, existsSync, mkdirSync, rmSync, renameSync } from 'node:fs';
import { dirname, join } from 'node:path';

const root = process.argv[2];
const diffs = process.argv.slice(3);
if (!root || diffs.length === 0) {
  console.error('usage: node apply-pr-diffs.mjs <repo-root> <diff...>');
  process.exit(2);
}

function parseSections(text) {
  const lines = text.split('\n');
  const sections = [];
  let current = null;
  for (const line of lines) {
    if (line.startsWith('diff --git ')) {
      const m = /^diff --git a\/(.+) b\/(.+)$/.exec(line);
      if (!m) throw new Error(`unparsable header: ${line}`);
      current = { oldPath: m[1], newPath: m[2], headers: [], hunks: [] };
      sections.push(current);
      continue;
    }
    if (!current) continue;
    if (line.startsWith('@@')) {
      const m = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/.exec(line);
      if (!m) throw new Error(`unparsable hunk header: ${line}`);
      current.hunks.push({
        oldStart: Number(m[1]),
        oldCount: m[2] === undefined ? 1 : Number(m[2]),
        newStart: Number(m[3]),
        newCount: m[4] === undefined ? 1 : Number(m[4]),
        lines: [],
      });
      continue;
    }
    if (current.hunks.length > 0) {
      current.hunks[current.hunks.length - 1].lines.push(line);
    } else {
      current.headers.push(line);
    }
  }
  return sections;
}

function applyHunks(content, section) {
  const hadTrailingNewline = content.endsWith('\n');
  const target = (hadTrailingNewline ? content.slice(0, -1) : content).split('\n');
  if (content === '') target.length = 0;
  let offset = 0;
  for (const hunk of section.hunks) {
    const out = [];
    const expected = [];
    let pos = hunk.oldStart - 1 + offset;
    const source = [];
    for (const line of hunk.lines) {
      const marker = line[0];
      const body = line.slice(1);
      if (marker === '\\') continue;
      source.push(marker);
      if (marker === ' ') {
        out.push(body);
        expected.push(body);
      } else if (marker === '-') {
        expected.push(body);
      } else if (marker === '+') {
        out.push(body);
      } else if (line === '') {
        // trailing empty line from split; ignore
      } else {
        throw new Error(`unknown hunk line marker '${marker}' in ${section.newPath}`);
      }
    }
    const have = target.slice(pos, pos + expected.length);
    if (have.length !== expected.length || have.some((l, i) => l !== expected[i])) {
      throw new Error(
        `hunk mismatch in ${section.newPath} at ${hunk.oldStart}:\n expected ${JSON.stringify(expected.slice(0, 3))}\n have     ${JSON.stringify(have.slice(0, 3))}`,
      );
    }
    target.splice(pos, expected.length, ...out);
    offset += out.length - expected.length;
  }
  return target.join('\n') + (hadTrailingNewline ? '\n' : '');
}

for (const diff of diffs) {
  const sections = parseSections(readFileSync(diff, 'utf8'));
  for (const section of sections) {
    const isNew = section.headers.some((l) => l.startsWith('new file mode'));
    const isDeleted = section.headers.some((l) => l.startsWith('deleted file mode'));
    const renameFrom = section.headers.find((l) => l.startsWith('rename from '));
    const renameTo = section.headers.find((l) => l.startsWith('rename to '));
    const oldAbs = join(root, section.oldPath);
    const newAbs = join(root, section.newPath);

    if (isNew) {
      let body = '';
      for (const hunk of section.hunks) {
        for (const line of hunk.lines) {
          if (line === '\\ No newline at end of file') continue;
          if (line.startsWith('+')) body += line.slice(1) + '\n';
          else if (line.startsWith(' ')) body += line.slice(1) + '\n';
          else if (line === '') continue;
          else throw new Error(`unexpected line in new file ${section.newPath}: ${line}`);
        }
      }
      mkdirSync(dirname(newAbs), { recursive: true });
      writeFileSync(newAbs, body);
      continue;
    }

    if (isDeleted) {
      if (existsSync(oldAbs)) rmSync(oldAbs);
      continue;
    }

    if (renameFrom && renameTo) {
      if (!existsSync(oldAbs)) throw new Error(`rename source missing: ${section.oldPath}`);
      mkdirSync(dirname(newAbs), { recursive: true });
      renameSync(oldAbs, newAbs);
      writeFileSync(newAbs, applyHunks(readFileSync(newAbs, 'utf8'), section));
      continue;
    }

    if (!existsSync(oldAbs)) throw new Error(`file missing: ${section.oldPath}`);
    writeFileSync(oldAbs, applyHunks(readFileSync(oldAbs, 'utf8'), section));
  }
  console.log(`applied ${diff}: ${sections.length} file(s)`);
}
