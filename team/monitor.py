"""Read-only agent ledger. No process discovery outside explicitly supplied PIDs."""
import argparse
import json
import os
from datetime import datetime, timezone
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parent
STOP = {"CONFLICT", "UNSOLVED", "LOOP"}
EVENTS = STOP | {"RUN", "DONE", "CRASH", "UNFIT", "REJECT", "FIX", "RETEST", "STOPPED", "REPLACE", "RESUME"}
MAX_AGE = 600


def require(ok, why):
    if not ok:
        raise ValueError("监控 " + why)


def instance(value):
    require(isinstance(value, str), "缺实例")
    value = value.strip().lower().removeprefix("agent:")
    require(re.fullmatch(r"/root/[a-z0-9_-]+", value), "需独立实例路径")
    return value


def record(actor, event, source, **data):
    return {"at": datetime.now(timezone.utc).isoformat(), "actor": actor, "event": event,
            "source": source, "tokens": None, **data}


def sample(pids):
    """Only sample explicit task-owned processes, never terminate anything."""
    require(pids and all(type(x) is int and x > 0 for x in pids) and
            len(pids) == len(set(pids)), "须提供本作业唯一正整数 PID")
    if sys.platform == "win32":
        cmd = ("$ErrorActionPreference='Stop'; Get-Process -Id " +
               ",".join(map(str, pids)) +
               " | Select-Object Id,ProcessName,WorkingSet64 | ConvertTo-Json -Compress")
        result = json.loads(subprocess.check_output(
            ["powershell.exe", "-NoProfile", "-NonInteractive", "-Command", cmd], timeout=8))
        rows = [(p["Id"], p["ProcessName"], p["WorkingSet64"])
                for p in (result if isinstance(result, list) else [result])]
    elif sys.platform.startswith("linux"):
        rows = []
        for pid in pids:
            path = Path("/proc") / str(pid)
            pages = int((path / "statm").read_text().split()[1])
            rows.append((pid, (path / "comm").read_text().strip(), pages * os.sysconf("SC_PAGE_SIZE")))
    else:
        raise ValueError("当前主机不支持自动采样，改用平台进程回执")
    require(sorted(p[0] for p in rows) == sorted(pids), "进程缺失，核查退出")
    nodes = [n for n in rows if n[1].lower() in ("node", "nodejs", "node.exe")]
    return {"pids": sorted(pids), "node_count": len(nodes),
            "node_bytes": sum(n[2] for n in nodes), "rss_bytes": sum(n[2] for n in rows)}


def number(x):
    return type(x) is int and x >= 0


