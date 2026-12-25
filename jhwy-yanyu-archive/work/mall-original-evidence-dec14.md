# 商城原版布局恢复证据（2026-12-14）

## 版本和来源

官方资源索引 `work/yanyu-official-asset-index.json` 对应 `YanYu_LanJing_1.125.73676.apk`。从官网 https://yyjh.whalegame.cn/ 获取当次官方 APK URL，校验包名仍相同后按 ZIP 条目范围读取。没有执行 APK、游戏脚本，也没有以小米版73670素材或公开截图替代坐标证据。

新增原始布局在 `work/asset-audit/assets/res_encrypt/module/goldShop/`；解密后的可读 Cocos Studio 布局在 `work/mall-original/`。

| 文件 | 原文件SHA256 |
|---|---|
| goldShop.lua | 4fbb46b3db7f0257d28a553c191ce44e57cb015763da015405c075c67bb291d0 |
| goldShop_1shangcheng.lua | aaf440f733240173879d9815c72a744d5317d5114e7e4d77af7ff1cbfdb84908 |
| goldShop_bar.lua | 0f9341688e6fd59a5c6f9e3a8c914a971a31d56547ddf0a0bf28d800a6c7d14c |
| goldShop_dlg.lua | 2a09cbab999bff1bd3709f0740f5076ec5e4018fa82b9378e63d09ef88d33a71 |

抓取/解密/贴图恢复脚本：`work/fetch-mall-layouts.py`、`work/decode-mall-layout.py`、`work/fetch-mall-art.py`、`work/export-mall-art.py`。贴图来源和图集 frame 存于 `demo/assets/mall/source.json`。

## 确认的原版结构

- goldShop.lua:1138×640舞台，bg_01整屏，bg_07右侧纸底(812,320) 369×523，左下pic_goldshop；商/城文字、右侧商城/充值/会员页签；关闭中心(1080,73)，70×70。
- goldShop_1shangcheng.lua:原分类1每日热卖、2消耗、3材料、4其他、5积分、6服装、7伙伴。主分类横排115×52；积分在上方135×52。滚动商品区左181.5、原下121、775×375。当前元宝在下方。
- goldShop_bar.lua:378×136商品卡，图标中心(52,85)，名称(98,106)，270×45裁剪描述，右下元宝价格。商城控制器 `wapp__module__shop-0c795b9b` 提供分类切换、列表和JHBuyDialog；商品卡控制器 `59688133` 提供名称/描述/货币贴图。
- goldShop_dlg.lua:中心510×320弹窗，原bg_09旋转90度且Y翻转；道具图/名称/单价/描述，最少/减/加/最多数量箭头，总花费，确认购买，右上关闭。
- 商品66/67仍由原表 `10ccda7a` 对应3735/3736、100/400元宝，category4现已准确显示“其他”。

## 实现与边界

改动仅商城shared文件、商城资产及work证据/测试；host由主代理维护。坐标从Cocos左下原点转换为CSS左上原点。两host1138×640统一整体缩放；没有叠加vw/vh小屏缩放。按钮使用原贴图。

不是完整原版商城、也不宣称逐像素1:1：只上架已核实的两种傀儡；其他原分类明确显示试玩暂未开放；充值/会员禁用。原布局九宫格纸底用CSS伸缩/旋转近似，字体由host渲染；试玩赠送和傀儡管理是底部本地扩展。没有伪造其他商品、限购和充值。原服务器回档警告不适用于本地试玩，未照抄成误导提示。

## 复核

- `node work/test-shared-mall.cjs`：币种独立、数量非法拒绝、余额不足、包裹容量、叠加、库存、保存失败回滚通过。
- `node work/test-mall-original-host.cjs`：646×393南阳/忘忧村两host赠送一次、购买、部署、手采禁用、重复收取无重复奖励、刷新持久化通过。
- `node work/test-mall-original-layout.cjs`：两host7分类切换、两张原商品卡、所有分类/商品/关闭/管理/数量/购买按钮边界及真实点击命中；最大可买数量5、合计500、超余额禁购、小数禁购、取消不扣款通过。真实坐标doubleclick确认只扣100；再次独立打开购买仍可再扣100。
- 购买事件检查mask连接与button.disabled，提交前禁用，失败恢复有效性检查，防止旧窗口重复提交。
- 截图 `work/mall-original-list-{nyz,wyc}.png`、`work/mall-original-detail-{nyz,wyc}.png`。
- 测试仅隔离浏览器?playtest=1 sessionStorage；未改用户活动存档。

另为主代理导出原世界地图一键收取图 `demo/assets/jianghu/mall/common_simple__btn_getres.png`：原common_simple图集frame {{1830,437},{70,70}}，无旋转。
