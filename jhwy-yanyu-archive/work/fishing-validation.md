# 钓鱼恢复与验证（2026-12-11）

实现：`demo/shared-fishing.js`、`shared-fishing-config.js`、`shared-fishing.css`。资源、原配置及物品定义位于 `demo/assets/jianghu/fishing/`，宿主加载 `items.json`，不覆盖原共享物品表。

## 原始依据

- 版本1.125.73676，`work/whale-probe/tables/wapp__story__event-7478d465.json`重建为`work/fishing-source/general_diaoyu.json`。
- 默认鱼池：草鱼3071权重60；青鱼3072、鲢鱼3073、鳙鱼3074、鲫鱼3075、泥鳅3078各10。南阳渡x0–8/y28–33改为鲫鱼80、鲢鱼10、鳙鱼5、草鱼5。忘忧使用通用池。
- 青竹鱼竿2114、鱼饵2115及鱼种名字、价值、脱钩cost来自原物品表`wapp__excel-5fb6fabb`。
- 原`JHChatFish`模块`wapp__module__chat-6a33146e`：抛竿消耗一枚鱼饵；浮子沉没后才能钓获；技能≤1时提前拉杆只提示，咬钩提示最多延长8轮；技能>1提前拉杆会空钩。脱钩概率为`cost*100/(100+等级)`，技能≤1免脱钩。
- `wapp-6738fa10`原常量`JH_LIFE_ENERGY=0`，不扣体力。
- `general_diaoyu`成功鱼获增加垂钓经验`50+文皇经等级*0.4`，升级阈值`0.003*等级^2.5+50`，300封顶。宠物124加成通过可选hasPet回调支持。
- 原鱼竿损耗：正常权重10累加使用次数；折断权重max(0,使用次数−10)，折断扣一根并清零。原阅历感悟权重150累加lucky_fish，触发权重max(0,lucky_fish−50)，触发清零。超时与主动离开不会调用原结算回调，故不额外计磨损/经验。
- 原UI：`module/skill/fishing.lua`、`fish_bamboo.lua`已解密保留；layout/manifest为原布局及时间线。动画60fps乘原timeSpeed0.5=30fps，包含抛竿、等待、晃动、下沉、咬钩、上浮、收鱼、脱钩。原竹竿各关节按父子坐标绘制。
- 背景使用已有`Downloads/烟雨江湖/烟雨江湖-小米版主游戏原图全集/02-地图场景与战场/原图/pic/bg_fish2.jpg`。官方索引范围取得的同名JPG按通用解码后无法被图像解码器读取，因此没有用损坏图；精灵图集成功从官方原资源提取。
- 原主地图模块proto179直接将diaoyu动作分派到general_diaoyu。邻水动作显示的具体生成条件未在此模块查明，宿主目前根据原TMX river/water地形的本格或四邻格判断岸边，是本地入口适配，不冒称原版像素级判定。
- 学习：南阳渡鱼叟30230，300文（社区资料交叉核实），昼(18,32)/夜(24,16)附近。网页参考 https://wiki.biligame.com/yanyu/垂钓 、https://wiki.biligame.com/yanyu/南阳渡 。

## 持久化与兼容

`state.lifeCraft.fishing`持久化阶段、投竿时刻、完整动画计划、预抽取鱼种/脱钩/磨损/阅历随机数。重新打开与刷新不重抽不重扣；错过咬钩窗口按超时结束。使用宿主原子commit回滚，鱼获及经验只在一次结算中写入。满包转为landed待领取，可离开整理后回来领取；鱼篓奖励不重复结算。技艺写arts.垂钓、craftProgress.垂钓，货币gold、阅历yueli、人物等级cultivation.level。无journey对象亦可用。

接口：`SharedFishing.create({state,commit,items,overlay,close,refresh,toast,location,now,rng})`；`interactions(map,pos,target)`、`actions(location)`、`open()`、`cast()`、`pull()`、`tick()`、`claim()`、`learn()`、`leave()`、`dispose()`。location提供map/x/y/nearWater，dispose仅拆除显示，不撤销已落盘投竿。

## 已运行验证

- `node work/test-shared-fishing.cjs`通过：无journey、刷新续钓、投竿重复保护、成功重复领取保护、超时、满包恢复、学习防重复扣款、文皇经经验、鱼竿折断、阅历写入、离开、区域权重。
- `node work/test-shared-fishing-browser.cjs`通过：独立内存存档，资源加载、抛竿、咬钩、拉杆。未触碰真实存档。
- 1280×800及640×420截图：`work/fishing-idle.png`、`fishing-bite.png`、`fishing-result.png`、`fishing-mobile.png`。已视觉检查竹竿连接、浮子、鱼获、文字、按钮。

## 原零级入口复核

审查后纠正：原general_diaoyu只检查鱼竿；JHChatFish构造及beginDiao只检查鱼饵/体力，不检查学习状态。因此零级与尚未学习者也能捕鱼；GetSkillLevel(317)>0仅控制成功后经验。已移除本地未学禁入判断，零级鱼获不增经验也不会自动习得；技艺字段缺失/空对象/显式0三种存档测试均通过，仍可向鱼叟付费学到1级。

## 窗口原布局复核与视觉修正

已去掉最初本地米色整块容器与外框，改为原透明890×400根节点、独立左卷轴、中央木框和右侧木按钮。原Lua Mid_Mid虽写BackGroundColorOpacity(102)，并未设置背景类型/颜色，不应推断米色背景。窗口整体按可用区域等比缩放，不重新编排原分区。

以下CSS坐标转换自原Cocos左下原点（根高度400）：

| 元素 | 原坐标/尺度 | 实际CSS |
|---|---|---|
| 左卷轴bg_2 | 中心(120,200)，240×412，scale=.9 | left12/top14.6，216×370.8 |
| 标题底bg_bt | 中心(123,334)，210×40，scale(.81,.9) | left37.95/top48，170.1×36 |
| 标题 | 中心(122,333)，24px，RGB255/255/217 | left97/top53，50×28，#ffffd9 |
| 说明 | 顶部锚点(.5,1)，(121,311)，171×230，21px | left35.5/top89，171×230，#523421 |
| 中央框 | 中心(472,200)，465×345 | left239.5/top27.5 |
| 开始/拉杆 | 中心(798,300)，170×64，24px | left713/top68，文字#d1ff70 |
| 离开 | 中心(798,71)，170×64，24px | left713/top297，文字#ffffcd |
| 鱼饵标签/数量 | x275/430，y53，22px/24px | top334/333，标签#a67e6b，数量#f7e4d8 |
| 技艺标签/等级 | x37/203，y56，22px/24px，等级scale.9 | top331/329.6；等级#ffcd6f黑描边 |

卷轴采用原common_login/bg_09.png，标题/分割线/按钮均用原精灵。新增底部状态提示是网页操作反馈，不占据卷轴说明。已再次执行逻辑和浏览器测试；更新fishing-bite.png、fishing-mobile.png并视觉检查。
