# 后续主线战斗接口与来源

已新增，未修改忘忧村 runtime：

- `demo/jianghu-combat-data.json`：1.125.73676 原 NPC 完整行、属性、原外观参数、武学/招式/动作/帧、11 场原 fight 定义、田鹏初始装备及来源。
- `demo/jianghu-combat.js`：数据适配、原 Timeline/Rules/Targeting 接口；`prepare()`、`unit(id,stand)`、`spec(...)`。
- `demo/jianghu-battle.js`：`JianghuBattle.create(host).start({source:原fight,roster?,enemyIds?,partners?,backgroundUrl?,onResult})` / `stop()`。
- `demo/jianghu-npc.js`：独立 NPC renderer，新增原动作集；缺失动作抛错，不回退普攻。
- `demo/jianghu-resources.js`：独立特效 renderer；复用已有原特效，仅新增张雄血煞掌 `effect_empty13_6`。
- `demo/assets/jianghu`：原服装、原动作、血煞掌特效、7 个原 TMX 静态合成背景。背景 source.json 列出原资源。

入口加载 `jianghu-combat.js` 和 `jianghu-battle.js`；已有忘忧村依赖仍需存在。其余新依赖 prepare 按需载入。

已接：流云刀法 3 段 15/25/60 权重、铁画银钩 2 段 45/55 权重，原时间/速度、原目标范围指令、齐眉/血煞溅射 20%/30%、原主动技能消耗冷却、部分招架反击与追击、201/203/216/219 状态；裘啸天临时援助；张雄开场30323→30324换造型与数据、+30真气及307血煞秘术。已有主角装备特效/基础buff调用保留。

边界须向主代理如实说明：

- 此文件不是完整原 AI 的移植：20142/20144 血煞掌专有内置被动未定位；NPC 内功/轻功所有被动与属性增长未完全纳入（原行已保留）。307的攻击/命中倍率依据原buff描述，尚未定位特殊代码分支。
- 田鹏基本属性由已有原 bodyStats、原满进度基础拳/吐纳书属性和剧情给的装备基础属性计算；未声称涵盖原客户端全部天赋/被动/额外附加属性。
- 战内任意 json 剧情指令不是通用解释器；专项处理张雄变身，其他对白/离场脚本应由主线层补齐。
- NPC衣服/五官/头发参数原样导出；复用 renderer 的武器图仍为共享基础刀/棍，帽子/披风/面纱仍沿用旧renderer隐藏行为，不能称全外观一比一还原。
- 背景为原 daytime 静态层和前景合成，不含 TMX ani 节点动态装饰。

校验：`node work/test-jianghu-combat.cjs` 已通过（全部24NPC衣服/已用动作/特效存在、流云三段、原站位/援助、田鹏初始）；新JS node --check通过。已使用独立 headless Edge/Playwright 验证真实胜负回调、资源加载与阶段动作；未操控用户浏览器。


补充（2026-12-10）：
- allies 按 formationState.slots 取全部已上阵角色；selected partner 不代表唯一上阵者，journey.party 不自动强制出战。临时助战选空位，满阵报错，不静默漏人；临时30150不领partyExp。
- 田鹏 raw tl/ng 的40按原 data-305a0ddc proto8解码为十重Level3，非40%；chapterOriginalConfigured伙伴使用当前Character snapshot（等级/分配/装备），静态NPC保留原配置。
- onResult(won, reward)新增原标准战奖励exp/yueli/gold与partyExp；不修改存档。需调用方原子结算且保持once语义。
- 30158原骨骼头像已补，全部头像见assets/jianghu/portraits/manifest.json。
- test-jianghu-course.cjs基于原主线路径逐场实际运行；仅用原任务/胜利奖励升级，按自由点分配、原Kungfu接口扣阅历修炼，按原商店价格扣钱购装，保留500文剧情支出。初始575经验/伙伴550经验、856可用阅历、粗布包裹200文。该脚本不模拟获胜；失败直接停止。10场现已完成分段真实胜利验证，见下方最终验证记录。


