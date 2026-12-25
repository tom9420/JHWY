# 炼丹窗口细化（2026-12-11）

仅修改 `demo/jianghu-alchemy-view.js`、`demo/jianghu-alchemy.css`；原子炉仓接口 `setIngredients` 由主代理提供。

## 原版依据

- `work/alchemy-source/general-coordinates.json`：depot为255×400、六槽；depot3为650×420，包裹视口556×306；药方700×440，原标题饰线、选中墨条、炉纹已使用导出的素材。
- `work/alchemy-source/depot-interaction-evidence.txt`：JHChatDepotAndBag PROTO18 默认点包裹调用moveToDepotItem；PROTO8点炉槽调用recvOneDepotItem；PROTO6退出只执行回调/关闭。只有home且数量>10分支弹数量框，因此炼丹移除额外数量框与底部三按钮。
- `general-evidence.txt` JHDrugBook PROTO4先recvDepotAll；打开药方现归还尚未开火的炉材，失败则不打开。药方使用已知列表，批量限min(99,available)，确认直接入炉并关闭。
- `liandan.lua`字体为fonts/font_fz_1.TTF；已显式使用工作区现有原字体，保留原按钮位置、火候/动画与自动结算。

## 修改效果

点包裹药材每次入一份并立即持久化；点炉槽每次返一份；关闭/重开选材保留炉仓，不再丢失草稿。包裹余量随即更新。开始炼制后仍禁止改材。选材双栏没有另加的底部操作栏；使用原红叉返回。

## 验证

- `node work/test-alchemy-general-ui.cjs`：通过，7次当归+3次金银花，关闭重开保留、退1、药方自动归还、known-only、批量与开火锁定。
- `node work/test-life-alchemy-general-host.cjs`：通过，隔离Edge副本真实逐次选12甘草+6当归、扇火、获得4止血散、经验、药方记录和刷新恢复。
- `node work/test-life-alchemy-current.cjs`：旧副本通过真实开火续接/交差；支持LIFE_SAVE指定当前快照，当前快照复测另报。
- 截图：`work/alchemy-polished-select.png`、`work/alchemy-polished-book.png`、`work/life-alchemy-general-book.png`。均未访问真实浏览器存档。
`LIFE_SAVE=work/life-polish-active-copy.json node work/test-life-alchemy-current.cjs` 当前快照最终通过：先正常寻路到郎中，选材/退材/真实扇火/刷新续接/成功自动结算/known药方/交差铜钱/再次刷新均通过。
