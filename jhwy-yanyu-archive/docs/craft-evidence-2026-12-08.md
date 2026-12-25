# 技艺页交付记录

范围：仅替换 wangyou-story.js 的 craft 入口，新增 wangyou-craft.js、wangyou-craft-ui.js 和限定 .ws-craft 的样式。其他功能页、角色计算器、酒艺计算器未修改。

## 已接通
原图技能图标、列表底图、勾选、侧边标签；左详情右双列；普通技艺/秘技切换；详情与经验弹窗；选中与人物记忆；激活/停用写入已有 cultivation.activeSecrets（ID/Level），由既有属性公式读取；同一秘技占用检查、每人四门上限。独立试玩含10技艺和3秘技，正常游戏只展示已有内容。
酒艺详情进入已有包裹饮酒，等级经验共用 arts.酒艺/wineExperience。测试180/210饮用一瓶后升级66级、20/214，存档剩酒9瓶，刷新一致。其他技艺进度读取 craftProgress[name] 中已有xp/required；未记录的阈值不编造，300级显示满条。未新增钓鱼、炼丹、读书等场景玩法。

## 证据
- 原图参考：demo/review/ui/craft-reference.jpg，版本未知。左详情、经验、右双列和侧边页签据此调整，不能声称同版像素完全一致。
- https://jingyan.baidu.com/article/d2b1d1028ac6b41d7f37d442.html ：1.58.92 的秘技页操作为选择人物、选择秘技、激活；与本地素材版本不同，仅用于交互核对。
- https://wiki.biligame.com/yanyu/技艺与秘技 ：生活技艺与可激活秘技分类。
- https://wiki.biligame.com/yanyu/酒艺 ：已有酒艺经验数据依据，沿用现有 drink 实现。
- 秘技元数据复用 work/role-research/life_hedao_data.js 对应现有属性计算器数据。不是本轮恢复原包所得。

## 验证
work/test-craft.cjs：酒艺经验、激活停用、跨人物占用、非法人物、序列化、空列表、四门上限。
work/test-craft-browser.cjs：逐点10项详情及经验，3秘技激活，人物切换，占用提示，停用后交给伙伴，刷新恢复；完整饮酒链与升级后刷新；空列表；返回；1080x486截图。无页面及资源错误。
回归 test-ui-interactions.cjs、test-wangyou-story.cjs、test-kungfu-training.cjs 全部通过。
独立保存键 wangyou-craft-review-v1；测试预置不写正式存档。

试玩 /craft-review.html；同尺寸对比 /craft-compare.html；截图 work/craft-1080x486.png。
