# 后续三图无头 UI 回归（最终）

测试入口 `http://127.0.0.1:4173/jianghu.html`，Playwright / headless Edge。未使用用户浏览器。

最终完整单次运行已通过（487次交互观察）：从旧忘忧村 step 29 实际操作生成的基准档新 clone，连续到给裘啸天《金匮要略》并 `journey.done=true`。普通 UI 点击、真实地图寻路，不改角色属性，不跳剧情节点，不使用 DOM click 绕过。战斗模块由测试显式判胜按钮替代，**这是剧情界面/路径测试，不是实际战斗通关**。两个剧情等待由测试时钟前移，采集则真实等待计时器。

证据：`test-jianghu-ui-journey.cjs`、`jianghu-ui-journey-results.json`、`jianghu-ui-journey.png`。

通过项：
- 关闭对话再续接保留游标；刷新页面后再续接保留游标。
- 南阳渡、地牢、洛阳、落霞镇真实移动；守卫与钥匙开门、狗洞搜索与内部落点、尸体耳环、落霞夜间棺木搜索、救九儿、张雄搜尸正常推进。
- 桐树实际采集、杂货铺实际购买铁锹、木墩普通点击劈柴、夜间火攻。
- 全流程零 pageerror，零资源 404。
- 独立洞窟回归从完成档真实行走进入三个南阳洞窟，洞窟2正常退出回洞窟1再回南阳。证据 `test-jianghu-ui-exits.cjs`、`jianghu-ui-exits-results.json`。
- 结局刷新并重新继续，背包与铜钱不重复增加。
- 专用状态测试 `node work/test-jianghu-state-full.cjs`：PASS 12；完整图361步、10战、2等待（状态层模拟胜利）。

本轮发现并由父代理修复：木墩长选项遮挡、洞窟2返回 flag 入口坐标不匹配。两项最终回归通过。早期分段与阻塞记录保留用于追溯，但最终完整结果不含绕过。

最终集成附加验证：
- 野怪真实行走自动触发；刷新后编队/attempt不变，重新迎战不再次扣6体力；胜利结算后刷新不重复物品/铜钱。见 `jianghu-ui-wild-results.json`。战斗仍使用显式判胜stub。
- 发现新clone残留旧`villageScene`会拦截菜单导航、打开旧忘忧对白。仅在`JianghuState.create/load`清除新江湖对象中的该字段；专用测试确认旧base和旧存储原文不变，当前journey对话不受影响。未清除未经证实的其他字段。
- 修复后普通点击记事：当前1201280档能展开进行中与已完成主线；终点档进行中为空，已完成后续主线可展开。见 `jianghu-ui-journal-active-results.json`、`jianghu-ui-journal-final-results.json`。均无控制台错误或404。
- 最新整段终点刷新明确核对bag/gold/journey.claimed不变，见主流程结果中的`final-refresh-reward-once`。
