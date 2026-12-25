> 后续更正：本文中小环全身站姿与跟随显示已撤回。以 `xiaohuan-three-stages-validation.md` 的实机与原配置核对结果为准；双人招式栏和任务测试记录仍有效。

# 双人招式栏、小环和伏击衔接验证（2026-12-10）

## 本次修改
- 群体战斗按实际出战成员建立招式栏。每人独立真气、冷却、待发和取消；未选中的伙伴不再自动使用真气招式。自动战斗仍遵循已有等级限制。
- 小环使用 NPC 30030 的原始五官字段和女性服装 206，接入地图骨骼显示。营救前在洞内，营救后同行，送回后留在民居；原有对话入口保留。
- 村庄地图原始对象 452 的 `wyc_YuDi` 事件位于 (5,22)。任务追踪、到达触发和对话新入口统一到该格；旧 (5,21) 存档对话与结算继续兼容。路上的三名贼人使用已有原始 NPC 配置显示，胜利后消失。
- 修复骨骼播放器提前清理非循环攻击轨道的问题。带 hold 的招式保持末帧至归位动作接管，避免陈元封普通攻击期间轨道为空。

## 来源
- `work/whale-probe/tables/wapp__excel-19a69087.json`：NPC 30030 外观。
- `work/export-xiaohuan.py`：读取原表，按女性发型表映射发型 41 与前发 7。
- `demo/assets/wangyou/npc/xiaohuan/profile.json`：导出的外观字段。
- `work/fetch-xiaohuan.py`：仅提取已记录官方包 1.125.73676 的服装 206 图集与贴图；没有安装或执行客户端。
- `demo/assets/wangyou/map.json` 对象 452；`work/village-original-scripts/wapp__story__event-4b92a7fe.json`：伏击条件、三人组合、胜负分支。
- 本次以原始配置校验，不将已有不同来源素材认定为已完成同版逐像素实机对比。

## 验证结果
全部以下检查已通过：
- `test-two-skill-panels.cjs`：修改前稳定复现仅一个栏；修改后分别待发、取消、手动施放、扣气、冷却与仪表同步。该隔离测试将初始真气提高、攻击降低，以覆盖双方施放；没有改动产品公式或存档。
- `test-cave-resource-matrix.cjs`：三名伙伴 × 四种基础武器，12 种组合资源载入和双栏显示。
- `test-rescue-party-flow.cjs`：解救中刷新 → 离洞 → 点击家门自然行走途中拦截 → 伏击对话中刷新 → 战胜 → 送回对话中刷新 → 完成；背包和铜钱无重复增加。普通新手战斗可能在攒够真气前结束，因此独立手动施放另由上述受控测试覆盖。
- `test-rescue-entry-regressions.cjs`：初始村庄与送回后的小环均能点击；伙伴下阵时仅有主角栏。
- `test-rescue-idempotency.cjs`：原始坐标与旧对话坐标均可续接；伏击胜利、送回家不能重复结算。
- `test-cave-scene-resume.cjs`、`test-cave-battle-resume.cjs`：剧情精确续句、战斗刷新无提前结算。
- `test-battle-return-layout.cjs`：6 次真实出招/归位循环、5 个单位均有有效动画轨道，两种窗口尺寸下保持 1138×640 画布。
- `test-map-toast-clicks.cjs`、`test-shared-map-renderer.cjs`：空提示黑框、墙壁点击、不可达道路提示、平滑转向、遮挡、静止闪烁、刷新恢复均通过。
- `test-cave-original-rules.cjs`、`test-cave-loss-migration.cjs`、`test-cave-equipment.cjs`：容器、旧档迁移、装备随机属性及防重复奖励通过。
- `test-village-journey.cjs`：新档从步骤 0 实际点击通关至 29，含采矿、锻造、领取行装及刷新。结算：铜钱 320、锻造铜剑 1、书信 1、跌打药 5、火折子 3；无页面运行异常。

## 截图与试玩
- `xiaohuan-cave-visible.png`：洞中小环。
- `xiaohuan-ambush-visible.png`：路上拦截。
- `two-person-skills.png`：双人招式栏。
- `two-person-manual-cooldowns.png`：两人分别施放后独立冷却。
- 试玩：http://127.0.0.1:4173/wangyou.html?playtest=1&rev=rescue-party-20261210

没有清空用户存档，没有修改其他地图，没有进行大规模模块重构。
