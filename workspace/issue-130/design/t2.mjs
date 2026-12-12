import { render, icon, CIRC, C } from './kit.mjs';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="120" viewBox="0 0 200 120"><rect width="200" height="120" fill="#F3F1E9"/>
${CIRC(60,60,30,{f:C.accentSoft})}${icon('check',40,40,40,{f:C.accent,sw:2})}
${icon('check',140,50,24,{f:C.accent,sw:2})}
</svg>`;
render(svg,'t2',400);
