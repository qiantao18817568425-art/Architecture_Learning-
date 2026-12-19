import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
const root=resolve(import.meta.dirname,'..'),out=resolve(root,'docs/architecture');
const redraws=JSON.parse(readFileSync(resolve(root,'content/diagram-redraws.json'),'utf8'));
const readingViews=JSON.parse(readFileSync(resolve(root,'content/diagram-reading-views.json'),'utf8'));
const images=new Map();for(const d of redraws)for(const a of d.assets)images.set(a,d);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
// Original labels are also the names readers use when searching the two libraries.
const originals=redraws.filter(d=>d.originalTitle);
const chapterLink=d=>'01.html#'+d.id+'-chinese';
const imageLink=(d,src)=>`<a class="original-link" href="${esc(src)}" target="_blank" rel="noopener"><img src="${esc(src)}" width="${d.width}" height="${d.height}" alt="${esc(d.originalTitle)} · ${esc(d.title)}"><span>打开原图 ↗</span></a>`;
function chapterOriginal(src){
 const d=images.get(src);
 if(!d?.originalTitle)return '';
 return `<div class="original-reference"><strong>${esc(d.originalTitle)}</strong>${imageLink(d,src)} <a href="${esc(src)}" download>下载原图</a></div>`;
}
export function originalGallery(){
 const cards=originals.map(d=>`<div><h3>${esc(d.originalTitle)}</h3>${imageLink(d,d.assets[0])}<a href="${chapterLink(d)}">第 01 章 · ${esc(d.title)} →</a></div>`);
 return `<section id="originals" class="panel"><h2>三张架构原图</h2><p>点击图片查看原尺寸，进入第 01 章可对照 Mermaid 重绘图。图中部署与连接以对应项目版本为准。</p><div class="original-grid">${cards.join('')}</div></section>`;
}
export function originalSearchEntries(){
 return originals.map(d=>({title:d.originalTitle+' · 原图',edition:'chinese',url:chapterLink(d),text:[d.originalTitle,...(d.aliases||[]),d.title,'三张架构原图','第 01 章'].join(' ')}));
}

export const diagramManifest=[];
mkdirSync(resolve(out,'diagrams'),{recursive:true});
export function diagram(code,{id,title,chapter,source,original,note,open=true,panelOnly=false}={}){
 id ||= 'diagram-'+createHash('sha256').update(code).digest('hex').slice(0,16);
 writeFileSync(resolve(out,'diagrams',id+'.mmd'),code+'\n');
 diagramManifest.push({id,title,chapter,source,original,sha256:createHash('sha256').update(code).digest('hex')});
 const panel=`<details ${panelOnly?`id="${id}"`:''} class="diagram" ${open?'open':''} data-panel="${id}"><summary>${panelOnly?esc(title):'展开 / 收起图表'}</summary><div class="diagram-tools"><button type="button" data-expand>大屏阅读</button><button type="button" data-zoom="readable">清晰字号</button><button type="button" data-zoom="in" aria-label="放大图表">＋</button><button type="button" data-zoom="out" aria-label="缩小图表">−</button><button type="button" data-zoom="actual">原始比例</button><button type="button" data-zoom="reset">查看全图</button><a href="diagrams/${id}.mmd" download>下载 Mermaid</a></div><div class="diagram-viewport" tabindex="0" role="region" aria-label="${esc(title||'架构图')}，可使用方向键滚动"><pre class="mermaid">${esc(code)}</pre></div><p class="diagram-status" role="status">图表进入可见区域后生成。</p><details><summary>查看 Mermaid 源码</summary><pre><code>${esc(code)}</code></pre></details></details>`;
 if(panelOnly)return panel;
 const preview=chapterOriginal(original);
 return `<figure class="mermaid-figure" id="${id}"><figcaption>${esc(title||'架构图')}${preview?'':' · Mermaid'}</figcaption>${preview?preview+'<strong>Mermaid 重绘</strong>':''}${panel}${note?`<p class="note">${esc(note)}</p>`:''}${original&&!preview?`<details class="original-reference"><summary>查看源文件原图作对照</summary><a href="${esc(original)}" target="_blank" rel="noopener"><img loading="lazy" src="${esc(original)}" alt="${esc(title)} 源图"></a></details>`:''}</figure>`;
}
export function redrawImage(token,c){
 const d=images.get(token.href);if(!d)throw Error('Architecture image missing Mermaid redraw: '+token.href);
 const base={id:d.id+'-'+c.edition,title:d.title,chapter:(c.edition==='original'?'original-':'')+c.id,source:d.source,original:token.href,note:d.note};
 const code=readFileSync(resolve(root,'content/diagrams',d.source),'utf8').trim(),views=readingViews[d.id];
 if(!views)return diagram(code,base);
 // Keep previously shared source download URLs current after introducing detail panels.
 writeFileSync(resolve(out,'diagrams',base.id+'.mmd'),code+'\n');
 const panels=views.map((v,i)=>({...v,domId:base.id+'-'+v.id,code:readFileSync(resolve(root,'content/diagrams',v.source),'utf8').trim(),open:i===0}));
 panels.push({domId:base.id+'-complete',title:'完整结构图 · 全部模块',source:d.source,code,open:false});
 return `<figure class="mermaid-figure diagram-reading" id="${base.id}"><figcaption>${esc(d.title)}</figcaption>${chapterOriginal(token.href)}<strong>Mermaid 重绘</strong><p class="diagram-guide">先看总览，再选择${d.id==='android-layers'?'软件层':'运行域'}查看全部模块。排列与颜色用于阅读分区，不表示调用或启动顺序。</p><label class="diagram-view-picker" for="${base.id}-view">阅读视图 <select id="${base.id}-view" data-diagram-view>${panels.map(p=>`<option value="${p.domId}">${esc(p.title)}</option>`).join('')}</select></label>${panels.map(p=>diagram(p.code,{...base,id:p.domId,title:p.title,source:p.source,open:p.open,panelOnly:true})).join('')}<p class="note">${esc(d.note)} 完整结构图保留全部原始模块；总览只做导航，详细内容见各层或各域。</p>${d.originalTitle?'':`<details class="original-reference"><summary>查看源文件原图作对照</summary><a href="${esc(token.href)}" target="_blank" rel="noopener"><img loading="lazy" src="${esc(token.href)}" alt="${esc(d.title)} 源图"></a></details>`}</figure>`;
}
export function buildDiagramIndex(shell){
 const unique=[...new Map(diagramManifest.map(d=>[d.id,d])).values()];
 const body=`<h1>架构图表目录</h1>${originalGallery()}<h2>Mermaid 图表与源码</h2><p>${redraws.length} 类原图已有 Mermaid 重绘。第 01 章的三张架构原图直接展示，其他原图可在对应图表下方展开查看。</p><p>本页是索引，点击回到对应章节阅读上下文，或下载源码。每份源代码的 SHA-256 记录在 <a href="diagram-manifest.json">构建清单</a>。</p><ul>${unique.map(d=>`<li><a href="${d.chapter}.html#${d.id}">${esc(d.title||d.source||d.id)} · ${d.chapter}</a> · <a href="diagrams/${d.id}.mmd" download>源码</a></li>`).join('')}</ul>`;
 writeFileSync(resolve(out,'diagrams.html'),shell({name:'Mermaid 图表目录',body}));
 writeFileSync(resolve(out,'diagram-manifest.json'),JSON.stringify(diagramManifest,null,2));
 return {occurrences:diagramManifest.length,unique:unique.length,redraws:redraws.length};
}