def status(records):
    now = datetime.now(timezone.utc)
    reports, active, timeline = {}, {}, []
    for task, rec in records.items():
        log = rec.get("monitor", [])
        require(isinstance(log, list), task+" monitor 格式错误")
        if not log:
            continue
        last, blocked, repeated, metered, limits = {}, {}, {}, {}, {}
        replacement, rejected = {}, {}
        previous = None
        for item in log:
            require(isinstance(item, dict), task+" 事件格式错误")
            who = instance(item.get("actor"))
            event = item.get("event")
            require(isinstance(event, str) and event in EVENTS, task+" 未知事件")
            require(who not in replacement,task+" 原实例已被替换 "+who)
            if event in ("DONE","FIX","RETEST"):
                require((task,who) in active, task+" 缺少当前 RUN "+who)
            src = item.get("source")
            require(isinstance(src, str) and re.fullmatch(r"(?:repo:|receipt:|artifact:|https://)\S{5,}", src),
                    task+" 缺证据定位")
            when = datetime.fromisoformat(str(item.get("at")))
            require(when.tzinfo and (not previous or previous <= when) and when <= now,
                    task+" 需按 UTC 时间顺序追加且不能使用未来时间")
            previous = when
            usage = item.get("tokens")
            limit = item.get("token_limit")
            require(usage is None or number(usage), task+" Token 计量异常")
            require(limit is None or number(limit) and limit > 0, task+" 预算异常")
            if limit is not None:
                require(limit<=limits.get(who,limit),task+" 不得抬高既定预算")
                limits[who]=limit
            limit=limits.get(who)
            if usage is not None:
                require(usage >= metered.get(who, 0), task+" 实例累计 Token 回退")
                metered[who] = usage
            over = (event in ("RUN","DONE","FIX","RETEST") and limit is not None
                    and (usage is None or usage >= limit))
            if event == "RESUME":
                require(who in blocked and blocked[who] in STOP and src.startswith("receipt:") and
                        isinstance(item.get("user_decision"), str) and item["user_decision"].strip(),
                        task+" 冲突、循环或无解须有用户决定和回执")
                del blocked[who]
                repeated={key:value for key,value in repeated.items() if value!=who}
            elif event == "REPLACE":
                new = instance(item.get("replacement"))
                require(who in blocked and blocked[who] in ("UNFIT","CRASH") and new != who
                        and new not in last and new not in replacement.values(),
                        task+" 需转交其他合格实例")
                replacement[who]=new
                del blocked[who]
            elif event == "STOPPED":
                if blocked.get(who) == "LIMIT":
                    del blocked[who]
            elif who in blocked:
                raise ValueError("监控 "+task+" 未解除停转 "+who+" "+blocked[who])
            elif event in STOP or event in ("CRASH","UNFIT"):
                blocked[who] = event
            elif event == "REJECT":
                defect = item.get("defect")
                result = item.get("result_key")
                require(all(isinstance(x,str) and x.strip() for x in (defect,result)),
                        task+" 缺退回项或复测特征")
                key = (defect.strip(), result.strip())
                if key in repeated:
                    blocked[who] = "LOOP"
                repeated[key] = who
                rejected[defect.strip()]=dict(reject=item,fix=None,retest=None)
            elif event in ("FIX","RETEST"):
                defect=item.get("defect")
                version=item.get("version")
                require(isinstance(defect,str) and defect in rejected and isinstance(version,str)
                        and re.fullmatch("[0-9a-f]{40}|[0-9a-f]{64}",version),
                        task+" 修复或复测必须有退回事件以及对应版本")
                chain=rejected[defect]
                owner=instance(chain["reject"]["actor"])
                while owner in replacement:
                    owner=replacement[owner]
                if event=="FIX":
                    require(who==owner, task+" 修复人不是责任实例")
                    chain.update(fix=item,retest=None)
                else:
                    require(chain["fix"] and chain["fix"]["version"]==version
                            and instance(chain["fix"]["actor"])!=who and who!=owner
                            and item.get("result")=="PASS" and src!=chain["fix"]["source"],
                            task+" 缺同版独立复测")
                    chain["retest"]=item
            if over and who not in blocked:
                blocked[who] = "LIMIT"
            if event == "RUN":
                local = item.get("local")
                require(type(local) is bool and isinstance(item.get("work"),str) and item["work"].strip(),
                        task+" RUN 需 work 与 local")
                if local:
                    require(all(number(item.get(n)) for n in ("node_count","node_bytes","rss_bytes"))
                            and type(item.get("heavy")) is bool and
                            isinstance(item.get("pids"),list) and all(number(p) and p > 0 for p in item["pids"])
                            and len(set(item["pids"])) == len(item["pids"]) >= item["node_count"]
                            and item["rss_bytes"] >= item["node_bytes"],task+" 缺本机采样")
                active[task,who] = (when,item)
            elif event not in ("FIX","RETEST"):
                active.pop((task,who), None)
            timeline.append((when,task,who,event,item))
            last[who] = event
        reports[task] = dict(latest=last, halt=blocked, observed_tokens=metered,
                             replacements=replacement,rejected=rejected,
                             unknown_tokens=sorted(set(last)-set(metered)), alerts=[])
    # Replay overlapping work across tasks. A later DONE cannot erase a resource fault.
    live, faults={},set()
    for _,task,who,event,item in sorted(timeline,key=lambda x:x[0]):
        key=task,who
        if event=="RUN":
            live[key]=item
            local={k:v for k,v in live.items() if v["local"]}
            if (sum(v["heavy"] for v in local.values())>1 or
                sum(v["node_count"] for v in local.values())>2 or
                sum(v["node_bytes"] for v in local.values())>2*1024**3):
                faults.update(local)
            for other,work in live.items():
                if other!=key and (other[1]==who or work["work"]==item["work"] or
                        (other in local and key in local and set(item["pids"]).intersection(work["pids"]))):
                    faults.update((other,key))
        elif event not in ("FIX","RETEST"):
            live.pop(key,None)
            if event=="STOPPED":
                faults.discard(key)
    for key in faults:
        reports[key[0]]["alerts"].append(key[1]+" 超限或重复运行尚无停机证据")
    heavy = nodes = size = 0
    occupied, work, actors = set(), set(), set()
    global_alerts = []
    for (task,who),(when,item) in active.items():
        report = reports[task]
        if (now-when).total_seconds() > MAX_AGE:
            report["alerts"].append(who+" 心跳过期，核实实例后再派")
        if who in actors or item["work"] in work:
            global_alerts.append("重复实例或重复工作 "+who)
        actors.add(who)
        work.add(item["work"])
        if item["local"]:
            heavy += item["heavy"]
            nodes += item["node_count"]
            size += item["node_bytes"]
            if occupied.intersection(item["pids"]):
                global_alerts.append("同一进程重复归属")
            occupied.update(item["pids"])
    if heavy > 1 or nodes > 2 or size > 2 * 1024**3:
        global_alerts.append("本机超限：重型 %d，Node %d，Node RSS %d 字节" % (heavy,nodes,size))
    if global_alerts:
        reports["*"] = {"alerts":global_alerts}
    return reports


