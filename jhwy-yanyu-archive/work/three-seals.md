# 剑柄之谜 · 独立开发副本

先启动已有 42643 地图服务。在仓库根目录运行以下命令。

    python work/three-seals-assets.py
    node work/three-seals-server.cjs

打开 http://127.0.0.1:42649/continue 。仅在新会话首次进入时读入 pilgrim-road.json 的 44 级副本，刷新继续原会话。若旧副本已完成 1602090、1603010 且没有碎图或画卷，校正第一张碎图。旧铜印篇不再挂载。此端口和 42643 的网页存储隔离。

## 资料边界

- 本地任务表 750c7ae3 的 1603030 校验三派标记。事件 655e1573、6a851d3c、295b55f5 提供部分交付对白。4562c387 提供洪钧掉落的累计参数。随机数使用浏览器生成，未复现客户端种子序列。
- [主线 Wiki](https://wiki.biligame.com/yanyu/主线) 用于核对各派目标、路线与任务物品。三派可在地图左下切换。太乙需装备水上漂。碎图、仗剑踏歌图在包裹杂项中操作。
- 华山、太乙山、观星塔两层、山洞和明月山使用位置表和已有图块搭建任务通路，缺少完整原图层。华山十组四人的分布属于本地编排。没有接龙泉替代计数。水上漂只校验装备，未核对轻功距离。泠月考校使用人物表属性，未核准任务专用属性倍率。立誓按五句关键词顺序输入，尚未核准客户端全文校验。首次欣赏使用事件 5e0f3cc3 和 pic_TaGeXing_1，后续显影不在首次欣赏范围。

## 检查

- node work/three-seals-check.cjs 检查地点、连通性、交付顺序和物品结算。
- node work/three-seals-bag-test.cjs 在一次性会话验证包裹合成和欣赏。该测试准备独立物品数据，不导出进度。
- node work/three-seals-test.cjs 从 44 级副本实战，逐步刷新，输出独立检查点 fragment-verified.json。加 resume 续跑，加 resume mountain 或 resume moon 分别检查太乙或泠月。三次战败、洪钧未刷新或轻功条件不够均不作通关处理。

## 续跑与隔离

- fragment-verified.json 为天刀复命后的检查点。fragment-progress.json 单独保存学习轻功、太乙交付及后续练级进度。两文件都留在本机，不向原存档同步。
- three-seals-train.cjs 仅用于从未学水上漂的旧检查点首次进武馆。three-seals-grind.cjs 使用既有 42649 副本服务，在南阳渡实战，FARM_TARGET 指定目标等级。three-seals-journey.cjs 负责从南阳渡前往姑苏、双王镇，买书和修炼。武学扣除实际阅历，测试时钟模拟等待至最后五分钟。不要同时运行写同一检查点的脚本。
- node work/three-seals-play.cjs resume 读取进度副本并走当前任务。测试战斗按游戏规则运行，最多尝试三次。three-seals-scene-test.cjs 只在临时浏览器中检查地貌及立誓输入，不生成可玩存档。
