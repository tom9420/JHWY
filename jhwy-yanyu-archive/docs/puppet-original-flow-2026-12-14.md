# 傀儡完整原流程核证（1.125.73676）

本轮仅研究原始脚本，不改生产代码或真实存档。此前缺失的完整 handler 已找到。新增原包 `assets/src_whale64/wapp__manager.whale` 从官方同版 APK 按索引范围提取，SHA256 `5d736c64e324d28a742539bef2dcdb879d22eacd1e7f9343d528f59d31a1800b`。解码全文与相关 handler 在 `work/puppet-original/`。

## 入口与放置

原版没有资源窗中的傀儡选择器。`wapp__module__bag-45bef1ac` proto34 指令745–764：选中背包 type=38 的物品后，首操作 `setFunc1('onRobot')`，第二操作 `setFunc2('onRemove')`，第三操作为空。`btn_onRobot` 原文是「放 置」。

proto52 是完整 `onRobot`，仅127条指令：

1. 读取选中背包物品ID与颜色、玩家当前mapId/mapPos，以 `getEncryptMap(mapId):getKuangPos(x,y)` 精确查找当前位置资源点。
2. 没有资源点：`error_nil_kuang`「此处没有资源点」。
3. 已有 getRobot()>0：`error_roboted`「此处已经放置了其他傀儡」。
4. 特殊8447仅sign10，8448仅sign11/12，8449仅sign13；不符：`error_roboted_signE`「此傀儡无法收获该资源」。普通傀儡没有额外类型、等级、数量上限或容量门槛。
5. `removeItem(id,1,color)`，`setRobot(id)`，`onTouchExit()`关闭背包，发出ResChange与MapPos事件。
6. 执行 `set_kuilei` 事件，无事前确认。完整事件为 `wapp__story__event-608019b9`，重建于 `work/puppet-original/set_kuilei.json`：chat `[0,"你开始在该资源点上启动了一个傀儡...2"]`，message「傀儡人已经开始工作了」，stop。尾部`...2`是已确证的点动画控制：statements-50030394 proto3去除末4字节并设m_dot=2；proto5以0.3秒间隔调用proto4，每轮显示0→5个「 .」，循环两轮后自动继续。数字2不显示，正文先显示「你开始在该资源点上启动了一个傀儡」。

放置handler不重置资源库存，不先进行收益收取，也没有打开独立选择道具面板。

## 点击与回收

完整调用链：`main-50d02a4e` proto152 `onClickRobot` → `manager-5e73f9bb` proto25 `genRobotFile` → `task-654105e6` `JHRobotFile.createRobotFile`。

`task-654105e6` proto3 `execute` 使用共用chat的 `setSay`：标题为傀儡物品name，正文 `desc_robot`「这是一个傀儡机关人，目前正在辛勤的采集资源。」。`setBtns`只有一个按钮 `robot_back`「收回傀儡」。没有效率、库存、冷却倒计时、收取按钮或独立收益窗。

该按钮绑定proto2回收：普通严格超过3600秒，8447–8449严格超过86400秒。未满足则toast「傀儡放置一小时后才能收回」或「傀儡放置二十四小时后才能收回」，不关闭对话。满足时setRobot(0)，addItem(id,1,1,nil,'Robot')，发ResChange、MapPos，结束语句。无先收取条件、无资源清空、无handler级背包容量检查。

原布局 `module/chat/chat.lua`、`chat_bar.lua`。原图坐标由资产核证：chat锚(480,310)，背景相对(7,164)、644×149、scaleX1.03；list_sel相对(118,86)、190×320；木按钮177×65，中心(87,0)。

## 世界地图收取与结果

`map-30deb494` proto0 将 `btn_getres` 绑定 `onColloct`（原拼写）；proto4完整遍历全部已解锁地图的getRobotKuangs，而非只收当前资源点。原map布局为 `module/map/Map.lua`，城市浮层为 `module/map/map_cityinfo.lua`。

proto4没有创建收益窗口。它刷新库存，按效率概率与原掉落权重结算，清空资源库存，播放从地图位置到收取按钮的MotionStreak/BezierTo特效（common/box02.png），特殊暴击采用toast，普通所得调用 `s_jhData:addItem(id,count,1,nil,'Map')`。无傀儡提示「尚未放置傀儡」；无产出提示「当前傀儡没有可以采集的资源」。有产出后SetP('cjevent_sign',14)、执行general_caiji、JHSave、ResChange。general_caiji现存重建文件 `work/chapter-service-general_caiji.json` 是日常奇遇抽取，非收益窗口。

城市详情proto10指令124–164只拼接说明文本：有傀儡先加 `#00C500#`，每项 `\n`+傀儡物品name+`（`+资源name+`）`；没有可点击资源行、收益明细入口或单点收取按钮。

## 完整证据文件

`work/puppet-original/wapp__module__bag-45bef1ac-proto34.txt`、`-proto52.txt`；`wapp__module__main-50d02a4e-proto152.txt`；`wapp__manager-5e73f9bb-proto25.txt`；`wapp__task-654105e6-proto2.txt`至`-proto5.txt`；`wapp__module__map-30deb494-proto0.txt`、`-proto4.txt`、`-proto10.txt`。语言表为 `wapp__config-4bc93547.json`，所有文案按原key提取。
