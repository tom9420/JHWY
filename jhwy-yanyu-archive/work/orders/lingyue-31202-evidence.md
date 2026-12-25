# 明月山清晖殿 · 赵月芙交互核对

2026-12-22 · 只核对 NPC 领差、交差入口。尚未通过视觉验收。

## 可核对部分

- 地点表 work/chapter-40329fdc.json 将清晖殿记在 (23,16)，库房另在 (17,16)。work/orders/staff.cjs 已把赵月芙放在清晖殿。
- work/chapter-npc-master.json 的 31202 含开场白、外观、四个 31202 系列功能引用及 31220_9。数字后缀不能证明按钮顺序或功能名称。
- [2020-03-29 捉猴图文第一步](https://jingyan.baidu.com/article/bea41d43510a9bf5c51be6cd.html) 记录 (23,16) 找赵月芙选门派任务。[2022-04-21 图文第 3、4 步](https://jingyan.baidu.com/article/0aa2237588708fc9cd0d6459.html) 记录交付后再接任务。两者均未确认客户端版本，网页图片未取得可审阅像素。
- [捉猴视频](https://www.bilibili.com/video/BV1j14y1Q7qE/) 和 [木人任务视频](https://www.bilibili.com/video/BV1Eh411u7y6/) 为检索候选。未取得视频帧，无法标注赵月芙出现的时间点。
- 本地 [小环对话帧](../xiaohuan-original-dialogue.jpg) 来自 BV1ws4y197Ev 08:33。下载目录 14 类 UI 资料的截图证据 10.jpg 为家园汤锅选项，02.jpg 为宣传拼图。仅供检查通用资源，均不能证明赵月芙的专属布局。

## 本地加载链路

Play-lingyue.html → local/cache.js 的地图与 NPC → local/jianghu.js 的 npc、contact、book。源文件为 hooks.cjs，sync-daily.cjs 将其同步进离线入口。旧版点击后会进入未验收的管理面板。规则与结算位于 orders.cjs，后续可单独验证是否继续走原事务。

## 素材核验

[角色试渲染](lingyue-31202-preview.png) 使用配置 31202、发型表 061b0bc9 的 11、前发 41d8d360 的 10、用户已有小米版原图包中女装 clothes_203.png 和 APK 内可直接读取的同名 atlas。使用本地 JianghuNPC 待机骨骼，未加载战斗动作。属于角色素材预览，未确认眼部覆盖、头像裁剪和同版一致性。通用对话资源为 demo/assets/wangyou/ui/bg_chat.png 与 btn_wood_1.png。

仍待核对未入门、可接、进行中、可交及已结清状态，尤其是按钮顺序、纸框位置、头像和返回方式。现阶段不将其他场景的实机截图当作本场景对照。
