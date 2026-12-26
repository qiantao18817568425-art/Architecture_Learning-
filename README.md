# 座舱架构实践与座舱架构学习

本仓库提供两个可以分别打开的阅读入口：**座舱架构实践**侧重项目架构、模块职责和工程问题分析；**座舱架构学习**专指每周及每天的专题学习内容，包括每日课程、学习任务和每周复盘。另有独立的**座舱知识银河**，把这些公开内容组织成可交互的关系图。

## 从现场问题读架构

[按分类或关键词查找脱敏报告与机制专题](https://qiantao18817568425-art.github.io/Cockpit_Knowledge_Galaxy/case-reports/index.html) · [座舱架构实践全文检索](https://qiantao18817568425-art.github.io/Architecture_Learning-/architecture/index.html)

在架构实践搜索案例编号、故障现象或日志关键词，如 `MasterClear 擦除`。搜索结果定位到本章对应条目。点标题查看导读或分类信息，点“脱敏报告全文”阅读独立正文。早期分析和同案补充分开标注，机制专题单列。

[仪表有背光为何仍黑屏](https://qiantao18817568425-art.github.io/Cockpit_Knowledge_Galaxy/case-reports/mt8668-cluster-video.html) · [对照四个架构环节](https://qiantao18817568425-art.github.io/Cockpit_Knowledge_Galaxy/case-reports/architecture-cases.html#cluster-video)

[按链路查阅 42 个案例与方法](https://qiantao18817568425-art.github.io/Cockpit_Knowledge_Galaxy/case-reports/architecture-cases.html)。54 条来源记录对应 52 个不同的内容指纹，同一内容的多种用途保留各自引用。可搜索“仪表上电黑屏”“解锁黑屏”“ICC升级”“Keyguard”等词进入对应链路，再从案例回到架构章节。案例保留来源指纹和验证边界，原始全文与日志留在本地。

## DDR 带宽专题

计算篇依次学习 [25 单帧与步长](https://qiantao18817568425-art.github.io/Architecture_Learning-/architecture/25.html)、[26 相机与多屏](https://qiantao18817568425-art.github.io/Architecture_Learning-/architecture/26.html)、[27 整机与选型](https://qiantao18817568425-art.github.io/Architecture_Learning-/architecture/27.html)。优化篇见 [28 优化与实测](https://qiantao18817568425-art.github.io/Architecture_Learning-/architecture/28.html)。[下载可改参数的计算表](https://qiantao18817568425-art.github.io/Architecture_Learning-/architecture/ddr-practice.xlsx)。算例为教学假设，专题不占用普通 Day。

## 在线阅读入口

| 内容 | 在线地址 | 主要内容 |
| --- | --- | --- |
| **1、座舱架构实践** | [打开座舱架构实践](https://qiantao18817568425-art.github.io/Architecture_Learning-/architecture/index.html) | 项目架构、模块职责、业务链路及工程问题分析。 |
| **2、座舱架构学习** | [打开座舱架构学习](https://qiantao18817568425-art.github.io/Architecture_Learning-/) | 每天的专题课程与学习任务，以及每周专题学习和复盘。 |
| **3、座舱知识银河** | [打开 3D 关系图](https://qiantao18817568425-art.github.io/Cockpit_Knowledge_Galaxy/) | 搜索主题、点击节点切换中心，并跳转到架构正文或课程。 |
| **4、答卷提交与批改** | [打开答卷中心](https://qiantao18817568425-art.github.io/Architecture_Learning-/answers/index.html) | 每课上传文字或附件、查看答卷、补交和批改记录。 |

## 三张架构原图

点击图片查看原尺寸，也可[进入架构实践对照原图与重绘图](https://qiantao18817568425-art.github.io/Architecture_Learning-/architecture/index.html#originals)。

| 系统通讯架构 | 系统整体架构 | 安卓架构 |
| --- | --- | --- |
| [![系统通讯架构](docs/architecture/assets/03.jpg)](https://qiantao18817568425-art.github.io/Architecture_Learning-/architecture/assets/03.jpg) | [![系统整体架构](docs/architecture/assets/02.jpg)](https://qiantao18817568425-art.github.io/Architecture_Learning-/architecture/assets/02.jpg) | [![安卓架构](docs/architecture/assets/01.jpg)](https://qiantao18817568425-art.github.io/Architecture_Learning-/architecture/assets/01.jpg) |

仓库已转为公开，GitHub Pages 已启用，发布目录为 `main` 分支的 `docs`。两个网站现已公开发布，手机、其他电脑及任何读者均可直接阅读，无需 GitHub 登录或接受协作者邀请。

**发布状态（2026-09-21）：GitHub Pages 构建与部署成功，两个首页及抽查的章节、样式和脚本文件已通过未登录访问检查。**

## 1、座舱架构实践

围绕“模块在哪里运行、负责什么、如何通信、怎样验证业务完成”组织项目材料。包含整机与虚拟化、Android、SOS / Yocto、MCU、TBox、车辆服务、显示与 Camera、音频、通信、启动与休眠唤醒、升级和诊断等主题。

提供 29 个中文版章节、六阶段学习路线、树状目录、全文检索和并排对比。

推荐先按六阶段路线建立整机认识，再按模块或业务链路查阅；分析问题时结合来源材料、日志和验证记录判断，区分资料事实、教学推演与实机结论。

## 2、座舱架构学习

这里的“学习”是指**每周及每天的专题学习内容**，对应“智能座舱架构师成长计划 V2.0”课程档案。

- **每天专题（Day）**：按专题阅读课程正文、参考文章与视频，完成对应任务和练习。
- **每周专题与复盘（Week）**：回顾当周主题，梳理知识关联、问题和学习总结。
- **学习进度与历史归档**：课程发布和评审状态以[学习进度台账](content/learning-progress.json)为准。可从 [Day 59：STR 后黑屏根因分析](https://qiantao18817568425-art.github.io/Architecture_Learning-/lessons/day-59.html) 或 [Week 18 综合复盘](https://qiantao18817568425-art.github.io/Architecture_Learning-/lessons/week-18-sunday.html)进入近期内容；[Day 41：Hypervisor / VM Reset I](https://qiantao18817568425-art.github.io/Architecture_Learning-/lessons/day-41.html)仍可回看。

每天北京时间 20:00 按学习台账继续准备课程、复盘和 GitHub 同步，直至结业。目标、每日节奏、作答评审和结业门槛见 [学习总控](LEARNING_CONTROL.md)。材料已发布不等于学习者已经掌握，具体评审状态以学习进度台账为准。星期优先：周一至周四推进新课，周五反思总结，周六巩固与综合题，周日综合复盘和方案整合；周五至周日不推进普通 Day。

课程维护：既有 Day 1—36 正文保存在 `content/course-archive.html`，新增课程在 `content/lessons/`，发布与评审状态在 `content/learning-progress.json`。运行 `npm run build:courses` 生成归档与独立课页，运行 `npm run test:courses` 检查正文保留、锚点及重复构建；完整知识库构建也会调用同一课程生成器。

推荐按 Day 顺序持续学习，结合 Week 内容复盘；需要理解专题在项目中的具体实现时，再打开“座舱架构实践”查阅相应模块与链路。

## 3、座舱知识银河

[座舱知识银河](https://github.com/qiantao18817568425-art/Cockpit_Knowledge_Galaxy)提供架构章节、课程、复盘、案例和脱敏报告的关系图。点击节点可以切换图谱中心、查看证据边界并打开关联原文。主题连线用于知识导航，故障因果和实际连接须回到对应版本的证据核实。

每周同步沿用同一案例编号。在 `content/field-cases.json` 维护章节问题和导读，在 `content/field-reports.json` 登记独立正文的文件名、版本用途和检索词。已有导读的正文自动继承章节。未设导读的独立报告和机制专题需要填写标题及章节号。两库完成构建后，在本仓库执行 `npm test`，再用 `node scripts/verify-field-reports.mjs ../Cockpit_Knowledge_Galaxy` 对照同批次的知识银河检出目录，核验导读、分类锚点、报告版本和章节反链。

图谱仓库通过 GitHub Actions 在北京时间 20:45 和次日 09:35 检查本仓库公开内容，变更后自动更新图谱索引。更新并非实时，实际收录数量以图谱页面显示为准。

## 提交答卷

每个历史与新增 Day / Week 正文末尾都有“上传／提交答卷”。登录 GitHub 后填写文字或拖入附件，点击 Submit new issue 即保存到 GitHub。每天 20:00 **先扫描新答卷并批改，再按星期安排任务**；没有新答卷直接继续。编辑原答卷或在原答卷下用 `[补交]` 开头评论会重新批改，旧版本保留。

答卷、附件与批改公开可见。附件原件保存在 GitHub 附件服务；每日将正文、补交、附件链接和批改同步归档到仓库。详细操作与异常处理见 [答卷使用说明](ANSWER_WORKFLOW.md)。定时执行依赖本机 Codex 保持运行。


### 从章节查回现场证据

章节中的「从现场问题理解本章」可按案例锚点直接打开。问题、观察路径、证据边界与复核动作一同参与搜索。按同案标题核对主文及补充版本，原始材料不进入学习库。跨库发布前执行 `node scripts/verify-field-reports.mjs ../Cockpit_Knowledge_Galaxy` 核对正反向入口。
