import { appIcon, render, ICON } from './kit.mjs';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
<rect width="640" height="360" fill="#EDEAE0"/>
${appIcon(40, 40, 280)}
${appIcon(360, 40, 96)}
${appIcon(480, 40, 48)}
${appIcon(560, 40, 24)}
</svg>`;
render(svg, 'zoom-icon', 640);
