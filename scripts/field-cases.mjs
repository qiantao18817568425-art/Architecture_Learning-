import {readFileSync} from 'node:fs';
import {galaxy} from './reading.mjs';

const lessons = JSON.parse(readFileSync(new URL('../content/field-cases.json',import.meta.url),'utf8'));
const publications = JSON.parse(readFileSync(new URL('../content/field-reports.json',import.meta.url),'utf8'));
const directory = galaxy + 'case-reports/';
const atlas = directory + 'architecture-cases.html';
export const reportIndex = directory + 'index.html';
const labels = {current:'阅读脱敏报告',superseded:'早期分析（已有更新）',supplement:'同案补充',mechanism:'机制专题'};
const escape = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

export function fieldCases(id, search) {
  const rows = lessons[id] ?? [];
  const extras = Object.entries(publications).filter(([,item])=>item.chapters?.includes(id));
  if (!rows.length && !extras.length) return '';
  const item = ({id:slug,title,question}) => {
    if (!/^[a-z0-9-]+$/.test(slug)) throw new Error('Invalid case ID ' + slug);
    const {reports=[],keywords='',path='',boundary='',action=''} = publications[slug] ?? {};
    const links = reports.map(({status,file,title:caption}) => {
      if (!Object.hasOwn(labels,status) || !/^[a-z0-9-]+\.html$/.test(file)) throw new Error('Invalid publication ' + slug);
      return `<a href="${directory}${file}">${status==='supplement'&&caption?'补充阅读 · '+escape(caption):labels[status]} ↗</a>`;
    });
    const anchor = 'case-' + slug;
    const url = (question ? atlas : reportIndex) + '#' + slug;
    search.push({title:`${title} · 第 ${id} 章`,edition:'chinese',url:`${id}.html#${anchor}`,
      text:[question,keywords,path,boundary,action,...reports.map(r=>r.title),...reports.map(r=>labels[r.status]),slug].filter(Boolean).join(' ')});
    return `<li id="${anchor}"><a href="${url}">${escape(title)}</a>${escape(question ?? '')}${path?`<div class="field-observation"><strong>观察路径</strong> ${escape(path)}<br><strong>证据边界</strong> ${escape(boundary)}<br><strong>复核动作</strong> ${escape(action)}</div>`:''}${links.length?`<div class="report-links">${links.join('')}</div>`:''}</li>`;
  };
  const items = rows.map(item);
  const extra = extras.map(([slug,entry]) => item({id:slug,title:entry.title}));
  return `<details class="inline-toc" id="field-cases"><summary>从现场问题理解本章 · ${rows.length} 篇导读${extra.length?' · '+extra.length+' 项延伸阅读':''}</summary><a href="${reportIndex}">按分类或关键词查报告 ↗</a><ol>${items.join('')}</ol>${extra.length?`<strong>延伸阅读</strong><ul>${extra.join('')}</ul>`:''}</details>`;
}
