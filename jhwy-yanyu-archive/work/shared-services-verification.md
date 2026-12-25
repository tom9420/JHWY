# 忘忧村与南阳渡共用交互修复

## 范围
仅修复已列出的忘忧村和南阳渡功能；未推进其他地图、主线或真实存档。
共享模块：shared-gathering.js（资源/工具/结算）、shared-shop.js（列表/选中/数量/购买）、shared-item-view.js（原装备属性/描述）、shared-exits.js（原地图ani_gateway动画）。预览入口只补齐依赖。

## 存档
从当前浏览器只读导出双地图存档至 work/wangyou-nyz-shared-save-dec11.json；与下载副本 SHA256 相同：37561CCD381D351D8E76B18450FEAB69CDF0F58787E5AF89EA0C357EDB9BB418。
浏览器测试在独立无头 Edge 的 sessionStorage 中运行；真实存档未写入、未重置。

## 修复和来源
- 装备：wapp__excel-5dfb653e。赤铜短剑72攻击84命中，赤铜拳套68/100，赤铜短刀80/68，包铜木棍70/80；原基础松木剑42/80。保留旧库存键与随机装备实例。
- 武馆名称读取规范物品定义，不再使用商品导出编号；修正导出脚本漏武功书表。
- 商店共用原纸卷布局，装备属性、等级、数量、库存、消费显示和购买落包裹；数量支持长按。
- 出口：原ani层点位、pic_gateway原图、纵向0.5、加色混合、线性旋转，仅忘忧和南阳接入。
- 原采集取消立即停止，未完成轮不结算。工具速度4秒徒手/2秒普通/0.5秒优质；普通耐久50（手套40），优质不损耗。
- 原忘忧资源100–102无zs，原引擎没有自然恢复默认周期；南阳按各源zs保留时间余数恢复。
- 木人和药店原脚本/炼药引擎证据见 nyz-daily-original/README.md，出口与采集反汇编见gateway-source。

## 明确差异/边界
按用户此前明确要求，矿点仍保留铁镐门槛。原通用采集实际允许徒手4秒；砍树、采药按原逻辑可徒手，工具加速，不虚构强制门槛。
药炉实现此次药店打工配方和手动扇火，不扩展其他药方、内力催丹或木人奇遇。使用原纸框，但未声称炼药窗口已经过同版实机逐像素比对。

## 验证
- test-shared-current.cjs：当前南阳存档启动、库存不变、武学正确名称、购买入包裹、刷新保留。
- test-shared-daily-ui.cjs：当前存档装备属性、木人中途刷新/重复奖励拒绝、学习炼丹、接单、扇火中刷新、炼成、交差、刷新后无重复入口。
- test-shared-gather-ui.cjs：忘忧三个采集窗口、取消无奖励、刷新、UI预览依赖。
- test-shared-nyz-gather.cjs：原周期资源恢复、立即取消、完整一次采集、刷新防重复。
- test-smith-user-flow.cjs：旧真实副本交矿/锻造中刷新/收取一次/再次交互。
- test-village-services.cjs、test-smith-tools-state.cjs、test-jianghu-daily.cjs、test-jianghu-state-full.cjs：数量/库存/原子性/跨日/冷却/炉失败与修复/主线状态回归。