def guard(k, records, phase="assign"):
    reports = status(records)
    require("*" not in reports, str(reports.get("*")))
    info = reports.get(k)
    if not info:
        require(phase == "assign", k+" 缺运行实证")
        return {}
    require(not info["halt"] and not info["alerts"], k+" 停转 "+str(info))
    if phase == "assign":
        return info
    rec = records[k]
    expected = [rec.get("proposal",{}).get("actor")]
    if phase == "submit":
        sub = rec.get("submission",{})
        expected += sub.get("makers",[]) + [x.get("actor") for x in sub.get("reviews",{}).values()]
    if phase in ("pass","delivery"):
        expected += [x.get("actor") for s in ("make","review","accept") for x in rec.get(s,{}).values()]
    require(not set(info["latest"].values()).intersection(("RUN","FIX","RETEST")), k+" 仍有在途工作，核对后再流转")
    for new in info["replacements"].values():
        if new not in info["replacements"]:
            expected.append(new)
    for defect,chain in info["rejected"].items():
        require(chain["fix"] and chain["retest"],k+" 缺关联修复与独立复测 "+defect)
        expected.extend([chain["fix"]["actor"],chain["retest"]["actor"]])
    for value in expected:
        who = instance(value)
        require(info["latest"].get(who)=="DONE", k+" 缺实例交付 "+who)
    return info


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("action",choices=("status","sample"),nargs="?",default="status")
    parser.add_argument("--pid",type=int,nargs="+")
    args=parser.parse_args()
    if args.action=="sample":
        result=sample(args.pid)
    else:
        result=status({p.stem:json.loads(p.read_text(encoding="utf8"))
                       for p in (ROOT/"records").glob("*.json")})
    print(json.dumps(result,ensure_ascii=False,indent=2))


if __name__=="__main__":
    try:
        main()
    except (OSError,ValueError,subprocess.SubprocessError) as err:
        sys.exit("BLOCK 监控 "+str(err))
