"""JHWY task routing and evidence checks. Python 3.11+, stdlib only."""
from pathlib import Path
import json
import re
import subprocess
import sys
import tomllib
import professions as skills
import submission
import dispatch
import monitor

ROOT = Path(__file__).resolve().parents[1]
TEAM = ROOT / "team"
PLAN = ROOT / "docs/planning/JHWY-123-v2.md"
ALIAS = {"java_arch": "java_architect"}
VISUAL = set("C04 C05 C09 C10 C11 C12 C13 C14 C15 C16 C17 C18 C19 C20 C21 C22 C23 C24 C25 C26 C27 C28 C29 C30 C31 C32 C38 C39".split())
JOIN = set("C19 C26 C30 C37 C38 C39 P06 T01 T02 T04 T06 T09".split())
def require(cond, why):
    if not cond:
        raise ValueError(why)

def git(*a):
    return subprocess.check_output(["git", *a], cwd=ROOT, text=True, encoding="utf8").strip()

def route(k):
    java = k[0] in "FSAGPX" or k == "D01"
    client = k.startswith("C") or k == "D01"
    visual = k in VISUAL or k.startswith("CX")
    dev, review = [], []
    accept = ["qa"]
    if java:
        dev.append("java_dev" if k not in ("F01","F02","F03","F04","F09","F10") else "system_planner")
        review.append("java_architect")
    if client:
        dev.append("cocos_dev")
        review.append("cocos_architect")
    if k in ("C01","C02","C03","C06","C19","C33","C34","C35"):
        dev.append("creator_entry")
    if client and k not in ("C01","C04","C12","C24","D01"):
        dev.append("cocos_build")
    if k[0] in "IT":
        dev.append("ops")
        review.append("java_architect")
    if k in JOIN or k in ("F08","I08"):
        review.extend(["java_architect","cocos_architect"])
    if k.startswith(("G","X")) or visual:
        dev.append("system_planner")
    if k in "G02 G03 G05 C04 C12 C13 C14 C16 C17 C18 C19 CX03 CX04".split():
        dev.append("level_planner")
    if k in "C04 C12 C13 C16 C19 C25".split():
        dev.append("scene_artist")
    if k in "C04 C10 C15 C19 C23 C24 C25 C26 C27".split():
        dev.append("character_artist")
    if k in "S05 S09 G04 G05 G06 G08 G09 G10 G11 X01 X02 X05 X06 X07 C19 C21 C22 C26 C29".split():
        dev.append("balance")
    if visual:
        dev.append("ui_designer")
        review.append("art_director")
    if visual or k in ("T01","T02","T04","C33","C34","C35","C37"):
        accept.append("player_review")
    if k[0] in "SAPIT" or k in ("X06","X07","G01","G05","G11","C09","C38","C39"):
        review.append("security_review")
    review.append("lead_planner")
    accept.append("release_review")
    return skills.assign(k, {stage:list(dict.fromkeys(roles)) for stage,roles in
            (("make",dev),("review",review),("accept",accept))})

def plan(selected):
    rows = {}
    for line in PLAN.read_text(encoding="utf8").splitlines():
        if not re.match(r"^\| [A-Z]+\d+ ",line):
            continue
        k,title,deps,link,criteria,proof,_ = [i.strip() for i in line.split("|")[1:-1]]
        require(k not in rows,k+" 重复")
        rows[k] = dict(title=title, deps=[] if deps=="无" else deps.split(", "),
                       integration=link, criteria=criteria, proof=proof, **route(k))
    optional = {k for k in rows if "X" in k}
    require(len(rows)==123 and len(optional)==13,"原计划数量异常")
    require(set(selected)<=set("CX01 CX02 CX03 CX04 CX05 CX06".split()),"未知候选组")
    for k in selected:
        optional.difference_update([k,k[1:]])
        if k=="CX06":
            optional.remove("X07")
        rows["T07" if k=="CX06" else "T01"]["deps"].append(k)
    for k,t in rows.items():
        t["enabled"] = k not in optional
        require(all(d in rows and (not t["enabled"] or d not in optional) for d in t["deps"]), k+" 前置异常")
    done=set()
    while len(done)<len(rows):
        ready={k for k,t in rows.items() if set(t["deps"])<=done}-done
        require(ready,"依赖环")
        done.update(ready)
    return rows

