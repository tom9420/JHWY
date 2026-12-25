# 江湖未央 · Java 与 Cocos 架构

基线 aa9a44c525c1cf941ec6cec7c59212366cf23af7。2026-12-25 确认管理平台和游戏服务 V4 技术方向。仓库尚无已实施的服务端表、路由或实测能力。架构决策与开发批次、发布审批分别记录。

| 范围 | 文档 | 约束 |
|---|---|---|
| JHWY-ARCH-001 | [若依管理平台](admin-platform.md) · [版本核对单](admin-version-evidence.md) | 员工身份独立，仅使用管理库，操作游戏数据经受控接口 |
| JHWY-ARCH-002 | [游戏服务 V4](game-v4.md) · [离线评审页](JHWY-ARCH-002-V4.html) | HTTPS，游戏与订单两个应用，普通游戏状态在 Valkey |
| JHWY-CLIENT-ARCH-001 | [Cocos V1](cocos-platform-review.md) · [地图与战斗](cocos-world-review.md) · [离线合订版](JHWY-Cocos-V1.html) | 技术方向已确认，菱形格与群战按归档行为修订，实机待验 |
| 共享基础设施 | [环境、备份和恢复](game-v4-ops.md) | 试运营起 MySQL 三成员单写主，四库分权，每机本地 Router |
| 验收 | [全局约束](system-requirements.md) · [容量与扩容](game-v4-scale.md) | 峰值目标按真实样本压测，不能直接作为采购清单 |
| 工程治理 | [Java 评审规范](review.md) | 独立审查、证据留存、禁止自动合并 |

旧版 V1 至 V3 仅供历史对照。HTML 为审阅快照，细节以本目录 Markdown 为准。变更 DDL、鉴权、依赖或路由时核对基线差异并同步本索引和相关域文档。
