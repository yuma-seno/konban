import { writeFileSync } from 'node:fs';
import { C } from './kit.mjs';

const accent = '#2E6B5C';
const cream = '#F3F1E9';

const times = ['0', '0.1', '0.2', '0.3', '0.4', '0.5', '0.6', '0.7', '0.8', '0.9', '1'];
const pos = [
  [171, 152], [200, 110], [250, 66], [300, 152], [280, 105], [160, 70],
  [120, 152], [150, 105], [210, 80], [200, 140], [171, 152],
];
const scale = [
  [1.22, 0.8], [0.88, 1.14], [1, 1], [1.22, 0.8], [0.88, 1.14], [1, 1],
  [1.22, 0.8], [0.88, 1.14], [1, 1], [0.96, 1.06], [1.22, 0.8],
];

const v = (arr) => arr.map((p) => p.join(' ')).join(';');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="342" height="196" viewBox="0 0 342 196">
<rect width="342" height="196" rx="22" fill="${accent}"/>
<circle cx="324" cy="186" r="64" fill="#FFFFFF" fill-opacity="0.05"/>
<path d="M171 152Q200 60 250 66T306 152" fill="none" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="1.4" stroke-dasharray="3 5"/>
<path d="M55.5 123H286.5C285.4 137.4 284.1 148.4 279.9 160C276.5 169.4 271.5 176.4 264.4 184.4C259.2 189.8 249.6 194.8 239.4 196.6H102.6C92.4 194.8 82.8 189.8 77.6 184.4C70.5 176.4 65.5 169.4 62.1 160C57.9 148.4 56.6 137.4 55.5 123Z" fill="${cream}"/>
<g transform="translate(171 152)">
  <animateTransform attributeName="transform" type="translate" values="${v(pos)}" keyTimes="${times.join(';')}" dur="4.8s" repeatCount="indefinite" calcMode="spline" keySplines="${Array(times.length-1).fill('0.4 0 0.6 1').join(';')}"/>
  <g transform="scale(1.22 0.8)">
    <animateTransform attributeName="transform" type="scale" values="${v(scale)}" keyTimes="${times.join(';')}" dur="4.8s" repeatCount="indefinite" calcMode="spline" keySplines="${Array(times.length-1).fill('0.4 0 0.6 1').join(';')}"/>
    <ellipse cx="0" cy="0" rx="17" ry="16.3" fill="#E2B271"/>
    <circle cx="-5.6" cy="-1.7" r="1.7" fill="#1F4D42"/>
    <circle cx="5.6" cy="-1.7" r="1.7" fill="#1F4D42"/>
    <path d="M-2.9 3.4c1.9 2 3.9 2 5.8 0" stroke="#1F4D42" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  </g>
</g>
</svg>`;

writeFileSync('out/03-home-card-anim.svg', svg);
console.log('wrote 03-home-card-anim.svg');
