# 大地图地区详情与入口规则

范围：只修改大地图及其独立试玩，保留其他功能页与主线。33 个标记的位置未变。

## 本次实现

剩余 28 项全部补入完整地理、门派与背景信息，不再使用原先的一句话泛称。资料来自各地区 BWIKI 的“地图介绍”；正文为转述，并非解出的客户端原文。每项保留来源与 descriptionEvidence；原始版本号没有从这些网页核实，不能把此项算作逐字 1:1 完成。

逐项证据表：`work/world-map-region-evidence.json`。本次 28 项：洛阳、嵩山、太乙山、华山、落霞镇、敦煌、十方集、天山、大雪山、青城山、成都、峨眉山、凤鸣集、双王镇、衡山、龙泉镇、姑苏、幽州、泉州、昆仑山、恒山、沧州、鄯善、祁连山、塞北、大理、南岭、屋山。

从公开资料补入华山40、十方集90、大雪山80、双王镇20、衡山30、沧州100、塞北90、大理100、南岭50等建议等级。建议等级不是解锁等级。

## 三种状态与剧情入口

模型分别存储到访记录 visited 和剧情完成事件 progress（schemaVersion=3）。普通地图不凭建议等级自动点亮；点击详情也不会点亮。剧情地区未开放时展示对应要求，开放后仍未到访；真实到访后才点亮。已到访旧存档保留，不因缺少新事件字段被重新锁住。

| 地区 | 路线开放依据 | 完成事件 |
|---|---|---|
| 屋山 | 80级、主线到情义两难，一人独行后，洛阳收信；姑苏激发剑法，完成曹烜赫引荐剧情。不是加入剑王阁才允许开图 | wushanInvitationComplete |
| 大理 | 风起南诏主线推进金沙江剧情，救出木关山并回主营，随后前往大理 | daliArrivalUnlocked |
| 沧州 | 100级，李家村疑案、八荒归元、厂狱救洪芝仙；洛阳血书与府尹诏书流程，应下沧州一行 | cangzhouEdictAccepted |

这些事件表示路线开放步骤已经完成，而不是仅接受任务或达到等级。recordProgress 是地图接收任务完成的接口。目前工程主线仍只到忘忧村，后期剧情没有在本次实现；独立试玩按钮明确模拟上述完成事件。不是完整重演后期任务，也不能说正式主线已接到沧州。

其他30项使用到访点亮规则，代表大地图显示逻辑，不表示所有道路、轻功与战斗障碍均已实现或确认不存在。

来源：
- [平民新手攻略](https://yanyu.huijiwiki.com/wiki/平民新手向攻略)：开图后可查看地区介绍与建议等级。
- [剑王阁](https://wiki.biligame.com/yanyu/剑王阁)、[主线](https://yanyu.huijiwiki.com/wiki/主线)：屋山开图与加入门派的区别。
- [风起南诏攻略](https://www.taptap.cn/moment/676903581193864620)、[大理](https://wiki.biligame.com/yanyu/大理)：剧情路线。
- [沧州详细流程](https://yanyu.huijiwiki.com/wiki/沧州)、[洛阳](https://wiki.biligame.com/yanyu/洛阳)：诏书后开启路线。
- [沧州流程视频](https://www.bilibili.com/video/BV1HseizrENh/)：2025-08-23发布，找到视频页面但未取得与素材同版的证明，不作为1.125.73670视觉验收证据。

## 原始配置调查

whaleconfig.json 只含引擎初始化配置，确认设计分辨率1138×640，未包含地区表。src_whale64 的数据并非明文。进一步扫描原库的字符串，找到 WhaleReader/WhaleReaderAndroid、encodewhale/decodewhale 和 src_whale64 路径，但尚未恢复相应读取算法及地区原文。没有安装、运行原客户端，也没有执行这些二进制文件。

[版本日志](https://m.3839.com/gamehistorylog/112843.htm)可查到1.125.73670，但无法据此认定不同日期视频属于该版本。原始地区文本、引擎标记坐标和同版连续实机仍是明确缺口。

## 测试

七组均通过：test-world-map、test-world-map-calibration、test-world-map-unlocks、test-world-map-integration、test-world-map-touch、test-world-map-gates、test-world-map-gates-browser。

新增验证：33项介绍和建议等级逐一点击；3个剧情地区初始阻挡；仅等级100不开放；开放不等于到访；开放后刷新保持未到访；全地区点亮后刷新保持33项；旧到访记录兼容；包裹和主线进度不变；详情返回正常。新模型测试先失败后通过。

浏览器截图：work/world-map-cangzhou-detail.png。全部测试使用独立新上下文，未重置用户存档。
