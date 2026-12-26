import {readFileSync} from 'node:fs';

const lessons = JSON.parse(readFileSync(new URL('../content/field-cases.json',import.meta.url),'utf8'));
const atlas = 'https://qiantao18817568425-art.github.io/Cockpit_Knowledge_Galaxy/case-reports/architecture-cases.html';
const escape = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

export function fieldCases(id) {
  const rows = lessons[id];
  if (!rows?.length) return '';
  const items = rows.map(({id:slug,title,question}) => {
    if (!/^[a-z0-9-]+$/.test(slug)) throw new Error('Invalid case ID ' + slug);
    return `<li><a href="${atlas}#${slug}">${escape(title)}</a>　${escape(question)}</li>`;
  });
  return `<details class="inline-toc" id="field-cases"><summary>从现场问题理解本章 · ${items.length} 个案例</summary><ol>${items.join('')}</ol></details>`;
}
