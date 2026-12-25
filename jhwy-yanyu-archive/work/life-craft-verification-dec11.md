# 生活技艺接通与验收 · 2026-12-11

范围：忘忧村、南阳渡；未推进其他地图或主线。正式存档不清空、不覆盖。

## 实现
- 炼药：原双栏药材选择、六槽炉仓、数量、取回；已成功药方列表、1–99批配料；61条原表配方保留，其中60条符合原通用炉材料过滤。材料种类及整数倍精确匹配，原技能档火候范围、阴阳成败、批量产出/经验；自动入包、成功登记药方。保留旧炉存档兼容。
- 烹饪：南阳渡原灶台(30,19)，原三套灶具骨骼及炒/炖/蒸；自由选type53食材、数量、配比、火候、结果与发现菜谱。36条原配方。错配/错方式无产物，过热才给3899×1；原学习条件保留。忘忧村原图无灶台，未虚构入口；学习烹饪在落霞，未借本轮扩图。
- 钓鱼：共享模块接入两地图水边；原鱼竿/鱼饵、竹竿时间线、原浮子咬钩/拉杆、原默认及南阳芦苇鱼池、经验、磨损。0级允许钓鱼但不获得技艺经验，鱼叟300文学艺。等待、咬钩、满包待收、结果均保存，重复收取拒绝。
- SharedLifeCraft统一生活物品注册和水边检测；已有采集、商店、地图移动不改规则。鱼叟展示名去除原day/night配置前缀。

## 存档与试玩
只读备份work/life-craft-user-save-dec11.json，SHA256 2CCD9F76ACF18DA380F54161E688842F2619B0AB16D8325909A410FB92D8622A。
所有浏览器测试在新建无用户数据的headless Edge内导入副本，用sessionStorage。需要材料/等级的场景从副本派生，不写用户浏览器正式localStorage。
- 正式入口：http://127.0.0.1:4173/jianghu.html
- 独立入口：http://127.0.0.1:4173/life-craft-review.html
独立入口只复制正式存档到当前标签sessionStorage并提供测试材料/等级。三入口均验证正式两份存档字符串逐字不变。

## 已通过
- test-life-alchemy-current：原当前副本接单→选材/取回→真实扇火→中途刷新→成品→药方→交差→刷新防重复。
- test-life-alchemy-general-host：甘草12/当归6，两批止血散真实控火产4，经验、发现药方、刷新不重复。
- test-general-alchemy / boundaries：60配方双批；比例/额外原料；档位边界；99批；包满回滚；开火刷新及体力单次扣；按产量经验。
- test-life-cooking-host：原灶台、自由选青菜、双份真实控火、中途刷新、经验、唯一产出。
- test-cooking-free-selection-ui / fullbag-ui：空已知目录、食材过滤、错方式、成功发现；包满保留完成态，整理后收取一次。
- test-life-fishing-host：鱼叟学习扣款、河边入口、抛竿刷新、咬钩/拉杆、鱼获/经验唯一结算；忘忧共用入口与独立存档。
- test-shared-fishing：0级/未学、工具不足、超时、满包暂存、学习、经验、磨损、阅历、取消、重复收取。
- test-life-review-entry：三试玩入口均不修改正式存档。
- 回归：test-village-services、test-smith-tools-state、test-shared-nyz-gather、test-shared-current。
旧test-jianghu-services.cjs的VM测试环境缺少SharedGathering，未作为通过证据；使用已适配共享模块的上列采集回归。

## 原始依据与明确适配
版本1.125.73676；炼药source/general-report.md、general-evidence.txt；cooking-source/REPORT.md；fishing-validation.md。
玉容丹原表含不符合通用选材过滤的任务/食材，未擅自放宽过滤。
钓鱼原入口事件已确认，原逐格显示条件未恢复；本地入口采用原TMX河流地块与相邻可走格，不声称逐格1:1已核实。
中途刷新暂停恢复、满包暂存、独立试玩材料为网页适配；没有把这些适配说成原客户端行为。未宣称全部窗口已经过同版实机逐像素验证。
