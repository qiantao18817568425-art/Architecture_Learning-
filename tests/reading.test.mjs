import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {cjkStrong,flow} from '../scripts/reading.mjs';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
test('CJK labels render without touching code or attributes',()=>{
  const untouched='<code>**例：**</code><a title="**例：**">链接</a>';
  assert.equal(cjkStrong(untouched+'**例：**值'),untouched+'<strong>例：</strong>值');
  for(const dir of ['lessons','architecture']){
    for(const file of readdirSync(new URL('../docs/'+dir+'/',import.meta.url)).filter(f=>dir==='lessons'||/^\d\d\.html$/.test(f))){
      assert.doesNotMatch(read('docs/'+dir+'/'+file).replace(/<(pre|code)\b[^>]*>[\s\S]*?<\/\1>/gi,''),/\*\*/,file);
    }
  }
});
test('paired chapter navigation including Day 41 and FLOW-38',()=>{
  const archive=read('docs/index.html');
  for(const row of JSON.parse(read('content/architecture.json')).days){
    const id='day-'+row.day;
    const part=archive.split('id="'+id+'"')[1].split('<article>')[0];
    for(const chapter of row.chapters.split('、')){
      const path='architecture/'+chapter+'.html';
      assert.ok(part.includes('href="'+path+'"'),id+path);
      assert.ok(read('docs/'+path).includes('../index.html#'+id));
      if(row.day>36)assert.ok(read('docs/lessons/'+id+'.html').includes('../'+path));
    }
  }
  for(const id of ['day-59','week-18-sunday'])assert.ok(read('docs/lessons/'+id+'.html').includes(flow));
  const section=read('docs/architecture/14.html').split('id="业务流程-flow-38"')[1].split('<h2')[0];
  for(const label of ['Host','TBox','Suspend Transition','待','day-59.html','week-18-sunday.html'])assert.ok(section.includes(label));
  assert.doesNotMatch(section,/PowerManager\/fb_powerMgr|会话 Ready\?/);
  assert.match(read('docs/architecture/12.html'),/BluetoothHeadset/);
});