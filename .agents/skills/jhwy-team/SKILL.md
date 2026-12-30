---
name: jhwy-team
description: JHWY 开发、复工、策划、美术、审查与交付时加载项目任务和专业操作要求。
---

1. 在开发分支根读 AGENTS.md、team/README.md。运行 python -B team/check.py，核当前用户指令、任务原行、启用范围与已登记证据。先对用户要求，后对交接。不得把旧方案自动转为发布授权。
2. 运行 python -B team/check.py C19 brief（替换为本任务）。按阶段分派给独立实例。主智能体承担项目调度，不占制作人席位。给每人 task、candidate、stage、原始目标、排除项、可写文件、知识条目、上游证据和失败处理。任务外专项只调 role 命令，不能当正式回执。按可用并发槽分波，禁止为填名额在本机同时起构建进程。
3. 逐项验证条目 sources 中的相关原文，具体版本、玩家操作及边界以任务和批准方案为准。method 用于制作，example 仅给推演输入，output 列交付字段，reject 要有反例，verify 由独立验收者重走。遇到来源缺失、版本冲突先明确受影响范围。不得编造测试或用样例充当实际结果。
4. 先给方案及失败用例，审核按证据退回，原作者修后换候选并独立复测。主图、动作、Java 授权保留原门禁。受阻仅做允许的准备。制作、审核、验收不得共用身份，玩家身份不能替代真实用户。
5. python -B team/check.py C19 draft 仅输出空模板。按 team/README.md 登记新旧差异和事实，保留退回历史。python -B team/test_check.py、python -B team/check.py 及交付阶段 delivery 失败时不得宣布通过。交接更新 team/resume.json、team/records/任务号.json。跨会话恢复时先核分支、候选和未决项。
