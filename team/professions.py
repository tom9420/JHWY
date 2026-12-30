"""Project-local role cards, mandatory assignments and task-specific review evidence."""
from pathlib import Path
import csv
import hashlib
import json
import re

ROOT = Path(__file__).resolve().parents[1]
TEAM = ROOT / "team"
FIELDS = ("name","method","example","output","reject","verify")
GROUPS = {
    "engineering": "java_architect java_dev java_recovery cocos_dev cocos_architect creator_entry cocos_build ops security_review qa release_review dba performance_engineer admin_frontend",
    "planning": "lead_planner level_planner system_planner balance player_review product_planner narrative_planner combat_planner onboarding_planner monetization live_ops data_analyst",
    "visual": "art_director scene_artist character_artist ui_designer motion_artist sound_designer technical_artist ux_research",
}
SOURCES = {
    "engineering": ("review","game-v4","admin-platform","game-v4-ops","game-v4-scale","cocos-platform-review"),
    "visual": ("cocos-world-review","cocos-platform-review"),
    "planning": ("system-requirements","cocos-world-review","system-map"),
}
# Each line adds one specialist without changing task dependencies or optional flags.
ASSIGN = {
    "product_planner": ("make","F01 F03 F04 C12 C19 C30 T06 T09"),
    "onboarding_planner": ("make","G01 G03 C09 C10 C11 C12 C17 C18 C19 C20 C22 C23 C30"),
    "narrative_planner": ("make","C12 C16 C17 C18 C19 C23 C28 G03 G07 G10 X03 X04 CX03 CX04"),
    "combat_planner": ("make","C12 C19 C22 C23 C24 C25 C26 C27 C30 G06 G07 G08 G09 X04 CX04"),
    "balance": ("make","C12 C18 C20 C23 C27 C28 C30 G07 A06 A08 A12 CX01 CX02 CX05 CX06"),
    "monetization": ("make","G11 P01 P04 P05 X05 X06 X07 CX05 CX06 C29 C38 C39 T09"),
    "live_ops": ("make","A04 A05 A06 A07 A08 A09 A10 A11 A12 C21 C31 C32 G10 P05 T06 T09"),
    "data_analyst": ("review","A08 A10 C10 C19 C30 G05 G09 G11 X07 T01 T05 T06 T08 T09 T10 T12"),
    "dba": ("review","I02 I03 I04 I06 S03 S05 S06 S07 S09 G05 G11 P01 P02 P03 P04 A10 A12 T03 T07 T11 T12"),
    "admin_frontend": ("make","F06 A01 A02 A03 A04 A05 A06 A07 A08 A09 A10 A11 A12 P05 X06"),
    "performance_engineer": ("review","C03 C06 C13 C19 C25 C33 C34 C35 C36 I07 T03 T04 T05 T07 T08 T10 T11 T12"),
    "technical_artist": ("make","C02 C04 C06 C12 C13 C15 C16 C19 C24 C25 C36"),
    "motion_artist": ("make","C15 C17 C19 C24 C25 C26 C27 C30"),
    "sound_designer": ("make","C08 C15 C17 C19 C24 C25 C26 C30"),
    "ux_research": ("accept","C05 C09 C10 C11 C12 C17 C18 C19 C20 C22 C23 C26 C29 C30 C38 T01 T04"),
}
MAPS = {"C12","C19","C30"}
STAGE_FIELDS = {"make":("method","output"),"review":("counterexample","decision_basis"),"accept":("steps","expected","actual")}
MAP_CHECKS = {
    "teaching":"首次提示、脱离提示的复用和漏学补课",
    "growth":"最短与探索路线经验、阅历、可用自由点和重复结算",
    "secrets":"隐藏人物、任务、地图逐项前置、替代解法及跨图兑现",
    "equipment":"首武、学习条件、换装与失败后的恢复",
    "party":"相识、协作、入队、独行与后续补招",
    "loss":"战败、零钱零药恢复、再战与跨端重入",
    "space":"玩法到格点的映射、入口、遮挡、回程与昼夜",
}
def assign(k, stages):
    for role,(stage,keys) in ASSIGN.items():
        if k in keys.split() and role not in stages[stage]:
            stages[stage].append(role)
    return stages

