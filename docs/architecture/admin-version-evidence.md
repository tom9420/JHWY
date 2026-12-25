# JHWY 管理平台 · 版本核对单

2026-12-25 · JHWY-ARCH-001 · 配套[架构师评审稿](admin-platform.md)。仅针对运营管理平台。下表是本轮官方资料核查记录，未经本项目编译、依赖扫描或部署验证。

| 核对项 | 上游可核实事实 | 进入实施的条件 |
|---|---|---|
| 若依后端 | [RuoYi-Vue 分支说明](https://github.com/yangzongzhuan/RuoYi-Vue) 将 Boot 4 作为主分支。[POM](https://github.com/yangzongzhuan/RuoYi-Vue/blob/master/pom.xml) 页面声明 3.9.3、Java 17、Boot 4.1.2、MyBatis Starter 4.1.0、Druid 1.2.28、PageHelper Starter 4.1.1 | Java 21 是项目选型。先核对 compiler release、CI JDK 和运行镜像，再验证驱动、分页、序列化和连接回收。上游文件版本不等同已验证的发布标签 |
| Spring Boot | [系统要求](https://docs.spring.io/spring-boot/4.1/system-requirements.html) 覆盖 Java 21。[官方安全公告](https://spring.io/security/cve-2026-59412/) 列出 4.1.0 至 4.1.2，4.1.3 为开源修复版 | 4.1.2 只作差异对比。候选基线至少 4.1.3，锁版前复核所有相关公告，重跑代理访问、鉴权、Actuator 暴露范围及登录回归 |
| 若依前端 | [RuoYi-Vue3 清单](https://github.com/yangzongzhuan/RuoYi-Vue3/blob/master/package.json) 页面声明 3.9.3、Vue 3.5.46、Element Plus 2.14.4、Vite 6.4.6。[Vite 维护策略](https://vite.dev/releases) 列出 6.4 安全回补，[Node 24 LTS](https://nodejs.org/en/blog/release/v24.11.0) | 核对 Vue 插件和包管理器约束，冻结锁文件并做干净构建、依赖审计、动态路由和资源路径回归。生产不启动开发服务器 |
| 数据依赖 | [MySQL 8.4 LTS](https://dev.mysql.com/downloads/mysql/8.4.html) 与 [Redis 版本周期](https://redis.io/docs/latest/operate/oss_and_stack/install/version-mgmt/) 分别核准。Redis 8.2 Extended 的官方页面列明支持至 2030-09-01 | 复核供应商可用版本、命令兼容性和授权，按实际拓扑演练切换、备份恢复、鉴权缓存失效 |
| 代理与构建 | [Nginx 公告](https://nginx.org/en/security_advisories.html)、[Maven 官方下载](https://maven.apache.org/download.cgi)、[Ubuntu 24.04 LTS](https://documentation.ubuntu.com/release-notes/24.04/) | 若自管 Nginx 1.30，按本次查到的修复范围选择 1.30.9 或同线后续修复版，核准制品存在性与签名。若使用托管网关，验证其补丁责任与暴露面 |

## 正式锁版证据

分别记录前后端来源、完整提交 SHA、许可证及本地改动清单。主分支 URL 用于溯源，不直接作为构建输入。保存 Maven Wrapper 校验值、effective POM、依赖树、前端锁文件、基础镜像摘要和软件物料清单。部署使用同一制品摘要逐级晋升。未核实的制品、回滚路径或已知高危风险必须列为阻断项，禁止以浮动 latest 代替确认版本。

本轮没有锁定上游提交、构建镜像、运行迁移或改动服务器。若官方文档与实际仓库标签不同，以可复现的来源提交和核验后的发布物为准。
