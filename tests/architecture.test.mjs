import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('all 25 Chinese and 17 original chapters have full text and beginner guides',()=>{
 const data=JSON.parse(read('content/architecture.json'));
 assert.equal(data.chapters.length,25);assert.equal(data.originals.length,17);
 for(const item of [...data.chapters,...data.originals]){
  const html=read(`docs/architecture/${item.edition==='original'?'original-':''}${item.id}.html`);
  assert.ok(html.includes('新手导读'));assert.ok(html.includes('项目练习'));assert.ok(html.includes('本章目录'));
  const sourceHeadings=item.markdown.match(/^#{1,6}\s/gm)||[];
  const body=html.split('<article id="chapter-text">')[1].split('</article>')[0];
  assert.ok((body.match(/<h[1-6] id=/g)||[]).length>=sourceHeadings.length,`all source headings present: ${item.edition} ${item.id}`);
 }
});
test('course archive preserves legacy articles and adds new courses with stable destinations',()=>{
 const before=read('content/course-archive.html'),after=read('docs/index.html');
 const articles=s=>s.replace(/\r/g,'').match(/<article>[\s\S]*?<\/article>/g);
 const progress=JSON.parse(read('content/learning-progress.json'));
 assert.deepEqual(articles(after).slice(0,articles(before).length),articles(before),'all legacy articles preserved');assert.equal(articles(after).length,articles(before).length+progress.lessons.length);
 for(let n=1;n<=JSON.parse(read('content/learning-progress.json')).lastPublishedDay;n++)assert.ok(after.includes(`id="day-${n}"`));
 assert.ok(after.includes('architecture/index.html'));assert.ok(after.includes('完整架构实践知识库'));
});
test('curriculum offers progression, comparisons, examples and full text search',()=>{
 const home=read('docs/architecture/index.html');
 for(const text of ['学习路线','第一阶段','第六阶段','平台对比','真实项目','树状目录','全文搜索'])assert.ok(home.includes(text),text);
 const index=JSON.parse(read('docs/architecture/search.json'));
 assert.ok(index.length>200);assert.ok(index.some(x=>x.text.includes('camerahalserver')));
 assert.ok(existsSync(new URL('../docs/architecture/original-11.html',import.meta.url)));
});
test('full text search includes interface names inside code blocks and beginner explanations',()=>{
 const index=JSON.parse(read('docs/architecture/search.json'));
 assert.ok(index.some(x=>x.url.startsWith('06.html#')&&x.text.includes('dequeueBuffer')),'code-block API is searchable');
 assert.ok(index.some(x=>x.url==='02.html#beginner-guide'&&x.text.includes('物理 CPU')),'beginner guide is searchable');
});

test('Day35 through Day60 contribute reusable knowledge and reverse links to architecture chapters',()=>{
 const data=JSON.parse(read('content/architecture.json'));
 const mapped=data.days.filter(x=>x.day>=35&&x.day<=60);
 assert.deepEqual(mapped.map(x=>x.day),[35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60]);
 assert.equal(new Set(data.days.map(x=>x.day)).size,data.days.length,'course mappings must stay unique');

 const expectations=[
  ['12.html',['Day 35','Day 36','Day 37','音频焦点、路由、DSP 与功放的分层完成语义']],
  ['14.html',['Day 38','Day 39','Day 59','STR 运行周期判别与显示恢复屏障','Day 47','Day 48','STR / Resume 的屏障、代际与恢复预算','OTA 版本合同、安装状态机与跨域提交']],
  ['11.html',['Day 40','Day 59','STR 后黑屏的四层定位合同','显示首帧不能由服务 Ready 或图层 submit 代替']],
  ['02.html',['Day 41','Day 42','Day 52','Day 58','Day 60','跨域恢复故障域与事务权威','VM Reset 的故障域、重建顺序与升级边界','模块分层、权威状态与恢复责任','域控制器系统边界与六视图方案包']],
  ['05.html',['Day 60','ACK、执行读回与未知终态的接口合同']],
  ['13.html',['Day 43','Day 44','Day 46','Ethernet / SOME-IP 的链路、服务、会话与数据新鲜度','DoIP Routing Activation']],
  ['15.html',['Day 45','Day 46','Health signal → event → qualification → DTC → snapshot → storage → tester','健康事件—DTC 证据合同','DoIP ACK 只证明诊断消息被 DoIP 节点接受处理']],
  ['19.html',['Day 49','Day 50','共享缓冲、DMA/IOMMU 与资源生命周期合同','GPU、DDR 带宽预算、拥塞与帧截止期合同','ProducerWriting','Quarantined','avg_bw','peak_bw','FrameTimeline','PSI']],
  ['20.html',['Day 60','跨域恢复事务的证据与代际合同','Day 59','STR 黑屏的跨域关联键与最早断点','Day 51','Day 52','Day 53','Day 54','Day 55','Day 56','Day 57','Day 58','跨域架构评审决议与业务完成阶梯','域控制器六流接口与分段预算合同','需求分解、场景边界与系统级验收合同','可观测性与证据合同','评审基线、发现项与证据准入','变更影响、风险关闭与发布门禁','business accepted','generation','TBD']],
  ['23.html',['Day 60','A/B 恢复方案的硬门槛与关闭','Day 59','STR 后黑屏的差分验证与关闭判据','Day 51','Day 52','Day 53','Day 54','Day 55—56','Day 57','Day 58','系统方案 V1 的需求—预算—验证闭环','跨域评审发现项的验证与处置','需求—场景—验收—证据追踪矩阵','可观测性—验证证据闭环','评审与发布证据门禁','verification','validation','traceability']]
 ];
 for(const [page,texts] of expectations){
  const html=read(`docs/architecture/${page}`);
  for(const text of texts)assert.ok(html.includes(text),`${page} contains ${text}`);
 }

 const search=JSON.parse(read('docs/architecture/search.json'));
 assert.ok(search.some(x=>x.url.startsWith('15.html#')&&x.text.includes('EventID')&&x.text.includes('tester')),'integrated diagnostic contract is searchable');
 assert.ok(search.some(x=>x.url.startsWith('19.html#')&&x.text.includes('IOMMU')&&x.text.includes('quarantine')),'shared-resource lifecycle contract is searchable');
 assert.ok(search.some(x=>x.url.startsWith('19.html#')&&x.text.includes('FrameTimeline')&&x.text.includes('PSI')),'performance evidence contract is searchable');
 assert.ok(search.some(x=>x.url.startsWith('20.html#')&&x.text.includes('Day 57')&&x.text.includes('决议')),'Day57 decision contract is searchable');
 assert.ok(search.some(x=>x.url.startsWith('02.html#')&&x.text.includes('Day 58')&&x.text.includes('六视图')),'Day58 system package is searchable');
 assert.ok(search.some(x=>x.url.startsWith('20.html#')&&x.text.includes('Day 58')&&x.text.includes('分段预算')),'Day58 six-flow contract is searchable');
 assert.ok(search.some(x=>x.url.startsWith('11.html#')&&x.text.includes('Day 59')&&x.text.includes('四层')),'Day59 display fault method is searchable');
 assert.ok(search.some(x=>x.url.startsWith('23.html#')&&x.text.includes('Day 60')&&x.text.includes('硬门槛')),'Day60 recovery review is searchable');
});

test('knowledge home exposes the latest course integration entry',()=>{
 const home=read('docs/architecture/index.html');
 assert.ok(home.includes('Day 35—60 课程知识沉淀'));
 assert.ok(home.includes('23.html#ab-恢复方案的硬门槛与关闭'));
});


test('three architecture originals are visible before redraws, indexed and linked at full resolution',async()=>{
 const {createHash}=await import('node:crypto');
 const assets=JSON.parse(read('content/diagram-redraws.json')), search=JSON.parse(read('docs/architecture/search.json'));
 assert.ok(read('docs/index.html').includes('architecture/index.html#originals'));
 for(const [id,label] of [['communications','系统通讯架构'],['deployment','系统整体架构'],['android-layers','安卓架构']]){
  const entry=assets.find(d=>d.id===id);
  for(const file of ['index','diagrams']){
   const gallery=read('docs/architecture/'+file+'.html').split('id="originals"')[1]?.split('</section>')[0];
   assert.ok(gallery?.includes('href="'+entry.assets[0]+'"') && gallery.includes('src="'+entry.assets[0]+'"') && gallery.includes('href="01.html#'+id+'-chinese"'),file+' '+label);
  }
  assert.ok(search.some(hit=>hit.url==='01.html#'+id+'-chinese' && hit.title.includes(label)));
  assert.ok(read('README.md').includes('docs/architecture/'+entry.assets[0]));
  for(const [i,edition] of ['chinese','original'].entries()){
   const src=entry.assets[i],page=read('docs/architecture/'+(i?'original-':'')+'01.html');
   const figure=page.split('id="'+id+'-'+edition+'"')[1].split('</figure>')[0];
   const beforeRedraw=figure.split('<details')[0];
   assert.ok(beforeRedraw.includes('src="'+src+'"') && beforeRedraw.includes('href="'+src+'"') && beforeRedraw.includes(label),edition+' '+label);
   assert.equal(figure.split('src="'+src+'"').length-1,1);
   assert.ok(figure.includes('class="mermaid"'));
   const data=readFileSync(new URL('../docs/architecture/'+src,import.meta.url));
   assert.equal(createHash('sha256').update(data).digest('hex'),entry.sourceImageSha256);
  }
 }
});

test('camera source, revision archive and both OTA chapters have usable destinations',()=>{
 const material='docs/architecture/materials/';
 const image=file=>readFileSync(new URL('../'+material+file,import.meta.url));
 assert.deepEqual(image('camera-physical-topology-confirmed.jpg'),image('SRC0049.jpg'));
 assert.ok(read('docs/architecture/source-SRC0005.html').includes('src="materials/SRC0049.jpg"'));
 for(const prefix of ['','original-']){
  const page=read('docs/architecture/'+prefix+'14.html');
  assert.ok(page.includes('Architecture_Learning-/index.html#day-33'));
  assert.doesNotMatch(page,/github\.io\/Codex\//);
 }
 const revision=read(material+'SRC0369.md');
 assert.equal((revision.match(/architecture\/original-\d+\.html/g)||[]).length,8);
 for(const source of ['0040','0349'])assert.ok(read('docs/architecture/source-SRC0362.html').includes('source-SRC'+source+'.html'));
});
