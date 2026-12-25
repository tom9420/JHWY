# 采集傀儡原版依据（1.125.73676）

原始物品配置导出到 `demo/assets/jianghu/gather-puppets.json`，来源 `work/whale-probe/tables/wapp__excel-5fb6fabb.json`，通过 `work/rebuild-script-tables.py` 重建。3733/3734/3735/3736 的 dz_equip 为 60/70/80/100；8442/8443 为 80/100。商城售价属于商城表，不取物品 price。试玩赠送3735，每个存档 `s.gatherPuppets.giftClaimed` 仅一次，是试玩便利功能，并非原版赠送。

## 产出与容量

`work/puppet-collect-original.txt` 为 `wapp__module__map-30deb494` proto 4 完整字节码。指令44–46先刷新资源点；51–83对当前 getCount 逐个执行 boolRand(dz_equip)；99–143读取原 res 并按权重随机；325–345在原库存满时更新时间，随后将库存清零。因此效率是每个资源单位的成功率，不是按容量除24小时计算生产速率。失败尝试同样消耗该资源。共享资源库存上限就是原 max，不增加独立离线仓库。

资源恢复取现有 SharedGathering.resource 与传入 n.restore。其原版依据 `work/gateway-source/resource-refresh-proto8.txt`（data-6910d63b proto8），每 zs × 3600 秒恢复一个，封顶 max。没有 restore 的点不凭空补恢复公式。放置时不重置库存、不补满；收取使用原 n.drops。PRNG算法未移植原版持久随机序列，使用host传入rng；概率和掉落权重忠实，具体随机序列不承诺一致。

## 回收和交互

`work/puppet-recall-original.txt` 来自 task-654105e6 proto2：普通傀儡放置严格超过3600秒可回收，8447–8449严格超过24小时。回收setRobot(0)后返还物品，不清空资源点，也不要求先收取。data-5b9a3877 proto2在setRobot正数时记录RobotCD。main-50d02a4e proto76根据getRobot分派onClickRobot或onClickRes；因此host放置后阻止手动采集。

本轮支持六种普通傀儡。8447–8449的超100%暴击、robotres特殊产出已在原码看到，未实现，模块拒绝放置。没有找到完整放置处理器，不能声称完整复刻隐藏放置条件；本轮host只允许在已有资源点现场放置，同一点限一个，并核对包内物品。未新增地图或资源点。

## 接口

`SharedGatherPuppet.items` 是已核实普通傀儡定义。`gift(s)`、`deploy(s,n,itemId,{now,itemDefs})`、`collect(s,n,{now,rng,itemDefs})`、`remove(s,n,{now,itemDefs})` 修改传入状态供host原子提交，无存储或浏览器操作。失败均不修改状态。`preview(s,n,{now})` 和 `list(s)` 为只读。部署记录统一位于 `s.gatherPuppets.placements[map:id]`；资源库存仍使用既有villageResources/journey.resources，避免一份资源两次领取。赠送/收取/回收均检查包容量，收取预先为所有可能掉落保留槽位以避免容量不足重摇收益。

测试：`node work/test-shared-gather-puppet.cjs`。该模块和测试不访问真实存档。
