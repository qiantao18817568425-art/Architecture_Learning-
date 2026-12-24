import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {guides,stages,topics} from '../content/beginner-guides.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const data=JSON.parse(read('content/architecture.json'));
const site=p=>read('docs/architecture/'+p);
const ids=['25','26','27','28'];
test('DDR study track keeps the archived schedule separate from practice chapters',()=>{
  const progress=JSON.parse(read('content/learning-progress.json'));
  const build=JSON.parse(site('build-info.json'));
  assert.equal(build.chapters,data.chapters.length);
  assert.equal(build.courses,progress.legacyArchive.articleCount+progress.lessons.length);
  assert.deepEqual(stages.flatMap(s=>s.ids).filter(id=>ids.includes(id)),ids);
  for(const id of ids){
    assert.ok(topics.some(([, ,links])=>links.includes(id)));
    const c=data.chapters.find(c=>c.id===id);
    assert.equal(createHash('sha256').update(c.markdown).digest('hex'),c.sha256);
    assert.ok(guides[id].exercise);
    assert.ok(site('index.html').includes('href="'+id+'.html"'));
    const page=site(id+'.html');
    assert.ok(page.includes('href="ddr-practice.xlsx" download'));
    assert.ok(!page.includes('class="unresolved-source"'));
    assert.ok(!/T29|T16A|[A-Z]:[\\/]Users|\.log\b|GB\/token × 8/i.test(c.markdown));
    assert.ok(JSON.parse(site('search.json')).some(e=>e.url.startsWith(id+'.html#')&&e.text.includes('DDR')));
    assert.ok(site('diagram-manifest.json').includes('chinese-'+id+'-figure-1'));
    assert.ok(site('diagrams/chinese-'+id+'-figure-1.mmd').length>100);
    for(const day of data.days.filter(x=>x.chapters.split('、').includes(id))){
      assert.ok(page.includes('../index.html#day-'+day.day));
      assert.ok(read('docs/lessons/day-'+day.day+'.html').includes('../architecture/'+id+'.html'));
    }
    assert.ok(data.days.find(x=>x.day===50).chapters.split('、').includes(id));
  }
  assert.equal(readFileSync(new URL('../docs/architecture/ddr-practice.xlsx',import.meta.url)).subarray(0,2).toString(),'PK');
});
test('DDR example reconciles distinct buffers without summing the display twice',()=>{
  const sum=4*1920*1080*2*60+1280*720*4*90+2*1280*1440*4*90+(2560*1440+1920*720)*4*120+1920*1080*4*90+800*480*4*60+1920*1080*1.5*90+1280*720*1.5*45+16e6/8*2;
  assert.equal(sum,6272032000);
  const page=site('27.html');
  for(const v of [sum/1e9,sum/1e9+5.3,6400*32/8000*0.7-sum/1e9-5.3])assert.ok(page.includes(v.toFixed(6)));
});