def roles_check(rows):
    roles={}
    for file in (ROOT/".codex/agents").glob("*.toml"):
        r=tomllib.loads(file.read_text(encoding="utf8"))
        require(r["name"]==file.stem and r["description"] and r["developer_instructions"],file.name)
        roles[file.stem]=r["developer_instructions"]
    skills.audit(rows,roles,skills.cards())
    require("java_recovery" in roles and set(ALIAS.values())<=set(roles),"旧岗位缺失")
    for k,t in rows.items():
        for stage,expected in route(k).items():
            require(t[stage]==expected,k+" 基础岗位变动 "+stage)
        names=t["make"]+t["review"]+t["accept"]
        require(len(names)==len(set(names)) and set(names)<=set(roles) and t["make"] and t["proof"],k+" 岗位缺失或冲突")
    return len(roles)

def gates(k,t):
    needs=["scope","baseline","test","rollback","F09"]
    if k[0] in "FSAGPX" or k=="D01":
        needs+=["java_start_task"]
        if k=="F04":
            needs+=["human_scope","java_approve_plan"]
        if k not in ("F01","F02","F03","F04","F09","D01"):
            needs+=["human_scope","java_approve_plan","java_pre_pr_checklist"]
    if "art_director" in t["review"]:
        needs+=["reference","same_size","visual_defects"]
    if "cocos_build" in t["make"]:
        needs+=["creator_log","package","runtime"]
    if k in JOIN:
        needs+=["real_integration"]
    if k in ("C34","C35"):
        needs+=["C03A" if k=="C34" else "C03I"]
    return needs

def locator(s):
    return isinstance(s,str) and re.fullmatch(r"(?:https://|repo:|receipt:|artifact:)[^\s]{5,}",s) is not None

ART_GATE = set("C04 C12 C13 C14 C15 C16 C17 C18 C19 C24 C25 C26 C27 C30 CX03 CX04".split())

def visual(k,r):
    if k not in ART_GATE and "visual" not in r:
        return
    v=r.get("visual",{})
    require(v.get("task")==k and v.get("revision") and v.get("decision")=="APPROVED"
            and v.get("reviewer")=="producer" and v.get("approved_revision")==v["revision"]
            and all(locator(v.get(name)) for name in ("overview","scene","motion","response")),
            k+" 等待制作人本人看图确认本版，允许整理审稿材料，禁止代签")

def check_record(k,t,r,records=None):
    visual(k,r)
    if k=="C12":
        submission.verify(r,locator,row=t,archived=True)
    sha=r["candidate"]
    dispatch.proposal(k,t,r,locator,sha,formal=True)
    require(not dispatch.formal_issues(t,r,locator,closing=True),k+" 正式返工未复测")
    dispatch.match_rejections(k,r,monitor.guard(k,records if records is not None else {k:r},"pass"))
    require(re.fullmatch("[a-f0-9]{40}",sha),k+" 缺候选 SHA")
    require(r["status"]=="PASS" and r["open_issues"]==[],k+" 待整改")
    actors=set()
    for stage in ("make","review","accept"):
        for role in t[stage]:
            a=r[stage][role]
            identity=a["actor"].strip().casefold()
            if identity.startswith("agent:"):
                dispatch.person(identity)
            require(re.fullmatch(r"(?:agent:/root/[a-z0-9_-]+|user:[a-z0-9][a-z0-9._/-]{7,})", identity) and
                    identity.split(":",1)[1] not in set(ALIAS)|set(t["make"]+t["review"]+t["accept"]) and
                    identity not in actors and a["candidate"]==sha and
                    a["result"]=="PASS" and skills.complete(a["finding"]) and locator(a["evidence"]),
                    k+" 身份重复、版本错位或缺少结论 "+role)
            actors.add(identity)
    for name in gates(k,t):
        require(locator(r["proof"].get(name)),k+" 缺 "+name)
    skills.verify(k,t,r,locator)

def validate(rows,records):
    passed=set()
    for k,r in records.items():
        require(k in rows and rows[k]["enabled"],k+" 未纳入本期")
        if r["status"]=="PASS":
            check_record(k,rows[k],r,records)
            sha=r["candidate"]
            require(git("merge-base",sha,"HEAD")==sha,k+" 候选不在本分支")
            passed.add(k)
        else:
            require(r["status"] in ("BLOCK","REWORK","ACTIVE","REVIEW","PENDING"),k+" 非法状态")
    for k in passed:
        for d in rows[k]["deps"]:
            require(d in passed and records[k]["dependencies"][d]==records[d]["candidate"],k+" 前置未通过或已变化 "+d)
    return passed

