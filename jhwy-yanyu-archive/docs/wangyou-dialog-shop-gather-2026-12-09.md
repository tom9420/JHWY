# 忘忧村对话、商店、桥与资源点

## 修改范围

仅修改忘忧村交互及其对话显示。没有开启南阳渡、长白山或其他地图。各独立试玩 HTML 新增服务模块加载依赖，其他功能页的布局和业务逻辑未改。

- 人物交互使用头像、姓名、正文及独立选项；剧情对话使用逐句文本和继续箭头，点击正文或聚焦后按 Enter/空格也可推进。暂离、刷新后仍回到当前句。
- 移除重复的对话背景与功能页页脚；使用用户提供的原 bg_chat、木质按钮与原字体。贺庄主、陈掌柜增加原服饰贴图及本版五官配置对应的骨骼头像。
- 陈掌柜接入杂货铺买卖。蜡烛 25 文/10、火折子 50 文/10、铁锹 40 文/2、麻绳 50 文/1；酒铺烧刀子 200 文/3、米酒 75 文/5。选择商品后打开数量弹窗，显示图标、单价、持有、剩余、数量与合计；确认后扣钱、减库存、入包裹。取消不结算，库存及购买结果保存。当前实现按北京时间每日零时补库存，该时点尚未用同版客户端逐秒核准。
- 桥面依据原图块名称排除出人物前景遮挡集合。验证 19,8 与 28,23 木桥保持人物；22,16 房屋仍切头像，22,19 恢复人物。
- 接入三处原资源配置与各自地图图标：8,10 赤铜矿 15 次（99% 赤铜、1% 石块）；21,31 松林 10 次（95% 松木、5% 树枝）；23,3 草药丛 10 次（95% 甘草、5% 杂草）。采完不再生，余量保存。矿点与现有十块赤铜任务联动。采集中退出/刷新不发奖励。

## 核对依据与动物结论

