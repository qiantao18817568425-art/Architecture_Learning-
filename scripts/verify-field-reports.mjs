// Compare the two checked-out revisions. No network calls or edits.
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {resolve} from 'node:path';

if(!process.argv[2]) throw new Error('请指定知识银河检出目录，例如 node scripts/verify-field-reports.mjs ../g');
const local = path=>JSON.parse(readFileSync(new URL('../content/'+path+'.json',import.meta.url),'utf8'));
const remote = path=>readFileSync(resolve(process.argv[2],path),'utf8');
const layer = path=>JSON.parse(remote('content/'+path+'.json'));
const publications = local('field-reports');
const cases = local('field-cases');
const guides = layer('field-readings');
const catalog = layer('report-catalog').entries;
const chapters = id=>Object.keys(cases).filter(k=>cases[k].some(x=>x.id===id)).sort();
const book = remote('docs/case-reports/architecture-cases.html');
const index = remote('docs/case-reports/index.html');
const ids = new Set(Object.values(cases).flat().map(x=>x.id));
assert.deepEqual([...ids].sort(),guides.map(x=>x.id).sort(),'两库案例导读不一致');
assert.deepEqual([...new Set([...ids,...Object.keys(publications)])].sort(),Object.keys(catalog).sort(),'分类与架构条目不一致');
const cards = new Map([...index.matchAll(/<article id="([a-z0-9-]+)"[^>]*>([\s\S]*?)<\/article>/g)].map(m=>[m[1],m[2]]));
assert.deepEqual([...cards.keys()].sort(),Object.keys(catalog).sort(),'分类锚点不完整');
const chapterHtml=page=>readFileSync(new URL('../docs/architecture/'+page+'.html',import.meta.url),'utf8');
for(const [id,card] of cards){
  const pages = catalog[id].chapters??chapters(id);
  for(const page of pages){
    assert.ok(chapterHtml(page).includes('<li id="case-'+id+'">'),id+' 缺对应案例锚点 '+page);
    assert.ok(card.includes('Architecture_Learning-/architecture/'+page+'.html#case-'+id),id+' 分类缺返回章节 '+page);
  }
}
for(const entry of guides){
  assert.deepEqual(chapters(entry.id),[...entry.chapters].sort(),entry.id);
  const article=book.split(`<article id="${entry.id}">`)[1]?.split('</article>')[0];
  assert.ok(article,entry.id);
  for(const chapter of entry.chapters){
    assert.ok(article.includes('Architecture_Learning-/architecture/'+chapter+'.html#case-'+entry.id),entry.id+' 缺返回章节 '+chapter);
  }
}

const records = [];
for(const item of layer('case-register').cases){
  for(const {url,status} of item.reportVersions??[]){
    if(url.startsWith('case-reports/architecture-cases.html#')) continue;
    records.push([item.id.replace(/^case:/,''),url,status]);
  }
}
for(const item of layer('domain-packs/report-mechanisms').entities){
  if(item.url?.startsWith('case-reports/')) records.push([item.id.replace(/^process:/,''),item.url,'mechanism']);
}
const links = [];
let pairs=0;
for(const [id,publication] of Object.entries(publications)){
  const pages=publication.chapters??chapters(id);
  assert.ok(pages.length,id);
  if(publication.chapters) assert.deepEqual([...pages].sort(),[...catalog[id].chapters].sort(),'章节不匹配 '+id);
  for(const {file,status} of publication.reports){
    const path='case-reports/'+file;
    links.push([id,path,status]);
    const body=remote('docs/'+path);
    assert.ok(cards.get(id).includes(`href="${file}"`),'分类页缺报告 '+file);
    assert.ok(body.includes(`href="index.html#${id}"`),'报告缺少对应分类链接 '+file);
    for(const page of pages){
      const reverse='Architecture_Learning-/architecture/'+page+'.html#case-'+id;
      assert.ok(body.includes(reverse),file+' 缺少返回链接 '+reverse);
      pairs++;
    }
  }
}
assert.deepEqual(links.sort(),records.sort(),'正文文件、案例编号或版本用途不一致');
const files=readdirSync(resolve(process.argv[2],'docs/case-reports'))
  .filter(x=>x.endsWith('.html')&&!['architecture-cases.html','index.html'].includes(x));
assert.deepEqual([...new Set(links.map(([,path])=>path))].sort(),files.map(file=>'case-reports/'+file).sort(),'存在未纳入目录的报告');
console.log(`已核验 ${guides.length} 篇导读、${files.length} 个独立页面、${pairs} 处正文至章节反链。`);
