# 记事页交付记录

本轮仅替换 wangyou-story.js 中 journal()，新增独立 journal 模型/UI/样式/试玩。素材复用 bg_task_white、sign_task_zhu、btn_event 以及原纸卷与记事字形。

主线按现有 steps 读取三阶段，历史目标完成、当前目标、采矿数量、修炼进度均从状态派生，不复制任务完成状态，不提前展示未来步骤。分类与选中任务保存在 journalView。支线读取 sideQuests 的 accepted/title/steps/progress/location；当前正式工程没有支线事件，因此不伪造已接任务。独立试玩的“支线交互测试”明确为样例，不新增剧情。

试玩 journal-review.html 使用 wangyou-journal-review-v1 独立存档；顶部阶段按钮仅用于测试。正式记事不含测试推进按钮。

验证：work/test-journal.cjs 遍历30主线阶段、无支线状态；浏览器检查分类、选中、详情返回、主线推进、支线推进及完成、保存刷新、历程/每日弹窗、返回地图、JS错误。test-wangyou-story.cjs 全0—29流程、4兵器分支、前置条件及保存恢复均通过。截图 work/journal-review.png。

参考 https://wiki.biligame.com/yanyu/主线 与现有本地UI原素材。未取得同版记事页完整实机操作录屏，本轮不能宣称已验证逐像素1:1。旧 work/wangyou-story-proof/journal.jpg 是项目截图，不作为原版实机证据。

## 原版参考布局修正

读取用户素材包 11-任务与记事.html 及截图证据/01.jpg。该图明确是TapTap宣传拼图，不是同版APK实机。可观察结构为顶部进行中/已完成、左侧类别、中间折叠任务行、右侧任务/成就/江湖。已移除上一轮自行设计的两栏常驻详情与顶部主线/支线页签，改为该结构；任务行点击展开/收起细节属于据展开标记实现，未获得同版连续操作视频验证。

当前仅有主线与支线数据，因此不伪造原图伙伴任务/地区任务分类内容、任务点数383等账号数据。右侧成就和江湖仍保留原工程入口行为，未假称复刻完整成就系统。

对比页 journal-compare.html 展示原始宣传拼图及当前可交互试玩；明确不同版未核准，非同尺寸实机验收证据。测试 test-journal-layout.cjs 覆盖展开/折叠、进行中/完成、分类、任务状态推进及完成移出、保存刷新、弹窗返回、返回地图及JS错误；test-wangyou-story.cjs全流程回归通过。旧test-journal.cjs针对上一版常驻详情结构，已被新布局测试替代。
