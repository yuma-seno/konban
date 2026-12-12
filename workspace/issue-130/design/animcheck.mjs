import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire('/home/runner/work/_temp/node_modules/');
const { Resvg } = require('@resvg/resvg-js');
import { writeFileSync } from 'node:fs';
const svg = readFileSync('out/03-home-card-anim.svg', 'utf8');
const r = new Resvg(svg, { fitTo: { mode: 'width', value: 342 } });
writeFileSync('out/03-home-card-anim.png', r.render().asPng());
console.log('ok');
