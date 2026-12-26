import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {galaxy} from '../scripts/reading.mjs';

const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
const lessons = JSON.parse(read('content/field-cases.json'));
const reports = JSON.parse(read('content/field-reports.json'));
const search = JSON.parse(read('docs/architecture/search.json'));
const directory = galaxy+'case-reports/';
const index = directory+'index.html';

test('each chapter retains its existing guides and has searchable links to every report version',()=>{
  assert.ok(read('docs/architecture/index.html').includes(`href="${index}"`));
  const chapters = new Set([...Object.keys(lessons),...Object.values(reports).flatMap(r=>r.chapters??[])]);
  const seen = new Set();
  for (const chapter of chapters) {
    const html = read(`docs/architecture/${chapter}.html`);
    const block = html.split('id="field-cases">')[1]?.split('</details>')[0];
    assert.ok(block?.includes(`href="${index}"`),chapter);
    const guides = (lessons[chapter]??[]).map(row=>row.id);
    assert.deepEqual(Array.from(block.matchAll(/architecture-cases\.html#([a-z0-9-]+)"/g),m=>m[1]),guides);
    const extras = Object.keys(reports).filter(key=>reports[key].chapters?.includes(chapter));
    for(const id of [...guides,...extras]){
      const key = 'case-'+id;
      const parts = html.split(`id="${key}"`);
      assert.equal(parts.length,2,`non-unique or missing ${chapter}/${key}`);
      const row = parts[1].split('</li>')[0];
      const target = guides.includes(id) ? directory+'architecture-cases.html' : index;
      assert.ok(row.includes(`href="${target}#${id}"`),key);
      const entries = search.filter(item=>item.url===`${chapter}.html#${key}`);
      assert.equal(entries.length,1,key);
      const publication = reports[id];
      if(!publication) continue;
      seen.add(id);
      assert.ok(entries[0].text.includes(publication.keywords),key);
      assert.ok(publication.reports.length,key);
      for(const {file,status} of publication.reports) {
        assert.ok(row.includes(`href="${directory}${file}"`),file);
        if(status==='mechanism') assert.ok(row.includes('机制专题')&&!row.includes('阅读脱敏报告'));
        if(status==='superseded') assert.ok(row.includes('早期分析'));
      }
    }
  }
  assert.deepEqual([...seen].sort(),Object.keys(reports).sort(),'report without chapter');
});

test('search covers case ID, diagnostic keywords and supplemental reports',()=>{
  for(const [id,terms] of [['reset-request','MasterClear 擦除'],['mt8668-dvr-callback-restart','DVR 同案补充'],['android-lmkd-pressure','PSI 机制专题']]){
    assert.ok(search.some(entry=>entry.url.endsWith('#case-'+id)&&[...terms.split(' '),id].every(term=>(entry.title+' '+entry.text).includes(term))),id);
  }
});
