# 忘忧村、洞窟共用地图修复验证

日期：2026-12-10

## 根因与修改

1. 地图层02原本是人物下方的装饰层，却同时加入前景遮挡采样。洞窟泥土、木板等因此触发头像。现在按图层拆分：地形与02缓存绘制，head、head_patch、item按深度排在人物前后。
2. 旧绘制把前景先写入整张缓存，又在人物后重画，移动跨深度时透明边缘叠加改变。现在每块前景只绘制一次，并剔除视口外的绘制。
3. 洞窟地面贴花超出地形边缘，形成截图红框中的孤立碎片。贴花以已有地形透明度裁切，不再画到地图空白处。
4. 读取洞窟存档时曾先以村庄默认坐标揭露地图，再恢复保存位置。初始化现从有效保存坐标开始。
5. 厉若海错误请求formation/man/clothes_2（不存在）。改为使用已经存在的原creator-v4/man/clothes_2资源；其他伙伴不变。
6. 领取兵器后的原脚本message被省略，并直接跳角色页。现恢复“先将挑选好的兵器装备上吧！”，返回地图、显示装备任务；未装备时找陈师傅恢复原催促对白。点击任务可打开角色页，装备后推进。

## 模块边界

- demo/wangyou-map-core.js：投影、寻路、物件锚点、地形缓存、前后景划分、绘制。
- demo/wangyou.js：加载忘忧村/洞窟数据，接入共用渲染器；保留人物移动、任务入口及地图界面。
- 原始地图数据、通行格、房屋坐标和掉落规则未更改。裁切的贴花ID作为洞窟参数传入，共用模块不包含任务或伙伴逻辑。

## 原装备引导证据

work/village-original-scripts/wapp__story__event-1e455161.json：AddP领取后message，再open任务1101043。
work/village-original-scripts/wapp__story-133d4244.json：装备任务提示、未装备时陈师傅对白、装备监视条件。

## 已通过

- test-shared-map-renderer.cjs：截图四个坐标保持人物；静止地图区域像素一致；未扩大探索范围时不重建缓存；途中转向连续；刷新恢复位置；村庄屋内头像/外面人物切换。
- test-cave-resource-matrix.cjs：三名伙伴×四种兵器全部进入战斗，资源请求无失败。
- test-weapon-guide.cjs：四种兵器领取原提示、刷新后任务仍在、陈师傅催促、实际装备推进，无重复领兵器。
- test-village-layout-detail.cjs：购买数量、购买到账。
- test-village-runtime-ui.cjs：途中转向、自动入洞、刷新；采集循环/取消/耗尽/刷新；已有免费突破功能回归。
- test-village-target-search.cjs：平地和水井分别搜索、领取防重复、刷新、屋内遮挡与走出恢复。

- test-village-journey.cjs：新存档0—29阶段完整通关，多个阶段刷新续接，最终奖励和存档通过。
- test-cave-scene-resume.cjs：救小环对白中刷新恢复相同行，完成后不重复。
- test-cave-rewards-ui.cjs：九处容器、领取数量、原图资源、旧领取记录及刷新防重复通过。
- test-cave-battle-resume.cjs：战斗中刷新不提前结算，恢复完整敌人阵容。

## 试玩

继续存档：http://127.0.0.1:4173/wangyou.html
独立新档：http://127.0.0.1:4173/wangyou.html?playtest=new
