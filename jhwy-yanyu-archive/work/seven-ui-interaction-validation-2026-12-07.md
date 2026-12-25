# 七页交互验证（2026-12-07）

保持现有布局，修正点击、选中、人物切换、子页记忆、弹窗和返回层级。

## 已验证
- 角色：人物切换不跳布阵；六装备槽、筛选、卸下/穿戴、空列表；经脉按钮被头像画布挡住的问题已修复。
- 包裹：六分类、物品选中、详情、图标置顶、整理、返回保留选择；领取主线行装自动选中杂项内的行装。
- 武功：类别与人物切换、未习得禁用、招式详情、新武学空列表、修炼后留在原页。
- 布阵：选择阵位、人物入阵、占位互换、下阵和恢复。
- 技艺：十项选择详情、分类切换后保留选中项。
- 记事：当前任务详情、主线追踪提示、分类切换；不再把追踪当作自动寻路。
- 地图：五个地点详情弹窗及返回地图页。
- 正式入口七页逐一打开/返回通过，无控制台错误。

## 依据及范围
视频 https://www.youtube.com/watch?v=Y-bq04jfou8 ：2:02 装备槽；4:07 人物切换；11:02–11:42 包裹排序与置顶；14:01 主线追踪；17:21 武学选择。
卸下装备 https://jingyan.baidu.com/article/d3b74d64d21f725e77e609a6.html
学习武学 https://jingyan.baidu.com/article/da1091fbe03830427949d61a.html
布阵 https://jingyan.baidu.com/article/0bc808fc8a8ee35ad585b90e.html
技艺 https://wiki.biligame.com/yanyu/技艺与秘技
资料包含不同年份/客户端，不能据此声称同版本全量 1:1。当前验证覆盖 Demo 已有新手内容；经脉、完整秘技启用、资质培养、外观收藏等高级系统尚未实现。

## 检查
node --check demo/wangyou-story.js 通过。
node work/test-ui-interactions.cjs 通过：装备隔离、数量守恒、阵位交换与存储。
node work/test-wangyou-story.cjs 通过：0–29 主线状态推进与四武器分支等。
浏览器记录：seven-ui-click-results.json（包含经脉首次失败及修复后通过）；seven-ui-production-click-results.json。
七页独立样例仅在内存内使用预置物品，不改正式存档。主线完整状态回归为自动测试；本轮浏览器验证的是七页交互，没有重新手动走完所有主线战斗。
