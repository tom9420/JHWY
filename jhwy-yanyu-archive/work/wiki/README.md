# 烟雨江湖本地资料库

开发前先查这里。双击 查询.cmd 可反复搜索，回车退出。在 game 根目录也可用以下命令。

~~~powershell
python -B work/wiki/query.py 赵月芙
python -B work/wiki/query.py 泠月宫 --kind Wiki --full
python -B work/wiki/query.py 31202
python -B work/wiki/query.py 登录 --kind 截图标注
python -B work/wiki/query.py map_lingyue --kind 本地地点 --limit 50
~~~

输入一个连续词组。换用别名、地图编号和人物编号交叉查找。两字以内按子串匹配，长词用 SQLite FTS5。默认显示前 12 条及片段。路径相对 game 根目录，图片的来源和本地副本见 images.json。先从截图标注取得证据图文件名，再按文件名找图片。

## 证据范围

- 2026-12-23 补查的 web-notes.json 保存部分章节、资源坐标、难度和泠月宫日常核对笔记。用 python -B work/wiki/query.py 明月峰 --kind 网页摘记 --full 查询。检索行号仅对应当天网页工具返回的文本，表列数值可能是资源量等不同含义，空值表示未提取。坐标可能属于子场景，采用前需回看原表。
- web-media.json 对应网页检索得到的图片地址及引用页，可能为缩略图。只取得链接时仍列入待采，不计入本地图片。网页摘记也不从正文待采清单中扣除。

- wiki.db 保存正文、数据和来源索引。Wiki源码来自项目已有的页面修订，可能引用未展开的模板。Wiki正文来自已有的页面快照。修订号与游戏客户端版本分别核对。
- web.json 来自 2026-12-23 对 [烟雨江湖 BWIKI](https://wiki.biligame.com/yanyu/首页) 导航的检索。网页索引只保留链接、部分章节及坐标附近的文字，可能截断或跨地图。回看原段落再采用。Wiki核对笔记另列来源。
- 本地表、项目配置、项目核对记录各自独立，存在范围重叠和版本差异。截图证据中包含宣传拼图，逐张核对来源。试玩截图不能充当原版实机证据。
- images 按文件内容去重。images.json 保存来源、尺寸和路径。errors.json 记录无法读取的文件，不计入可用图片。status.json 为最近建库统计。
- pages-todo.json 和 media-todo.json 只列当前发现的缺口，可能有别名、缩略图和重复引用。未完成全站枚举前无法计算全站覆盖率。首次建库时终端 DNS 解析失败，尚无本次在线同步的 Wiki 图片。

## 维护

在根目录运行 python -B work/wiki/sync.py 或双击 同步.cmd。Python 3.12 使用项目 work/pydeps 中的 BeautifulSoup 和 Pillow。网络可用时按站点访问规则枚举主名字空间、页面配图及文件列表，保留页面修订和来源，支持续采。只处理可读取的公开位图。遇到网络中断请查看 sync-errors.json，恢复连接后重新运行。实际站点接口尚待联网验证。关闭查询窗口后再更新，避免 Windows 锁住数据库。

仅重建本地索引可运行 python -B work/wiki/build.py。保留 work 下的原始资料、下载目录内的烟雨江湖资料以及本目录，避免丢失来源。不要同时运行多个构建。离线测试用 python -B work/wiki/test_sync.py。项目默认忽略 work 下的本地文件，换机时另行备份。

