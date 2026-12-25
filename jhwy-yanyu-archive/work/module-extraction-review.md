# 忘忧村完成后的模块抽离清单

日期：2026-12-10。此次仅检查依赖和整理方案，未执行大规模重构。

## 已经独立的部分

| 模块 | 现有文件 | 当前边界 |
|---|---|---|
| 地图绘制、寻路 | demo/wangyou-map-core.js | 不包含任务状态；仍假定36×36地图、64×32投影，接入其他尺寸前需参数化 |
| 对象搜索流程 | demo/wangyou-map-interactions.js | 取消、目标检查和延迟搜索已共用；洞窟敌人表仍与流程在同一文件 |
| 多人队伍与目标 | demo/wangyou-battle-party.js | 独立血量、目标选择、胜败判定 |
| 战斗公式与持续效果 | demo/wangyou-basic-combat.js、wangyou-combat-attributes.js、wangyou-combat-buffs.js、wangyou-combat-procs.js、wangyou-combat-secrets.js | 已从页面拆出，应保留接口和原配置证据，不重写公式 |
| 原剧情数据及进度 | demo/wangyou-village-scenes.js | 剧情定义、逐句续接已独立，实际展示仍在story文件 |
| 功能页 | demo/wangyou-formation-ui.js、wangyou-craft-ui.js、wangyou-journal-ui.js、wangyou-world-map-ui.js | 已有mount式入口，不需要再次整体拆分 |

## 建议逐步抽离

| 顺序 | 模块 | 从哪里提取 | 建议边界与验收 |
|---|---|---|---|
| 1 | 人物动作与资源加载 | wangyou-actor.js、wangyou-npc.js、两个battle文件 | 统一idle/move/attack/react/return及资源加载、取消；保留主角与NPC外观配置差异。先保证四门武学、三伙伴、四敌人的收招回待机，退出/重试不留旧回调 |
| 2 | 战斗调度 | wangyou-battle.js、wangyou-group-battle.js | 统一暂停时钟、行动队列、动作时间点、结束与销毁；现有story.close会调用battle.stop，而战斗又使用host.open/close，迁移时应拆开战斗视图关闭与会话停止，避免相互取消；公式继续调用已有模块，任务奖励仍交调用者。先迁移多人战斗，再迁移切磋，逐场对比而非一次替换 |
| 3 | 对话和提示窗口 | wangyou-story.js的open/close/say/popup/dialogueShell，wangyou.js的toast/dialog | 页面只提供内容与操作，窗口负责层级、焦点、返回和清理。空消息不显示；区分伙伴邀请与布阵的页面标识；不得让关闭任意窗口隐式终止其他任务 |
| 4 | 存档事务与奖励到账 | wangyou-story.js的run/persist，wangyou-story-state.js的load/save，现有map-rewards和reward-inventory | 将“执行→保存→通知界面”做成统一事务；保留现有存档键、版本、装备实例及领取记录。保存失败完整回滚，旧档不重发、随机装备不重抽 |
| 5 | 地图数据与任务适配 | wangyou.js中的cave分支、房屋/NPC/入口配置；map-interactions中的敌人和容器表 | 地图定义提供资源、地点、入口、对象、昼夜规则；主线适配层响应到达/交互/战斗结果。渲染器不判断任务step，任务层不操作Canvas |

## 暂不拆

- 不急着给角色、包裹、武功页更换整个框架。先稳定窗口和存档接口，再逐页迁移。
- 不把忘忧村所有任务条件硬做成“万能事件引擎”。保留已验证的任务顺序和原脚本，待第二张地图出现实际共用需求再提炼。
- 不把战斗公式、概率和表现同时改写。抽离只移动职责，不趁机改平衡数值。

## 每次迁移的最低验收

新档完整0—29主线；村庄与洞窟进出；道路/墙壁点击；伙伴选择；单人与多人战斗归位；剧情及战斗中刷新；购买、采集取消、奖励入包裹；旧档不重复领奖。一次只迁移一个模块，保持原试玩入口可用。
