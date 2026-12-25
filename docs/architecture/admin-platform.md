# JHWY 若依管理平台环境与部署设计

**状态**　v1.0，负责人已确认管理平台架构选型，未批准业务编码或生产发布。仅覆盖 `jhwy-admin` 及其基础设施。下列规格用于首轮预算和验证，尚未部署或实测。

主笔为 Java 架构师智能体。配套 [官方版本核对单](admin-version-evidence.md)。

> [V4 自建部署修订](game-v4.md)已确认。若依技术框架不变，原托管服务、独占数据库实例及物理预算由新方案替代。

## 1. 基线与取舍

采用官方 RuoYi-Vue 后端和 RuoYi-Vue3 JavaScript 前端。后端为独立部署的模块化单体，前端编译成静态资源。沿用上游主要依赖，减少升级时的适配工作。首期使用自建 Nginx、Docker 虚机与共享 InnoDB Cluster，无需为后台单独维护 Kubernetes、注册中心或消息集群。

| 层次 | 本轮上游快照或建议版本线 | 选用理由与约束 |
|---|---|---|
| 后端 | [RuoYi-Vue](https://github.com/yangzongzhuan/RuoYi-Vue/blob/master/pom.xml) 3.9.3，Spring Boot 4.1.2 | 沿用 MVC、Security 和 Boot 4 生态。项目采用 4.1.x，最低 4.1.3，实际发布按第 4 节锁定 |
| 数据访问 | MyBatis Spring Boot Starter 4.1.0、Druid 1.2.28、PageHelper Starter 4.1.1 | 保留上游连接池与分页配置，验证连接回收、分页及驱动兼容。关闭 Druid Web 监控入口 |
| 前端 | [RuoYi-Vue3](https://github.com/yangzongzhuan/RuoYi-Vue3/blob/master/package.json) 3.9.3，Vue 3.5.46、Element Plus 2.14.4、Vite 6.4.6 | 保持上游组件与插件组合。[Vite 6.4](https://vite.dev/releases) 处于安全回补阶段，退出支持前验证升级 |
| 构建与运行 | Linux x86-64，Ubuntu 24.04 LTS 主机，Temurin Java 21 LTS，Maven Wrapper 3.9.16，[Node.js 24 LTS](https://nodejs.org/en/blog/release/v24.11.0) + npm | CI 与本地使用相同工具链。生产应用镜像仅含 Java 运行时和应用，Node 与 Maven 只用于构建 |
| 容器和代理 | [Docker Engine 29.x](https://docs.docker.com/engine/release-notes/29/)、[Compose 插件](https://docs.docker.com/compose/releases/release-notes/)、[NGINX 1.30.x 稳定线](https://nginx.org/en/security_advisories.html) | NGINX 候选下限 1.30.9。Compose 管单机容器，生产由发布流水线逐台摘流、更新、验证再挂回，不依赖跨主机编排 |
| 持久化 | [MySQL 8.4 LTS](https://dev.mysql.com/doc/refman/8.4/en/mysql-releases.html)，InnoDB、utf8mb4、UTC | 与上游 MySQL 初始化脚本匹配，采用三成员单主、异机备份与时间点恢复，部署前验证严格 SQL 模式 |
| 缓存与会话 | [Redis Open Source 8.2 Extended](https://redis.io/docs/latest/operate/oss_and_stack/install/version-mgmt/)，支持至 2030-09-01 | 选择维护周期较长的版本线。独立进程、TLS、ACL、TTL 和 noeviction，容量不足时告警并拒绝无法安全完成的请求。V4 试运营为 C 机独立后台缓存，主从是扩容选项，实施前核查许可与维护期 |

## 2. 环境和部署

按 [V4 自建环境与恢复手册](game-v4-ops.md) 的五类环境隔离。开发可单机，试运营在 C 机部署若依 Java 服务、静态管理站点和独立缓存。管理域名仅允许办公网或 WireGuard 访问，员工身份与玩家身份隔离。前端构建后同源部署，保留两版静态资源用于回退。C 机退出时若依暂不可用，不阻断玩家侧的自动交易。管理站点需要高可用时再独立部署第二副本和缓存冗余。

通过本机 Router 使用 jhwy_admin。与账号、订单和经济库共用同一组三成员 MySQL，不共享账号、表、连接池和迁移权限。禁止后台直接写游戏 Valkey 或查改交易表。查询、封禁、补偿、查单通过内网管理 API 逐次核验员工、角色、区服与审批凭证。高风险操作双人复核，确认后改变名单或金额须重新审批。列表、导出和日志均脱敏，审计记录覆盖拒绝与失败。

## 3. 初始预算和验收

主机、磁盘与集群不重复采购。C 机内若依与缓存共用 6 GiB 起测预算，若依池上限先取 8。每次最多一个后台导出任务，使用游标分批查询独立报表投影。禁止大表扫描玩家主库。订单和经济事实由权威接口核对，报表显示数据截止时间。

按 100 人每 5 秒一次交互，每次两个请求估算 40 QPS，按三倍突发测试 120 QPS。预热后稳态 30 分钟，再测 15 分钟峰值。普通接口 P95 ≤ 300 ms，5xx 与超时合计 < 0.1% 为建议目标。同时压测玩家端和数据库切换，后台导出不得压垮交易。故障时先关批处理和导出。

## 4. 版本锁定与演进

1. 上表框架版本来自本轮两个官方 master 快照，链接会随分支移动。引入时分别记录完整提交 SHA、来源、许可证与本地差异，保留 MIT 声明。相同版本号不能替代两个提交标识。
2. 实装前核对[Spring 安全公告](https://spring.io/security)、上游发布记录及依赖扫描结果。按受支持版本线选取已修复相关风险且通过回归的精确补丁。[CVE-2026-59412](https://spring.io/security/cve-2026-59412/) 涉及 Boot 4.1.0 至 4.1.2 的 InetAddressFilter 零位掩码匹配。上游 4.1.2 仅作来源记录，禁止用于部署。4.1 线从开源修复版 4.1.3 起选取补丁，最终版本待项目验证后锁定。
3. 固定 JDK、Maven Wrapper 及校验值、Boot BOM、插件和非托管依赖版本，归档实际依赖树。前端锁定 Node、npm 和 package-lock.json，以 npm ci 构建。记录镜像摘要、静态包校验值、数据库迁移版本、自建引擎实装补丁和维护窗口，随发布保存软件物料清单。禁止浮动分支或 latest 镜像直接部署。
4. 每月检查维护期限和补丁，紧急安全修复单独验证。先在预发布验证构建、认证、缓存序列化、连接池、分页及静态资源兼容，再逐台更新。保留上一版制品，数据库先做向后兼容变更，完成回退演练后再清理旧结构。自建引擎升级单独演练恢复，避免依赖原地降级。