- 本版 1.125.73676 资源表：`work/whale-probe/full-7239a800.json`；NPC 配置：`work/whale-probe/tables/wapp__excel-19a69087.json`。
- 原素材背景和服装来自用户提供素材，服装 atlas 使用 1.125.73676 官方资源索引核对。服饰中的帽子、披风等尚未全部接入头像，不能宣称人物外观完整 1:1。
- [忘忧村 Wiki](https://wiki.biligame.com/yanyu/忘忧村)：商品售价、库存、三处不可再生资源点。
- 用户提供 `烟雨江湖-14类UI布局坐标与特效说明/截图证据/02.jpg`：头像在左、姓名及正文在右、继续箭头及下方选项。该图片为公开宣传拼图，不是已确认同版实机。
- [南阳渡 Wiki](https://wiki.biligame.com/yanyu/南阳渡)：云露山放捕兽夹、将移动的鹿赶入夹子、获取鹿茸；捕兽夹可买或搜索猎户家取得。
- [资源 Wiki](https://wiki.biligame.com/yanyu/资源)：鹿列在南阳渡、泉州、长白山黑风口；未列忘忧村。
- [长白山 Wiki](https://wiki.biligame.com/yanyu/长白山)：猛虎支线需要守林人制作大型捕兽夹、查看血迹并找虎。
- 一篇转载攻略将 11,10 写作忘忧村鹿点，但早期地图攻略、Wiki 与玩家捕鹿路线将其列在南阳渡。未采用这一冲突记录；本次没有在忘忧村人为新增鹿、虎及捕兽夹出售。

## 测试结果

- `work/test-village-services.cjs`：准确购买数量、库存、错误数量、错误地点、满包、刷新、每日补货、资源耗尽、主线采矿推进。
- `work/test-village-services-ui.cjs`：人物/任务对话分离、剧情句序恢复、陈掌柜买卖、数量选择、购买到账、草药采集恢复、两桥无遮挡与房屋遮挡。
- `work/test-village-service-failures.cjs`：保存失败回滚与重试，刷新中断采集不产生幽灵奖励。
- `work/test-village-journey.cjs`：新存档 0～29 步，三场主线战斗、买酒、采矿、锻造、辞行及多处刷新续接全部通过。
- `work/test-village-original-ui.cjs`：旧打听、剧情、树桩、搜索、体力与存档回归。

截图：`work/village-npc-dialog-ready.png`、`work/village-task-dialog-ready.png`、`work/village-shop-quantity-new.png`、`work/village-herb-new.png`、`work/village-bridge-19-8.png`、`work/village-bridge-28-23.png`。

## 尚存边界

这次没有把重述剧情换成原版完整逐句对白。商店数量弹窗与采集窗口已接通操作，但未取得同版逐帧截图，不能宣称全部 UI 像素一致。商店当前仅接买入，未扩展卖出与赎回。

试玩入口：http://127.0.0.1:4173/wangyou.html?playtest=new

## 2026-12-09 原始窗口布局落实

从官方 1.125.73676 APK 中提取并解开外层加密的 Cocos 文本布局，文件在 work/village-layout-source/（chat、chat_bar、res、shop_general、shop_general_bar）。这些是原始布局数据，不是实机截图。

本次仅修改 demo/wangyou-story.js、demo/wangyou-story.css 及窗口所用原始 UI 图块。人物对话纵向按钮、任务逐句界面，购买右侧内嵌数量/花费/余额/确认、选中勾、长按箭头，采集地图覆盖层和概率/库存/进度已调整。比较页面：demo/review/village-windows/index.html。

验证：test-village-services、test-village-services-ui、test-village-service-failures、test-village-scenes、test-village-layout-detail 均通过；test-village-journey 从新存档到第29步通过（对话、购买、3场战斗、救小环、采矿、锻造、逐段刷新恢复）。保存失败购买回滚、数量准确到账、采集中刷新无幽灵奖励均通过。

未完成原版一致性核准：同版本实机截图/视频、采集1.2秒单次规则与原版循环/取消时序、商店出售回购预购（本轮购买范围之外）、人物全部外观和对话逐字。不得以本次原始布局对照宣称完整1：1。动物延后到对应地图。

## 追加：采集运行时与移动交互

同版原始运行模块：assets/src_whale64/wapp__module__res.whale，SHA256 a2e72b85b2eb3920cb54492e6d2ec750419d27950b6a2fed4565b078e47d47f9。解析常量见 work/whale-probe/tables/wapp__module__res-47a2b8dc.json，操作数核查见 work/res-raw.txt。原始 opcode 重排，不能用标准 LuaJIT opcode 表直接解释（work/read-res-bytecode.py 的标准表尝试无效）；依据跨函数调用结构及操作数确认 MOV/TGETS/TSETS/KSHORT/KPRI/CALL/JMP。

- prototype004 onCancel：setIsEatTouch(false)、stopUpdate、setDoing(false)、JHSave，无 endDoing 奖励路径。
- prototype008 startDoing：m_fTime=0；缺工具时 m_fMaxTime=4；普通工具 time=2，高级工具 time=0.5；矿3708/3724、木3725/3726、药3707/3723。更新进度并开始帧更新。
- prototype013 endDoing：奖励结算与保存后，未耗尽调用startDoing；耗尽更新数量并onTouchExit。
- prototype014 onUpdate：累计时间，进度更新，达到上限stopUpdate并endDoing。

本轮据此替换1.2秒单次逻辑；取消恢复按钮，不关闭资源面板；刷新中断未完成轮，已经完成的轮保存。移除此前误加的“无铁镐不可采矿”限制，工具改为影响速度。额外工具耐久/暴击未在本轮补齐，不应宣称完整资源系统1：1。

另外：途中重选目标按当前边两端距离重算，反向时保留插值位置；洞窟入口/出口到达触发，初次载入洞内出口位置不触发离开；头像z=1、HUD=2、对话=20、提示=40。免费突破以用户指定≤300000ms为准，零费用、一次结算，保存失败回滚；该阈值尚未获得同版实机佐证。

测试通过：test-free-breakthrough，test-kungfu-training（10686次状态迁移），test-village-runtime-ui，capture-village-runtime（快速反复改路和图层），test-village-service-failures，test-village-services，更新后的test-village-journey（新存档0–29全流程与分段刷新）。

小地图：当前没有区域小地图。旧版反馈 https://www.taptap.cn/moment/518402645023524883 不能证明1.125.73676的状态。该APK文件名检索未发现miniMap/smallMap/cityMap；CityMapVisible事件不等同小地图入口。暂未添加。精确版本视频搜索仅找到版本历史 https://m.3839.com/gamehistorylog/112843.htm，未找到可确认同版的实机画面，比较页明确为当前截图和布局/运行逻辑对照。