def cards():
    data = {}
    for group,names in GROUPS.items():
        path = TEAM/(group+".tsv")
        refs = ["docs/architecture/"+name+".md" for name in SOURCES[group]]
        refs += ["team/README.md","docs/planning/JHWY-123-v2.md"]
        if group != "engineering":
            refs.append("team/first-map.md")
        for ref in refs:
            if not (ROOT/ref).is_file():
                raise ValueError("缺知识来源 "+ref)
        with path.open(encoding="utf-8-sig", newline="") as stream:
            for line in csv.reader(stream,delimiter="\t",quoting=csv.QUOTE_NONE):
                if len(line)!=7 or line[0] not in names.split() or line[0] in data:
                    raise ValueError("岗位知识条目异常 "+str(line[:1]))
                role,*body=line
                if not body[0] or any(len(s.strip())<8 for s in body[1:]):
                    raise ValueError("岗位知识不完整 "+role)
                data[role]=dict(zip(FIELDS,body),sources=refs)
    if set(data)!=set(" ".join(GROUPS.values()).split()):
        raise ValueError("岗位知识库缺项")
    return data

def audit(rows, agents, library):
    if set(agents)!=set(library):
        raise ValueError("角色与专业知识库不一致")
    for name,text in agents.items():
        if "team/check.py" not in text or "brief" not in text:
            raise ValueError("缺岗位加载入口 "+name)
    for role,(stage,keys) in ASSIGN.items():
        for k in keys.split():
            if k not in rows or role not in rows[k][stage]:
                raise ValueError("缺专项分派 "+k+" "+role)
    assigned={n for t in rows.values() for s in ("make","review","accept") for n in t[s]}
    if assigned|{"java_recovery"}!=set(library):
        raise ValueError("存在未分派岗位")

def brief(k,t,library):
    result={stage:{n:library[n] for n in t[stage]} for stage in ("make","review","accept")}
    result["task"]=k
    for field in ("title","deps","integration","criteria","proof","enabled"):
        result[field]=t[field]
    if k in MAPS:
        result["map_checks"]=MAP_CHECKS
    paths={"AGENTS.md",".agents/skills/jhwy-team/SKILL.md"}
    for stage in STAGE_FIELDS:
        for n in t[stage]:
            paths.add(".codex/agents/"+n+".toml")
            paths.update(library[n]["sources"])
    result["sources_digest"] = hashlib.sha256(json.dumps(
        [(path,(ROOT/path).read_text(encoding="utf-8-sig")) for path in sorted(paths)],
        ensure_ascii=False).encode()).hexdigest()
    raw=json.dumps(result,sort_keys=True,ensure_ascii=False).encode()
    result["standard"]=hashlib.sha256(raw).hexdigest()
    return result

def complete(value):
    return (isinstance(value,str) and len(value.strip())>=6 and
            not re.search(r"\b(?:TODO|TBD|FIXME|PENDING)\b|待补|待定|占位|未验证|未实测|尚未完成|^\s*(?:FAIL|BLOCK|REWORK|不通过|失败|未通过|退回)",value,re.I))

def verify(k,t,r,locator):
    expected=brief(k,t,cards())["standard"]
    if r.get("standard")!=expected:
        raise ValueError(k+" 岗位、任务或专业标准已变，复核后重签")
    for stage,fields in STAGE_FIELDS.items():
        for name in t[stage]:
            entry=r[stage][name]
            if any(not complete(entry.get(x)) for x in fields):
                raise ValueError(k+" 缺专业证据 "+name)
    if k in MAPS:
        refs=[]
        for key in MAP_CHECKS:
            entry=r.get("map_checks",{}).get(key,{})
            if entry.get("result")!="PASS" or not locator(entry.get("evidence")) or not complete(entry.get("finding")):
                raise ValueError(k+" 缺首图核查 "+key)
            refs.append(entry["evidence"])
        if len(set(refs))!=len(refs):
            raise ValueError(k+" 首图证据须分别定位到具体章节或用例")
