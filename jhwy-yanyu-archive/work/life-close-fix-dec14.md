# 2026-12-14 选材返回按钮修复

## 根因与修复
`.wy-stage button` 比 `.al-material-close`、`.al-book-close` 优先级高，覆盖 background，导致可点击区域仍在但红叉不可见。旧测试只检查点击成功，没有检查按钮图像，漏检。将两个选择器限定于 `.jh-alchemy`，恢复原红叉图片，不改存档或扣料逻辑。

## 当前副本与小窗口验证
从用户卡住的标签页只读导出 `work/life-current-dec14.json`，派生 `life-current-active-dec14.json`。没有重置或覆盖真实存档。截图大小为646×393。

- `test-life-small-window.cjs`：原样导入当前炉中三种药材；断言返回图片不为none、按钮完整在视口内、中心命中目标，再用鼠标坐标点击。选材返回、药方返回、刷新后保留炉中材料、放入药材、扇火、再次刷新均通过。
- `LIFE_SMALL=1 LIFE_SAVE=work/life-current-active-dec14.json` 下，`test-life-cooking-host.cjs`、`test-life-fishing-host.cjs` 通过。边界夹具只改隔离副本的输入、技能和位置；做菜开火前与开火后刷新、钓鱼刷新与鱼获唯一均通过。
- `test-shared-fishing.cjs` 通过缺少工具/饵、断竿、满包、刷新、重复领取等检查。

## 原交互核对
做菜使用 JHChatCookNew proto22 的 JHChatDepotAndBag：点击逐份存入/取回，关闭材料窗，再从主窗开始烹饪；没有另加确认按钮。证据见 `cooking-source/POLISH-REPORT.md` 与 `alchemy-source/depot-interaction-evidence.txt`。
钓鱼原 `fishing.lua` 仅开始/拉杆和离开按钮、鱼饵数量；`logic-evidence.txt` proto6 PC14/30读取并扣除2115鱼饵，general_diaoyu原事件配置使用2114鱼竿。此普通钓鱼版本没有窗口内换竿换饵入口，不添加猜测的选择器。

截图：`alchemy-close-fixed-646.png`。正式存档未修改。
