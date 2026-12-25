# 南阳野怪生命周期

`demo/jianghu-encounters.js` 不访问存储。调用方将成功后的完整新江湖档持久化；旧忘忧档不改。

- `ensure(state)` 初始化 `journey.encounters`。
- `placements(data)` 返回原六个坐标和稳定 `id`。
- `at(state,data,map=state.journey.map,position=state.journey.position,now=Date.now())` 返回有效坐标对象或 null；击败20秒内不可触发。
- `begin(state,data,spawnId,now=Date.now(),rng=Math.random)` 返回 `{ok,attemptId,battle,resumed}`。pending 位于 `journey.encounters.pending`。刷新再 begin 复用编队与功力，不重抽/重扣。
- `result(state,data,attemptId,won,loot={},now=Date.now(),reason='defeat')` 原子提交奖励与结算。相同 attempt 再回调返回 duplicate，不重复奖励。胜利 cooldown 从结算时计20秒；败战默认复活并返回 `revived:true,position`；撤离传 `reason='retreat'`，保留位置、不计死亡。败退均不退已扣体力。

原始证据：
- 队伍和难度 `wild-encounters.json` 的 `rawEvent`：前三阵位1/2/3；未赋值的enemy4/5不编造。头目阈值跨尝试保存；刷新不重抽。原SeedRandom具体PRNG未复刻，使用注入RNG并持久化生成结果。
- 开战体力6：`work/jianghu-energy-source.txt` main proto38 pc18..44，全局 `JH_GET_BATTLE_ENERGY=6`。不足6可战，但不获经验/阅历/铜钱；显式items保留，见 reward proto10 pc123..157。runner不再扣体力。
- 刷怪20秒：NPC30231 `fh=20`；data3f376c0e proto454直接 `JHOSTimeSec()+fh`。
- 复活坐标：原忘忧告别 `wapp__story-1c3e2444` stage1 op8 setBorn nyz(31,17)。`encounter-bornconfig-wapp__story-1c3e2444.json`保存原文。born2→getBorn→setPlayerLocation，见 `encounter-born-5.txt` pc423..450；死亡事件尾部all_Dead+1并清水状态。模块默认沿用上述出生点，若journey.born存在则使用该已设置重生点。

`node work/test-jianghu-encounters.cjs` 验证编队、刷新续接、开始扣体力、防重奖励、刷新时限、低体力过滤、头目累积阈值、奖励失败回滚、败战复活与撤离区别。

原掉落已接：每NPC普通道具按原权重与无掉落项抽选；头目额外装备按原类别/品质权重生成，quantity始终1。begin时保存pending.generatedDrops与完整装备definition（品质倍率、附加属性池、范围、衰减同旧WangyouMapRewards.roll），刷新不重抽。result原子写入rewardItemDefinitions[attemptId+':equipment:'+index]与bag稳定实例id。调用方须给data.items注入原物品字典，并在persist后合并rewardItemDefinitions供UI展示与装备。

死亡原事件hash已核为79345392；general_win=4337aab6，恢复内容在work/encounter-die_general.json和encounter-general_win.json。general_win首次探险标记已执行，其他未启用城镇buff、技艺、外图支线条件不在本模块编造效果。
