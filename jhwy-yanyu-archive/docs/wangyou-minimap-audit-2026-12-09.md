# 忘忧村区域小地图入口核查（2026-12-09）

## 本轮决定

依据官方 1.125.73676 客户端主界面、地图面板与设置实现，未发现独立区域小地图入口。本轮不新增自创入口，不修改游戏功能代码。此结论限定于已检查的客户端实现，不能冒充同版实机验收。

## 可复查证据

- `work/village-layout-source/MainScene.lua:344`：city为cc.Node；name_city和coordinate为ccui.Text，没有启用触摸。相邻clock控件明确启用了触摸，可排除把所有控件一概判成不可点击的误读。
- `work/whale-probe/tables/wapp__module__main-50d02a4e.json` prototype76：updateMapPosUI更新地名和坐标；prototype96：btn_main_map绑定onMap；prototype109：onMap创建app/module/map/JHMapPanel。
- `work/whale-probe/tables/wapp__module__map-30deb494.json` prototype0：JHMapPanel加载module/map/Map，包含worldmap、区域介绍、定位与采集傀儡收取，是世界地图。
- main prototype36：CityMapVisible仅对m_Map调用setVisible，不能凭事件名称认定小地图功能。
- `work/whale-probe/tables/wapp__module__setting-2e925322.json` prototype18：设置tmx_scale并派发MapScale，用于探索场景缩放，不创建地图窗口。
- MainScene.lua密文SHA256：1b6f256ebf06e6062b83cf2894e25ba4dad29f5f159be61d43fb9ec789427e0b。
- setting.whale SHA256：5c0ccb4dd329ea5b930f1e1ede906458ed192bd26c22f9324a7840fa099cd53f。

## 外部渠道及适用边界

- App Store玩家2020/10/01评论明确提到只有大地图，没有单地区小地图：https://apps.apple.com/cn/app/烟雨江湖/id1464655502?platform=iphone&see-all=reviews 。年代不同，只作历史旁证。
- TapTap2024/03/17反馈“游戏没有小地图了”：https://www.taptap.cn/moment/518402645023524883 。没有版本号，不能证明本版本曾移除功能。
- GitHub图像识别工具把坐标OCR命名为minimap_coord：https://github.com/bwnotfound/yyjh_assistant 。这不是独立区域图存在的证据。
- B站忘忧村主线及YouTube界面教学搜索结果均未确认1.125.73676版本；未当作同版实机对照。版本历史页面：https://m.3839.com/gamehistorylog/112843.htm 。没有取得带明确版本号的同版实机。

## 验证

本轮未改功能代码，因此没有虚构“小地图打开/关闭测试”。重新运行test-village-runtime-ui.cjs通过：途中改路、洞口自动进入、洞内刷新、连续采集、取消、耗尽退出、中途刷新不重复奖励、免费突破UI与恢复。试玩HTTP返回200。完整0–29主线沿用上一轮同一份功能代码已通过的结果，不声称本轮重新通关。
