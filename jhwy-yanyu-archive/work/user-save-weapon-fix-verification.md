# 实际存档：伙伴缺少武器类型（2026-12-11）

用户当前存档通过临时只读导出页下载。该页面仅读取本游戏两个存储键，不运行游戏、不迁移或保存。测试全部在隔离浏览器的sessionStorage副本执行。临时页面已关闭并删除。

原始副本：`work/wangyou-user-save-dec11.json`；下载备份：`%USERPROFILE%/Downloads/wangyou-user-save-dec11.json`。两者SHA256相同：`D3315633026F45EFF4A987B28C959CD05D2E38AD563CAB1BDCF8043A0CBF2B6A`。

## 真实根因

step20，主角sword，伙伴苏念雪。伙伴已有equipment/cultivation记录，但没有weapon、skillLevel、training；kungfu三个列表为空。原ui.actor仅在整个伙伴对象不存在时初始化，部分旧记录不会补齐。战斗读取`R.catalog[u.weapon].normal`时u.weapon为undefined。

真实副本在修改前复现相同TypeError，调用栈位于`wangyou-group-battle.js:19`。错误发生在特效加载参数求值，旧加载阶段仍为“人物造型”，所以提示误归类。

## 修改

- 获取已有伙伴时仅补齐缺失的基础字段，苏念雪按原伙伴类型为sword；不修改现有装备、背包、等级、属性、学过的武学及其重数。
- 伙伴入队发放逻辑也补齐缺失类型，避免部分记录产生undefined装备键；原有领取标记仍生效，不再次发装备。
- 开始人物资源加载前验证每名上阵者的招式类型，未知类型明确报告人物名与类型，不把配置错误当作图片加载失败。

## 验证

- `test-user-save-ambush-repro.cjs`：未修改内容的真实存档副本，修复前失败，修复后进入战斗。
- `test-user-save-current-flow.cjs`：真实当前存档→战斗中刷新→实际胜利→送回家→刷新；任务及奖励防重复通过，零页面/资源错误（favicon不计）。未修改角色属性或注入胜利。
- `test-user-save-rescue-flow.cjs`：保持用户人物、装备、武学和养成，只有测试副本任务阶段回退至救人前，完成解救、离洞自动对白、对白中刷新、战斗中刷新、实际胜利和送回家。
- `test-user-save-normalization.cjs`：三位伙伴的部分旧记录均可补齐；已存在的类型、重数、养成和装备不覆盖；重复规范化不重复发放。
- 小环入口、洞口状态测试、三城状态12项回归通过。

仅修改wangyou-story-state.js、wangyou-map-rewards.js、wangyou-group-battle.js。修改前备份：work/before-user-save-weapon-fix/。
