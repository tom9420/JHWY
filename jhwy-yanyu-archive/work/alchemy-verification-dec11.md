# 炼药原布局与徒手采矿

## 依据
- 当前原资源版本1.125.73676：module.skill.liandan及丹炉、扇子、火焰子布局，已解密保存于work/alchemy-source，素材与关键帧在demo/assets/jianghu/alchemy。
- 公开实机图解：https://jingyan.baidu.com/article/1876c8525a093cc80b1376ee.html ，标注1.124；已在浏览器查看选药和扇火截图，只辅助核对结构，不认定同版本。新版原布局多出催动内力按钮及长按提示，按本批原配置实现。
- 原逻辑：wapp__module__chat-3b29ef8e，选择药材进入炉仓；首次扇火/内力启动。未开始可取回、退出保留；启动后退出损耗。刷新为本试玩续接扩展，恢复时不延续长按。

## 实现
890×400原面板、左说明卷轴、中部丹炉与进度/火候双指针、右煽火/催动内力/选取药材/离开。原背景、炉体、炉盖、扇子、火焰、按钮与原字体；边框按原九宫格，扇子插值位置、缩放、双轴角度关键帧。
选择、暂存、取回、查看当前打工药方、开始、成功/失败、退出可操作。催动内力按装备内功的阴/阳/混元属性，每炉首次扣1体力；松手或失焦停止强制速度。
挖矿移除铁镐额外门槛，忘忧/南阳徒手4秒、普通工具2秒、优质0.5秒；已有矿石任务判定不变。
未新增地图或推进主线。药方范围仍为本轮南阳打工配方；没有声称已完成其他药方选择器。

## 存档
只读备份work/alchemy-user-save-dec11.json与下载副本哈希一致：16AFC9662BE0F68B30C034E5999539B6C86295526FDACB7CD0241513647FCF23。
用户当前南阳位置(1,13)，173文，炼丹1级，存在放弃工作后的冷却。连续测试使用该副本，等待其正常冷却结束后接单；未重置或写入真实存档。其他边界使用派生副本，独立Edge sessionStorage。

## 验证
- test-alchemy-current-save.cjs：当前副本原位出发→接单→药炉→选材/取回→扇火→中途刷新→炼成→交差→刷新防重复，检查浏览器异常及资源404。
- test-alchemy-inner-ui.cjs：未开始退出保留材料、按下/松手、每炉只扣1体力、刷新、开始后退出损耗。
- test-alchemy-boundaries.cjs：满包拒绝、失焦释放长按、保存失败留窗提示。
- test-jianghu-alchemy.cjs、test-jianghu-daily.cjs：旧炉存档、阴阳/混元公式、温度惯性、错误阴阳失败、热度/炸炉、每日限制与奖励防重复。
- test-smith-tool-ui.cjs、test-smith-tools-state.cjs：徒手采矿、领取铁镐识别已有矿、旧任务续接与防重复。
- test-barehanded-nyz.cjs：南阳无工具4秒采集、取消无奖励、资源恢复、刷新。
- test-village-services.cjs：原有采集/购买与任务推进回归。

截图：work/alchemy-original-layout.png、alchemy-fan-frame.png、alchemy-success.png。
