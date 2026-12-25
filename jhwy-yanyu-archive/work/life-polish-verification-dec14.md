# 生活技艺收尾验收 — 2026-12-14

## 范围与存档

仅验收忘忧村、南阳渡的生活技艺及共用交互；没有推进其他地图或主线。本轮确认上一轮做菜收尾代码已落盘，直接检查实现并运行新测试，没有为了凑改动重写已通过的逻辑。

当前浏览器没有游戏标签页，因此使用最近一次只读备份（12月11日）的当前试玩层副本 `work/life-polish-active-copy.json`，不能将它表述为12月14日新导出的存档。原始备份 `life-polish-save-dec11.json` SHA256仍为 `37555AADD71D1032EFD99C07A2105A4AD68FF7C5873270753BAEE9A3CF65139E`。

所有测试在独立无头Edge上下文中运行，没有连接用户浏览器，没有重置、覆盖用户正式存档。做菜、钓鱼测试只在派生副本补足材料、设置技能和地点以覆盖目标流程；炼药打工测试导入副本后先断言包裹一致。额外商店、采集回归使用其原有12月11日测试副本。

## 已确认的做菜交互

- 点击包裹食材放入一份，点击灶台食材取回一份，立即保存；选材红叉返回。
- 未开火关闭/刷新保留灶台食材，开始烹饪不会再次扣除。
- 查看菜谱先退回灶台食材；已知菜谱支持份数与材料显示，确认后放入材料。
- 烹饪中选材/查看菜谱显示正在烹饪提示，不静默吞点击。
- 按原始onTouchExit逻辑，主动离开未完成的烹饪消耗食材、终止本锅；意外刷新保留进度。
- 满包完成结果保留，腾空后可领取且仅领取一次。

## 本轮实际执行且退出码为0的测试

| 检查 | 测试文件 | 结果 |
|---|---|---|
| 当前副本做菜：选材、开火前刷新、烹饪中刷新、真实火候、两份成品 | test-life-cooking-host.cjs | 通过，青菜6只扣一次，成品2刷新后仍为2 |
| 当前副本炼药打工：取回/放入、扇火、刷新、药方、交差 | test-life-alchemy-current.cjs | 通过，药品与报酬刷新后不重复 |
| 当前副本钓鱼：学习、抛竿、刷新、拉杆及忘忧村入口 | test-life-fishing-host.cjs | 通过，鱼饵只扣一次、鱼获只加一次 |
| 做菜完整交互、未知配方、满包领取 | test-cooking-polished-ui.cjs / test-cooking-free-selection-ui.cjs / test-cooking-fullbag-ui.cjs | 通过 |
| 做菜纯逻辑与回滚 | test-shared-cooking.cjs | 29项基础检查及追加边界组通过 |
| 炉中材料原子替换、保存失败回滚、钓鱼收杆锁 | test-life-polish-core.cjs | 通过 |
| 普通药方与六组边界 | test-life-alchemy-general-host.cjs / test-general-alchemy-boundaries.cjs | 通过 |
| 钓鱼超时、满包、耐久、经验、重复奖励 | test-shared-fishing.cjs | 通过 |
| 两张地图地点对话入口 | test-life-polish-entry-ui.cjs | 12组通过 |
| 原地图逐格入口规则 | test-fishing-entry-cells.cjs | 3606格及边界通过 |
| 独立试玩不改正式存档 | test-life-review-entry.cjs | 三个入口前后两份正式存档字符串完全一致 |
| 既有商店/采集回归 | test-shared-current.cjs / test-shared-nyz-gather.cjs | 通过 |

主要三项实窗测试使用 `LIFE_SAVE=work/life-polish-active-copy.json`。已查看新生成的做菜主窗、选材、炼药选材、钓鱼结果截图。相关页面测试没有页面脚本错误。

## 原版核对的界限

采用1.125.73676原布局、素材和反汇编证据。钓鱼静态规则为非室内、已学会垂钓、四邻格有负海拔；3606格是静态地图核对，不包含尚未实现的动态水面/遮挡修改。窗口已按原布局细化，但尚非同版实机逐像素比对认证，不能据测试通过宣称视觉全部1:1。

试玩： http://127.0.0.1:4173/life-craft-review.html

正式存档： http://127.0.0.1:4173/jianghu.html
