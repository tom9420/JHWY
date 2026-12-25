# 商城原布局与大地图统一收取验收 — 2026-12-14

## 已交付
- 商城恢复官方1.125.73676 goldShop.lua / goldShop_1shangcheng.lua / goldShop_bar.lua / goldShop_dlg.lua的卷轴背景、七分类坐标、两列商品卡、510×320独立数量购买弹窗与原箭头/关闭/购买贴图。源码及逐项证据：work/mall-original-evidence-dec14.md。当前仅开放两款已核对傀儡，未开放商品/充值/会员不伪装成功。
- 大地图右下使用原Map.lua btn_getres素材与位置：1138×640舞台中心(1085.997,133.0001，自底向上)，70×70。原布局位于work/map-puppet-original，原图assets/jianghu/mall/common_simple__btn_getres.png。
- 点击一键收取，直接复用SharedGatherPuppet.collectAll及同一份gatherPuppets/villageResources/journey.resources；不再走旧模拟产出。地区详情列出两张地图资源点及库存，已放置点可收取、查看回收等待与回收。
- 资源点、商城管理、大地图显示同一份最近收益记录lastReceipt；读取/刷新不会再次发奖。管理入口不能远程新放置。
- 批量收取先在副本完成全部结算，再提交；满包、非法状态等失败不部分清空节点。空节点不重发、不覆盖上次收益。
- 购买成功后旧弹窗不能再次提交；失败恢复可操作。忘忧村所有普通保存同样阻止旧页覆盖更新的商城/傀儡记录。
- 章节收取继承的忘忧村傀儡时，铜矿、木料、药材统一转换数字物品ID，不生成copper/pine等旧别名库存。
- 已在南阳渡的存档，大地图当前位置正确显示南阳渡；没有推进地图或主线。

## 副本与隔离
本轮从最新试玩页只读导出work/map-mall-current-dec14.json，用户当时在南阳渡(12,34)，942文。原备份SHA256：5F4FB5028F3F55A4ABC97FD4E2D75E2B33069C2DED80817438F3676B14B2A6B9。

work/map-mall-active-dec14.json选取当前试玩层为输入；Edge测试在独立上下文导入，未连接或改写用户真实浏览器存档。测试夹具仅在隔离副本设置购买用元宝、位置、部署与资源库存。用户正式存档没有重置，也没有自动增加元宝或物品。

## 本轮实际通过测试
- test-mall-map-sequence.cjs（LIFE_SAVE=work/map-mall-active-dec14.json）：两host购买→放置→资源点收取→大地图一键收取→刷新再收取，余额与包裹不重复变动。
- test-mall-original-host.cjs：两host赠送一次、正确货币购买、放置、手采禁用、收取与刷新。
- test-mall-original-layout.cjs：646×393实际坐标检查分类、数量四箭头、关闭、确认；图片可见和命中正确；取消不扣款；真实双击仅扣一次，再次独立购买正常。
- test-world-puppet-host.cjs：两资源批量收取，空节点重复点击、刷新、返回现场收取，均不重复发奖；回收及刷新只返还一个。
- test-world-puppet-save-guards.cjs：旧标签普通地图保存/重复领取不能覆盖新档；章节收全部三类村资源无旧别名或NaN；旧独立大地图收益样本仍保留离线日志入口。
- test-gather-puppet-collect-all.cjs：批量原子性、满包中途失败、跨入口幂等、时间回退、未知部署保留、收据读写与保存失败回滚。
- test-shared-gather-puppet.cjs / test-shared-mall.cjs：原有傀儡与交易边界。
- test-shared-current.cjs / test-shared-nyz-gather.cjs：既有商店和采集回归。

已检查商城主窗/购买窗及大地图入口/详情/收益截图。收益详情纸底增加不透明底色，避免底图和地区说明穿透。

## 保留的边界
商城坐标、布局素材来自同版原文件；字体和九宫格纸底使用浏览器渲染，不能据此宣称逐像素1:1。试玩赠送/商城管理底栏属于明确的试玩扩展。大地图收益详情内容和回收入口接通，详情纸窗不是已确认的原版独立傀儡窗口。天工特殊傀儡仍不开放。本轮不扩展其他地图、商品目录或离线挂机规则。

试玩：http://127.0.0.1:4173/jianghu.html?playtest=1 。刷新当前页面加载新代码；商城选“其他”，大地图右下“收取资源”。
