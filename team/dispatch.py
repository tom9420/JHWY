"""Read-only work intake, professional authorship checks and resumption hints.

This module neither starts agents nor substitutes evidence review.
"""
import re
import hashlib
import json
from professions import complete


def require(ok, message):
    if not ok:
        raise ValueError(message)


def template():
    # The coordinator cannot add a preferred solution or sign this proposal.
    return dict(dispatch=dict(goal="", source="", baseline="", scope="", excluded="",
                              constraints=[], deliverables=[], owner_role=""),
                confirmation=dict(source="",sha256=""), rework=[], monitor=[],
                proposal=dict(actor="", decision="", rationale="", evidence="", version=""))


def pauses(state, rows):
    keys = state.get("paused", [])
    require(isinstance(keys, list) and all(isinstance(k, str) and (k == "*" or k in rows)
                                          for k in keys), "paused 只能包含任务号或 *")
    return set(rows) if "*" in keys else set(keys)


def authorize(k, row, paused):
    require(k not in paused, k+" 用户暂停，仅可核对及交接")
    require(row["enabled"], k+" 未纳入本期")


def packet(k, row, record, locator):
    job = record.get("dispatch")
    require(isinstance(job, dict) and set(job) == set(template()["dispatch"]),
            k+" 派单只允许中立字段，禁止夹带方案")
    require(job["owner_role"] in row["make"], k+" 专业主责必须来自制作岗位")
    require(all(isinstance(job[name], str) and job[name].strip()
                and job[name].strip().casefold() not in {"todo","tbd","pending","待补","占位"}
                for name in ("goal", "scope", "excluded")),
            k+" 缺目标、范围或排除项")
    require(all(locator(job[name]) for name in ("source", "baseline")),
            k+" 缺原始需求或批准基线定位")
    outputs = job["deliverables"]
    require(isinstance(outputs, list) and outputs and all(isinstance(o, str) and o.strip() for o in outputs),
            k+" 需列交付物")
    require(isinstance(job["constraints"], list), k+" 约束必须为数组")
    for constraint in job["constraints"]:
        require(isinstance(constraint, dict) and set(constraint) == {"text", "source"}
                and isinstance(constraint["text"], str) and constraint["text"].strip()
                and locator(constraint["source"]), k+" 每项约束须附来源")
    # Leave professional allocation out of the user's confirmation, never their words.
    raw={key:value for key,value in job.items() if key!="owner_role"}
    encoded=json.dumps(raw,sort_keys=True,separators=(",",":"),ensure_ascii=False).encode()
    return dict(original=raw,sha256=hashlib.sha256(encoded).hexdigest())


def intake(k, row, record, locator):
    sent=packet(k,row,record,locator)
    ack=record.get("confirmation")
    require(isinstance(ack,dict) and set(ack)=={"source","sha256"} and
            locator(ack.get("source")) and ack.get("sha256")==sent["sha256"],
            k+" 缺对应原文的用户确认或确认后内容已更改")
    return record["dispatch"]["owner_role"]


def person(actor):
    require(isinstance(actor, str), "缺实例身份")
    name = actor.strip().casefold().removeprefix("agent:")
    require(re.fullmatch(r"/root/[a-z0-9_-]+", name), "仅接受独立子实例，禁止总控制作或代审")
    return name


def proposal(k, row, record, locator, version, formal=False):
    role = intake(k, row, record, locator)
    p = record.get("proposal")
    require(isinstance(p, dict) and p.get("version") == version
            and isinstance(version, str) and re.fullmatch("[0-9a-f]{40}|[0-9a-f]{64}", version)
            and complete(p.get("decision")) and complete(p.get("rationale"))
            and locator(p.get("evidence")), k+" 缺同版专业主责决策、理由或原稿定位")
    owner = person(p.get("actor"))
    if formal:
        require(person(record["make"][role]["actor"]) == owner, k+" 方案与制作主责不一致")
    return owner


