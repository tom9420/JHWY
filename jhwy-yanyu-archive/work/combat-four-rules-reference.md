# 四门基础武学战斗接入（2026-12-09）

## 范围
基础拳法、剑法、刀法、棍法。没有改角色、包裹、武功等功能页面。改动位于战斗模块和原骨骼动作播放封装。独立试玩不写入主线存档。

## 原始依据
配置／战斗逻辑来自本地已提取的 1.125.73676；人物骨骼外观批次为 1.125.73670。不能因此宣称整个画面已证实同版本 1:1。
- `work/read-combat-bytecode.py`：自定义 LuaJIT 指令表的只读反汇编。比较指令顺序已经修正为 ISEQV/ISNEV/ISEQS/ISNES … ISLT/ISGE/ISLE/ISGT。
- `wapp__ai-0b33316e` proto 213 / getSubHp：基本伤害、招架臂力根骨项、防御穿透、减伤、98–102 整数浮动、罡气下限与取整。
- proto 218 / getIsParry：招架概率、破招；proto 219 / getIsHit：命中、闪避、破闪。
- `wapp__data-2a4d8e41` proto 175：招式 atk 在攻防结算前加到攻击，不是结算后固定多扣 12。
- `wapp__excel-5a2bce21`：20011/20021/20031/20041 的 atk 分别 [56,str,3]、[64,str,3]、[70,str,3]、[60,str,3]，冷却 9/8/10/10。
- `wapp__ai-2826995b`：JH_COST_MP=25，JH_INIT_MPBACK=2，JH_MOVE_FRAMES=6，JH_LOGIC_FRAMES=15。
- `wapp__ai-0b33316e` proto 130 resetCD 与 135 doSmallRound：回合推进时更新冷却、恢复真气。战斗暂停不推进。
- `wapp__module__spine-3589b6ec` proto 18：血条 rate_battle_hp_1 / _2。
- proto 35 addHp：普通扣血 num_atk（20×35），招式扣血 num_hit（24×44），正数恢复 num_recover（24×44）；proto 130 的寄存器 24 与 proto 124 的 upvalue 22 确认非普攻字体分支。
- proto 36 addMp：真气 num_mp。跳字序列为淡入 .05 秒、放大 .15 秒、缩回 .1 秒、向上 150 像素 / 1.5 秒；.3 秒后开始淡出。
- 小飞 30021：hp200 / atk24 / def26 / hit100 / speed100 / dodge-50 / parry-50，替换旧固定 hp120。

## 实现
- 伤害、命中与招架采用上述基础分支；主角输入来自当前角色面板，初始真气／回气不再按场景写死。
- 主角与对手均接近到近身位置后才播放攻击，命中点结算，收招后后撤归位。
- 原数字图集绘制伤害、真气；闪避不扣血、不播放受击特效；招架有文字标记。
- 手动待发可取消；自动模式沿用十级限制。不会因为真气满了就强制串联全部招式。
- 正常试玩使用角色面板气血与小飞原始气血；`endurance=1` 是明确标注的延长测试（免伤／小飞2000血／初始真气25），仅独立试玩可启用。

## 仍不能扩称为全战斗原版复刻的边界
角色面板上游属性仍沿用既有属性模块；本次没有重新替换其所有公式。没有实现原版所有武学的特殊 buff、秘技、连击／追击、群攻多目标系统。棍法穿透到第二目标的系数存在于原表，本场单敌切磋没有第二目标，不伪造第二次伤害。破招文字的独立动画尚未逐帧匹配。对手招式选择仍是现有新手场景单次还招流程。

## 验证入口
`work/test-combat-rules.cjs`，`work/test-combat-flow.cjs`，`work/test-combat-recharge.cjs`，`work/test-combat-four-victories.cjs`，`work/test-basic-animation-clips.cjs`，`work/test-village-journey.cjs`。
运行结果应以当前控制台退出码为准。


## 本轮修复：战斗反馈与布局
- 移除了 `.ws-fighters` 的旧 HTML 血条；两名参战者各一条原素材血条，由同一 hp 状态驱动。
- 原版 `battle_skill_bar_new.lua` 已解出到 `work/combat-layout-source/`：三格70×70、中心x65/135/205、底边18；自动图标位于(13,78)、0.5缩放。网页以固定容器同比缩放，状态文字不参与排版。
- 延长测试取消免伤，双方使用同一伤害结算；仍保留明显标注的对手2000血与初始真气25。
- `ani_battleword_po.lua` 已获取并解出：pic 0/5/7缩放；po 10–12出现、12/15/17缩放；36–40淡出；完整40帧，TimeSpeed0.5。增加原 `txt_battle_po.png`，同时支持破招与破闪。
- 攻击终态可保留至后撤动画接管，不插入待机；小飞攻击的命中和收招由原动作时间控制，替换先前统一500ms扣血。
- 战斗 `bodyStats` 独立实现原始 RoleData 基础项：getHpDetail150、getAttackDetail177、getDefenceDetail190、getSpeedDetail193、getParryDetail196、getDodgeDetail209、getHitDetail217、getMpFirstDetail158及getMpBackDetail161。基础招架固定1.2，而非外部自定义成长。角色页代码未改。
- 作用边界：本轮替换的是基础属性项；装备、天赋、经脉等叠加项仍来自既有角色模块，不应把这一点扩称为所有属性计算已完整重写或所有加成都已逐条核验。
- 新增 `test-combat-ui-regression.cjs` 验证四门点击前后矩形不变、自动图标、单血条、扣血一致；`test-combat-original-body.cjs` 验证基础项与破字关键帧。


## 独立装备／天赋结算接入
战斗 snapshot 已停止调用 WangyouCharacter.calculate 和 WangyouFormulaReference.compute，改为按需加载 WangyouCombatAttributes。rawRole 仅作为存档字段适配器；角色等功能页仍使用原入口，未被替换。

实现保留原有纯计算代码的归属标注，作为独立分支审计和修正，不把整个分支冒称为客户端源码。此次直接核对的范围：
- EquipData `23a2ebd3` proto54、58、60、62、64、66、68：基础值先乘 1+LvProp/1000 并取整，再加 EnMans、EnExts、EnSpecials；条件允许时才计入 EnStroys。
- RoleData `305a0ddc` proto177：套路不匹配的武器攻击不加入（拳套类型1例外）；weapon天赋仅扩大武器项；普通atk天赋按合计基数分别取整，不连乘。
- 独立分支修复原实现缺少的武器匹配过滤和 LimitZS 条件词条过滤。基础招架恢复原版固定1.2成长。
- 客户端 `excel-3df55661` 的200条天赋数据直接导出；其中192条已有条目的效果与旧数据相同，另8条是空预留项，未虚构新加成。`excel-2651e276` 中四门基础套路与 `excel-39af7333` 52条成长比例直接覆盖本次战斗配置。
- 额外技艺、经脉等原已有计算支持保留在独立分支；并不表示所有高阶秘技和门派特殊触发均已逐项审计。此轮测试边界仍是四门基础武学。
- 武学UI按原 `battle-05b52401` proto5/9补上图标内冷却遮罩、35×1.3字号及RGB(240,176,119)冷却数字、绿色待发；姓名点击也可切换自动。
- 到位后出招不再重复创建move_down轨道；原行走动画直接与攻击轨道混合。

本轮通过：test-combat-additives、test-combat-independent（禁用旧计算函数仍可结算）、test-combat-flow四门、test-combat-ui-regression四门、test-combat-four-victories四门、test-combat-recharge、test-basic-animation-clips共32段。