def changes(base):
    return set(git("-c","core.quotepath=false","diff","--name-only","--no-renames",base,"HEAD","--").splitlines())

def delivery(rows,records,passed,base,paused=frozenset()):
    require(re.fullmatch("[a-f0-9]{40}",base),"需明确基线")
    changed=changes(base)
    source={f for f in changed if f.startswith(("jhwy-client/","jhwy-admin/","jhwy-server/","jhwy-infra/","jhwy-design/"))}
    covered=set()
    for k in passed:
        r=records[k]
        if "team/records/"+k+".json" not in changed:
            continue
        require(k not in paused,k+" 暂停投递")
        dispatch.match_rejections(k,r,monitor.guard(k,records,"delivery"))
        sha=r["candidate"]
        require(git("merge-base",base,sha)==base,k+" 基线错位")
        require(not any(not f.startswith("team/records/") for f in changes(sha)),k+" 审核后有新变更")
        files=set(r["files"])
        require(files and files<=changed,k+" 未匹配的变更")
        for f in files:
            if f.startswith("jhwy-client/"):
                require("cocos_architect" in rows[k]["review"],k+" 缺客户端审核")
            if f.startswith(("jhwy-server/","jhwy-admin/")):
                require("java_pre_pr_checklist" in gates(k,rows[k]),k+" 缺 Java 门禁")
            runtime = Path(f).suffix.lower() not in {".md",".txt",".csv",".tsv",".pdf"}
            if f.startswith("jhwy-infra/"):
                require("ops" in rows[k]["make"],k+" 缺运维")
            if f.startswith("jhwy-client/") and runtime:
                require("cocos_build" in rows[k]["make"],k+" 缺 Creator 构建")
            if f.startswith(("jhwy-client/fuzhou/","jhwy-client/preview/","jhwy-client/region/","jhwy-client/assets/resources/")) and runtime:
                require("art_director" in rows[k]["review"] and "cocos_build" in rows[k]["make"],k+" 缺画面或构建验收")
        covered.update(files)
    require(source<=covered,"缺独立验收 "+str(sorted(source-covered)[:6]))
    require(not git("status","--porcelain","--untracked-files=normal"),"工作树不干净")