def defects(items, version, locator, makers, reviewers, *, visual=False):
    """Use the same retest predicate when scheduling and when accepting."""
    require(isinstance(items,list),"缺陷台账必须是数组")
    seen=set()
    outstanding=[]
    for d in items:
        require(isinstance(d,dict),"缺陷记录格式错误")
        key=d.get("id")
        require(isinstance(key,str) and key.strip() and key.strip() not in seen,"缺陷编号为空或重复")
        seen.add(key.strip())
        owner=person(d.get("owner"))
        require(owner in makers and locator(d.get("source")),key+" 缺真实退件或责任实例")
        state=d.get("status")
        require(state in ("OPEN","FIXED","CLOSED"),key+" 非法退件状态")
        reason="原作者返工"
        if state!="OPEN":
            try:
                fix=d.get("fix")
                require(isinstance(fix,dict) and version and fix.get("version")==version
                        and locator(fix.get("evidence")),key+" 缺同版修复依据")
                require(state=="CLOSED",key+" 修复后须独立复测")
                rt=d.get("retest")
                require(isinstance(rt,dict) and rt.get("role") in reviewers,key+" 缺复核岗位")
                reviewer=reviewers[rt["role"]]
                require(isinstance(reviewer,dict) and person(rt.get("actor"))==person(reviewer.get("actor"))
                        and person(rt["actor"]) not in makers,key+" 复测人不独立或不匹配")
                if visual:
                    require(rt.get("revision")==reviewer.get("revision") and rt.get("sha256")==version,
                            key+" 审图复测版本错位")
                else:
                    require(rt.get("version")==version,key+" 正式复测版本错位")
                require(rt.get("result")=="PASS" and complete(rt.get("finding")) and locator(rt.get("evidence")),
                        key+" 缺复测证据")
                continue
            except ValueError as exc:
                reason=str(exc)
        outstanding.append(dict(id=key,owner=owner,source=d["source"],
                                owner_role=d.get("owner_role"),reason=reason))
    return outstanding


def match_rejections(k,record,info,closing=True):
    """Every monitored return must belong to a unique, independently tested issue."""
    tracked=info.get("rejected",{})
    issues=list(record.get("rework",[]))
    if k=="C12":
        issues.extend(record.get("submission",{}).get("defects",[]))
    if closing:
        require(len(issues)==len(tracked),k+" 缺监控退件或关联缺陷")
    for key,events in tracked.items():
        found=[d for d in issues if d.get("id")==key]
        require(len(found)==1 and events["reject"]["source"]==found[0].get("source"),
                key+" 退件未唯一关联本轮缺陷与来源")
        issue=found[0]
        if not closing and issue.get("status")!="CLOSED":
            owner=person(events["reject"]["actor"])
            replacements=info.get("replacements",{})
            while owner in replacements:
                owner=replacements[owner]
            require(owner==person(issue.get("owner")),key+" 退件责任不符，换岗须有交接证据")
            continue
        require(issue.get("status")=="CLOSED",key+" 退件尚未关闭")
        for stage,owner in (("fix",issue.get("owner")),("retest",issue.get("retest",{}).get("actor"))):
            event=events.get(stage)
            receipt=issue.get(stage,{})
            require(event and person(event["actor"])==person(owner)
                    and event["version"]==issue["fix"]["version"]
                    and event["source"]==receipt.get("evidence"),key+" 监控与回执不符 "+stage)


def formal_issues(row,r,locator,closing=False):
    items=r.get("rework",[])
    require(isinstance(items,list),"rework 须为数组")
    if not items:
        return []
    makers=set()
    for d in items:
        require(isinstance(d,dict) and d.get("owner_role") in row["make"],"退件责任岗须来自制作组")
        owner=person(d.get("owner"))
        if closing:
            require(owner==person(r["make"][d["owner_role"]]["actor"]),"退件责任与实际制作不符")
        makers.add(owner)
    for entry in r.get("make",{}).values():
        if entry.get("actor"):
            makers.add(person(entry["actor"]))
    reviewers={name:r.get(stage,{}).get(name,{}) for stage in ("review","accept") for name in row[stage]}
    return defects(items,r.get("candidate"),locator,makers,reviewers)


def pending(k, row, record, paused, passed, locator):
    """Report facts only; no command here is permission to resume work."""
    status = record.get("status", "PENDING")
    import submission
    try:
        outstanding=formal_issues(row,record,locator)
        if "submission" in record:
            outstanding+=submission.unresolved(record,locator)
    except (KeyError,TypeError,ValueError,AttributeError) as exc:
        outstanding=[dict(reason=str(exc))]
    result = dict(task=k, status=status, missing=sorted(set(row["deps"])-passed),
                  defects=outstanding, issues=record.get("open_issues", []))
    if k in paused:
        result["action"] = "用户暂停，禁止派工、开工和送审"
    elif not row["enabled"]:
        result["action"] = "未启用"
    elif status == "BLOCK":
        result["action"] = "核实阻塞原因，不自动放行"
    else:
        try:
            result["owner_role"] = intake(k, row, record, locator)
            if status=="REWORK" and not outstanding:
                result["action"]="核实闭环证据，仅可另验送审资格或补充真实退件"
            elif any("owner" not in d for d in outstanding):
                result["action"]="核实责任归属或缺失复核，缺证不得推进"
            elif outstanding:
                result["action"] = "核实退回项，重新派工并独立复审"
            elif result["missing"]:
                result["action"] = "核对前置，仅可做已获准的准备"
            else:
                result["action"] = "核对实例回执、专业方案和本阶段独审，不能凭派单视为完成"
        except ValueError as exc:
            result["action"] = str(exc)
    return result
