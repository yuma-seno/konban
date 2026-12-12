import { render } from './kit.mjs';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="120" viewBox="0 0 200 120"><rect width="200" height="120" fill="#F3F1E9"/>
<path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="#2E6B5C" stroke-width="2" stroke-linecap="round"/>
<g transform="translate(40 40)" fill="none" stroke="#2E6B5C" stroke-width="2" stroke-linecap="round"><path d="M5 12.5l4.5 4.5L19 7"/></g>
<path d="M60 20 L80 40 L100 10" fill="none" stroke="#2E6B5C" stroke-width="2"/>
<path d="M5 12.5 L9.5 17 L19 7" fill="none" stroke="#2E6B5C" stroke-width="2"/>
</svg>`;
render(svg,'t3',400);
