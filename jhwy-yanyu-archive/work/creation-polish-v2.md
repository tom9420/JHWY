# 默认男角与创建页面第二版

日期：2026-12-04。用户已批准先做默认男角、创建首页与同尺寸对比，不接战斗。

## 参考与边界

使用已保存的 `01-appearance.jpg` 默认男角截图，来源 https://www.jinghua.cn/game/25971.html 。同尺寸对比仅展示这一张参考，不将女性录像画面拼作男角证据。截图本身没有可核验的客户端版本号；不能声称完成同版本原版资源复原。

参考游戏区域为原图 x=340、y=192、width=600、height≈338。对比页通过 CSS 在同一 1280×720 画布显示，保留原图红色攻略标注，不把标注移入 Demo。

## 修改

- 默认男角（男性、十项外观编号均为 1）改为透明 PNG；其他造型仍使用旧版，未宣称全部外观完成精修。
- 创建页卷轴采用独立位图底图；重新校准人物框、角色站位、进度、箭头、文字与按钮位置。
- 人物 PNG 实装宽205、高307，透明边缘包括在内。参考人物实际高度约108像素，放大到1280画布约230像素。
- `?portrait=default` 使用独立草稿键；`?compare=1` 每次从默认外观显示。常规创角草稿不被预览覆盖。
- `creation-compare.html` 为真实运行页面与原图的并排、透明叠加对照；不是把参考截图冒充实现。

## 资源与生成方式

使用内置图像生成工具，非 CLI。

- `demo/assets/creation-male-painted-v2.png`：1024×1536 RGBA。
- `demo/assets/creation-parchment-v2.png`：1672×941 RGB。
- `demo/assets/creation-reference-male.jpg`：1280×720，原始参考文件拷贝。

人物生成提示：Use the attached screenshot as the strict reference. Reconstruct only the default male inside the preview box on actual transparent background. Match short swept-back black hair, stern narrow eyes, angular face, three-quarter view facing screen right, compact shoulders and torso, bare upper body with painted shading, dark waist sash, worn grey-blue cloth trousers with folds and black calf-high boots. Full body, head about one fifth body height, arms relaxed, no weapon, no armor, no bun, no anime huge eyes. Hand-painted raster brush texture, fine warm charcoal outlines, desaturated skin and fabric. Display around 180 pixels tall; no flat vector or photoreal redesign.

卷轴生成提示：Reconstruct only the actual central game rectangle, discard outer letterboxing. 16:9 blank parchment UI backdrop, aged beige paper, scuffed brown borders, left rolled cylinder with maroon cord and detailed red silk tassel, cream vertical inset label without text, slate-blue painted background. Scroll x5%-94%, y6%-93%; paper working area x15%-91%, y11%-87%. Remove character, preview rectangle, buttons, feature rows, progress bar, icons, arrows, numbers, red annotation and watermarks. Keep center blank for real HTML controls. Hand-painted mottled fibers, no extra ornament or modern UI.

## 验证

- JavaScript 语法检查通过：creation.js、creation-figure.js。
- 浏览器实际完成默认人物 → 武林世家 → 闭门习武 → 绝世武功 → 命名；汇总正确显示16/11/8/8、闻鸡起舞及新位图人物。
- 返回四次到创建首页正常；姓名输入没有导致画面偏移。
- 并排对照、叠加模式实际点击检查；截图保存 work/creation-comparison-v2.jpg 与 work/creation-default-v2.jpg。
- 未修改战斗逻辑。

## 尚未达到的要求

这仍不是1：1：重绘脸型、头发轮廓、肌肉和布料细节、纸张纹理、字形存在差异。参考人物原始高度约108像素，不足以验证高清五官细节。其他外观尚未同级重绘。不能将本版称为原版全量素材或已通过1：1验收。
