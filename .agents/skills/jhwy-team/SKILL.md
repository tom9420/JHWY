---
name: jhwy-team
description: JHWY 开发、复工、策划、美术、审查与交付时加载项目任务和专业操作要求。
---

1. 先读 AGENTS.md、team/README.md、team/monitor.md。运行 python -B team/check.py 和 python -B team/check.py queue。核对最新用户指令、paused、审批、原始材料、候选、实例列表和监控事件。暂停时停止相应在途工作，只清点交接，不得因会话恢复自动复工。
2. 总控职责一。用 python -B team/check.py 编号 dispatch 核对原任务，整理用户原始需求、目标和限制。运行 python -B team/check.py 编号 digest，先给用户看完整内容并由用户确认，保存真实出处和摘要。同文已有明确确认不必重复。通过 python -B team/check.py 编号 assign 后按原文转交，不能增加设计要求。按编号 brief 和同名岗位配置传递原有职责，专业主责独立决策、签署、开发，不得由总控代作。
3. 总控职责二。按 team/monitor.md 在派工前后、执行中、回执时、恢复和异常时检查实例状态、工作重叠、可见消耗和 Token，留真实记录。异常及时停止相关作业，核查异常退出遗留内容。未知不记零。脚本不会替总控启动实例或持续巡检。
4. 总控职责三。核证流转。缺证不放行，冲突暂停，独审退回后只判断责任归属，原样转交，修订后按版本独立复测。未闭项有获准的有效下一步时继续转交，绕圈或无法解决须停下给用户，不得降标、改方案或代验。
5. C12 先经策划、独立美术和玩家体验复核，运行 python -B team/check.py C12 submit 后方能送图。用户亲自确认后按真实范围登记 visual。正式制作前运行 python -B team/check.py 编号 start 并核对依赖与授权。需求确认、制作人看图、Java MCP、正式交付各自有效，互不替代。
6. draft 仅为空模板。交接更新 team/records 和 team/resume.json。执行 python -B team/test_check.py、python -B team/test_monitor.py、python -B team/check.py 及交付阶段 delivery。禁止伪造状态或自动发布。