## 最终实战验证（2026-12-10）

已覆盖10场主线战斗的真实胜利，采用分段存档续跑；不是一次UI全流程录制，也没有替换胜负或注入角色等级。

- 前8场（南阳强盗、柳叶、地牢、毒龙帮、裘啸天助战及洛阳混混）：`work/jianghu-course-geared-results.json` 前8项真实胜利。该文件第9项是16级挑战黑衣人的失败对照，保留，不应误读为最终结果。
- 第9场黑衣人30322：`work/jianghu-black-cloaked-victory.json`，21级，8回合，敌方0/2000，经验272；无JS错误/404。
- 第10场张雄：`work/jianghu-final-victory.json`，25级，8回合，原功力100，30323首次变身为30324，敌方0/2500；胜利经验320、阅历150、铜钱17，上阵陈元封/田鹏各320经验；无JS错误/404。包含27次实际伤害计算采样，便于复核，不是模拟胜利。
- 胜利布阵使用原`WangyouFormation.move`：田鹏slot3（中中）、主角slot4（中前）、陈元封slot1（上前）。主角20级4202剑/5202衣服，田鹏20级5202衣服；原商店价格真实扣款，其余使用已有或野怪实际掉落装备。同一成长档在旧站位曾令张雄剩633血后失败；换位后连续两次真实胜利，未降低敌方数值。
- `work/jianghu-final25-checkpoint.json`保存成长中间状态：从忘忧原经验补结算后的8级出发，按剧情/战斗原奖励及野怪胜利成长。共114场原南阳野怪胜利、实际扣体力684，主角最终25级。每场都走Encounters.begin/result，未直接设置等级/经验；武学通过原train/start/settle扣阅历与等待突破，属性点来自正常升级。
- 测试为稳定恢复体力/等待刷新，采用10分钟或30分钟的模拟时间间隔；检查点首末野怪间隔44.47小时。**这不是玩家最短通关耗时或必须等待44小时的结论**，而是一条保守三人基础武学成长路线。当前已验证21级黑衣人、25级张雄可过；更优武学、装备和布阵可能减少练级，本轮没有证明最低等级或最少野怪场数。

浏览器测试边界：战斗runner、原资源加载、原伤害/技能/敌方动作、胜败回调均真实运行；大量成长战关闭画布drawImage以提高测试速度，最终诊断移除了Date.now/setTimeout倍速，仅保留RAF推进。宿主对话框与地图UI由测试fixture提供，不能代替根代理单独完成的487次UI观察/地图/存档回归。

## 收尾修复与重试

- 原音频atk_fist03、atk_sword05补入`demo/assets/jianghu/audio/`，source.json记录APK原路径；未改旧素材。此前张雄出现的atk_fist03 404已消除。
- 原动态NPC `GetP('d','temp')`在有state时优先原wave，避免固定compiled roster跳过首次30323变身；换角保留原MP与HP比例，只有首次加30真气，重试不再多加。307采用布尔标记，防止重复乘算。
- gongLi按原比例作用HP（floor）、攻击、防御、命中、速度、闪避、韧性，不乘招架/真气；支持原difficulty临时flag。具体来源见`work/jianghu-gongli-source.txt`。
- 变身战奖励按结束时敌人ID计算：30324是25级，故320经验，而非初始30323的272。接口字段未变化。
- prepare失败会清理loading缓存；`node work/test-jianghu-prepare-retry.cjs`已通过首次数据请求失败、第二次成功（attempts=2）。准备分阶段设置真实30秒超时并显示失败原因，可重试，不留无限加载画面。曾在长批次fixture遇到准备等待，续跑与真实页面未复现；不能把测试倍速下的时限当作真实页面加载失败。
- 当前`node work/test-jianghu-combat.cjs`已通过24NPC动作、特效、音频、编队、动态NPC、功力及原数据检查。最终无待改接口字段。
