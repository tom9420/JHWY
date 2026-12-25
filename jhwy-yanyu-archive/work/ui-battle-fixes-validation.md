# 伙伴提示、地图点击及战斗归位修复

日期：2026-12-10

## 修改与依据

- 空黑框：wangyou-story的run调用toast时，剧情事件会返回空message；wy-toast仍被添加visible，留下带边框背景。toast现在忽略空白、null及undefined并清理旧显示，CSS同时隐藏空节点。
- 地图点击：Canvas鼠标/触摸点击先检查原通行格；非道路直接忽略，合法通行格再寻路。任务或键盘调用go仍保留原失败提示；不可达道路提示保持。
- 卡姿势：多人move归位回调先stopMoving把walking改为false，随后update(false)无法进入move_down→idle。归位现在让update执行状态转换；接近目标时仍交给攻击动画，不覆盖出招。
- 尺寸：原BattleScreen.lua根布局1138×640。移除75%宽限制，两个战斗入口画布统一1138×640；原动作坐标以等比变换映射，未横向拉伸人物。
- 不改伤害公式、任务奖励、地图数据和其他功能页。

## 已验证

- test-map-toast-clicks.cjs：真实伙伴选择流程无空提示黑框；实际点击墙壁无提示；村庄(26,18)不可达道路仍提示；刷新清除临时提示。
- test-battle-return-layout.cjs：六次实际出招归位，覆盖英雄、伙伴及三敌人，归位后没有残留后退循环；1280×800与678×390视口下战斗面板与地图舞台同尺寸，内部画布1138×640。
- test-shared-map-renderer.cjs：空地/屋顶遮挡、像素稳定、移动改向、缓存及刷新通过。
- test-cave-battle-resume.cjs与test-cave-scene-resume.cjs：战斗、救人对白中刷新续接通过。
- test-combat-four-victories.cjs：拳、剑、刀、棍四种普通属性切磋均实际获胜、完成结算，无页面错误。

- test-village-journey.cjs：完整新存档0—29阶段通过，含多阶段刷新、洞窟救人、伏击、采矿、锻造和最终奖励检查。最终铜钱320，主线29，刷新保持。

截图：work/partner-no-empty-toast.png、work/battle-full-width.png。
模块审查：work/module-extraction-review.md。只整理清单，未大规模重构。