def main(args):
    state=json.loads((TEAM/"resume.json").read_text(encoding="utf8"))
    rows=plan(state["selected"])
    count=roles_check(rows)
    records={p.stem:json.loads(p.read_text(encoding="utf8")) for p in (TEAM/"records").glob("*.json")}
    passed=validate(rows,records)
    paused=dispatch.pauses(state,rows)
    print(f"{count} roles / {len(rows)} tasks / {len(passed)} recorded PASS",file=sys.stderr)
    if not args or args==["queue"]:
        pending=[dispatch.pending(k,rows[k],records.get(k,{}),paused,passed,locator)
                 for k in sorted(set(records)|{state["focus"]}) if k not in passed]
        reports=monitor.status(records)
        for item in pending:
            k=item["task"]
            if k not in paused:
                try:
                    info=monitor.guard(k,records,"assign")
                    dispatch.match_rejections(k,records.get(k,{}),info,closing=False)
                except ValueError as exc:
                    item["action"]=str(exc)
        print(json.dumps(dict(paused=state.get("paused",[]),queue=pending,monitor=reports),ensure_ascii=False,indent=2))
        if args:
            return
    if len(args)==2 and args[1]=="dispatch":
        k=args[0]
        print(json.dumps(dict(task=k,original=rows[k],paused=k in paused,**dispatch.template()),
                         indent=2,ensure_ascii=False))
        return
    if len(args)==2 and args[1]=="digest":
        k=args[0]
        print(json.dumps(dispatch.packet(k,rows[k],records.get(k,{}),locator),indent=2,ensure_ascii=False))
        return
    if len(args)>1 and args[1] in {"assign","start","submit"}:
        k=args[0]
        dispatch.authorize(k,rows[k],paused)
        require(k not in passed and records.get(k,{}).get("status")!="BLOCK","已验收或处于阻塞状态")
        info=monitor.guard(k,records,args[1])
        rec=records.get(k,{})
        dispatch.match_rejections(k,rec,info,closing=args[1]!="assign")
        pending=dispatch.formal_issues(rows[k],rec,locator)
        if args[1]=="assign":
            role=dispatch.intake(k,rows[k],rec,locator)
            if "submission" in rec:
                pending+=submission.unresolved(rec,locator)
            rework=rec.get("status")=="REWORK" or pending
            if rework:
                require(pending,"缺未闭返工记录，须先核实退件证据和责任岗")
            action="限返工和复测" if rework else "只核派单，另验开工权限和前置"
            print(json.dumps(dict(task=k,owner_role=role,action=action,defects=pending,
                                  **dispatch.packet(k,rows[k],rec,locator)),ensure_ascii=False,indent=2))
            return
        require(not pending,k+" 正式返工未复测")
        if args[1]=="start":
            require(rec.get("status")!="REWORK",k+" 返工仅限修复及复核，禁止新开工")
    if len(args)>1 and args[1]=="submit":
        require(args[0]=="C12" and len(args) in (2,3),"使用 C12 submit [本地审稿 HTML 路径]")
        record=records.get(k,{})
        rev,digest=submission.verify(record,locator,args[2] if len(args)==3 else None,row=rows[k])
        print("C12",rev,digest,"可送制作人看图，未获制作人批准，不代表正式验收通过")
        return
    if len(args)==2 and args[1]=="brief":
        k=args[0]
        print(json.dumps(skills.brief(k,rows[k],skills.cards()),ensure_ascii=False,indent=2))
        return
    if args[:1]==["role"]:
        print(json.dumps(skills.cards()[args[1]],ensure_ascii=False,indent=2))
        return
    if args and args[0]=="delivery":
        delivery(rows,records,passed,args[1],paused)
        print("delivery evidence OK")
        return
    if len(args)==2 and args[1]=="draft":
        k=args[0]
        t=rows[k]
        draft=dict(status="PENDING",candidate=git("rev-parse","HEAD"),**dispatch.template(),
                   purpose=t["title"],source="docs/planning/JHWY-123-v2.md#"+k,
                   scope="",excluded="",next="",files=[],open_issues=[],
                   dependencies={d:records.get(d,{}).get("candidate","") if d in passed else "" for d in t["deps"]},
                   proof={n:"" for n in gates(k,t)})
        draft["standard"]=skills.brief(k,t,skills.cards())["standard"]
        if k in skills.MAPS:
            draft["map_checks"]={n:dict(result="PENDING",finding="",evidence="") for n in skills.MAP_CHECKS}
        for stage,fields in skills.STAGE_FIELDS.items():
            draft[stage]={n:dict(actor="",candidate="",finding="",result="PENDING",evidence="",**dict.fromkeys(fields,"")) for n in t[stage]}
        if k in ART_GATE:
            draft["visual"]=dict(task=k,revision="",overview="",scene="",motion="",decision="PENDING",reviewer="",approved_revision="",response="")
        print(json.dumps(draft,indent=2,ensure_ascii=False))
        return
    if args==["matrix"]:
        for k,t in rows.items():
            print(k,t["title"]," | ".join(",".join(t[s]) for s in ("make","review","accept")))
        return
    if not args:
        print(state["handoff"])
        print("可核验前置", [k for k,t in rows.items() if t["enabled"] and k not in paused and k not in passed and set(t["deps"])<=passed])
    k=args[0] if args else state["focus"]
    t=rows[k]
    print(json.dumps(dict(task=k,**t,required=gates(k,t),missing=sorted(set(t["deps"])-passed),
                          receipt=records.get(k),professional=skills.brief(k,t,skills.cards())),indent=2,ensure_ascii=False))
    if len(args)>1 and args[1] in ("visual","start"):
        visual(k,records.get(k,{}))
    if len(args)>1 and args[1]=="start":
        record=records.get(k,{})
        require(re.fullmatch("[a-f0-9]{40}",record.get("candidate","")),k+" 缺正式候选 SHA")
        dispatch.proposal(k,t,record,locator,record["candidate"])
        if k=="C12":
            submission.verify(record,locator,row=t,archived=True)
        require(t["enabled"] and set(t["deps"])<=passed and k not in passed,"前置/范围未放行")
        print("依赖已核对，仍须核实实际授权和范围")
if __name__=="__main__":
    try:
        main(sys.argv[1:])
    except (ValueError,KeyError,TypeError,IndexError,AttributeError,OSError,subprocess.CalledProcessError) as e:
        sys.exit("BLOCK "+str(e))
