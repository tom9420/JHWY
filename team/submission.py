"""Read-only C12 pre-show review. This never grants approval or marks a task PASS."""
import hashlib
from pathlib import Path
import re

from professions import complete
from dispatch import person, defects, proposal

REVIEWERS = ("art_director", "player_review")


def require(ok, why):
    if not ok:
        raise ValueError("C12 送审 " + why)


def obj(value, label):
    require(isinstance(value, dict), "缺 " + label)
    return value


def actor(value):
    require(isinstance(value, str), "缺实例身份")
    identity = value.strip().casefold().removeprefix("agent:")
    return person(identity)


def unresolved(record,locator):
    sub=obj(record.get("submission"),"submission")
    raw=obj(sub.get("reviews",{}),"reviews")
    reviews={name:raw.get(name,{}) for name in REVIEWERS}
    makers={person(a) for a in sub.get("makers",[])}
    issues=sub.get("defects")
    require(isinstance(issues,list) and issues,"缺返工台账")
    found=defects(issues,sub.get("sha256"),locator,makers,reviews,visual=True)
    try:
        actors={actor(r.get("actor")) for r in reviews.values() if isinstance(r,dict)}
    except ValueError:
        actors=set()
    if (len(actors)!=len(REVIEWERS) or actors & makers or
        len({r.get("evidence") for r in reviews.values() if isinstance(r,dict)})!=len(REVIEWERS) or
        any(not isinstance(r,dict) or r.get("revision")!=sub.get("revision")
           or r.get("sha256")!=sub.get("sha256") or r.get("result")!="PASS"
           or not locator(r.get("evidence")) or not complete(r.get("finding"))
           for r in reviews.values())):
        found.append(dict(reason="缺当版独立美术或玩家复审证据"))
    return found


def verify(record, locator, html_path=None, *, row, archived=False):
    """Match the reviewed HTML bytes, independent reviewers and every retest.

    The host can supply a local copy as the optional final argument to submit.
    Never fetch evidence, publish the private file, or infer authorship from a role.
    """
    visual = obj(record.get("visual"), "visual")
    sub = obj(record.get("submission"), "submission")
    rev = sub.get("revision")
    require(visual.get("task") == "C12" and isinstance(rev, str) and rev.strip()
            and visual.get("revision") == rev, "任务或视觉版号不匹配")
    if archived:
        require(visual.get("decision") == "APPROVED" and visual.get("approved_revision")==rev,
                "已审稿必须与制作人批准版一致")
    else:
        require(visual.get("decision") == "PENDING" and not visual.get("approved_revision"),
                "仅用于制作人尚未决定的新版")
    require(sub.get("open_issues") == [], "仍有本轮设计问题或缺清单")
    name = sub.get("html")
    require(isinstance(name, str) and re.fullmatch(r"[^/\\:]+\.html", name, re.I),
            "需审稿 HTML 文件名")
    digest = sub.get("sha256")
    require(isinstance(digest,str) and re.fullmatch("[0-9a-f]{64}",digest), "缺文件摘要")
    owner=proposal("C12",row,sub,locator,digest)
    require(sub.get("confirmation")==record.get("confirmation"),"批准需求与本期不匹配")
    if not archived:
        require(all(sub.get(key)==record.get(key) for key in ("dispatch","proposal")),
                "归档派单或方案与本次送审不一致")
        folder = Path(__file__).resolve().parents[3]  # game/work/cloud-recovery/project/team
        path = Path(html_path) if html_path else folder / name
        require(path.name == name and path.is_file() and path.stat().st_size, "未找到同名非空送审稿")
        with path.open("rb") as source:
            require(hashlib.file_digest(source, "sha256").hexdigest()==digest,"文件摘要变化，请重审")

    def result(item, label):
        require(item.get("revision") == rev and item.get("sha256") == digest, label + " 版本错位")
        require(item.get("result") == "PASS" and complete(item.get("finding"))
                and locator(item.get("evidence")), label + " 未过或缺复核证据")

    makers = sub.get("makers")
    require(isinstance(makers, list) and makers, "需列出制作实例")
    creators = {actor(item) for item in makers}
    require(len(creators)==len(makers),"制作人重复")
    require(owner in creators, "缺专业方案主责制作实例")
    reviews = obj(sub.get("reviews"), "reviews")
    require(set(reviews) == set(REVIEWERS), "缺独立美术总监或玩家体验官")
    seen = set(creators)
    evidence = set()
    for role in REVIEWERS:
        entry = obj(reviews[role], role)
        identity = actor(entry.get("actor"))
        require(identity != "/root" and identity not in seen, "禁止自审或同人签署")
        seen.add(identity)
        result(entry, role)
        require(entry["evidence"] not in evidence, "两个岗位的独审证据需分别定位")
        evidence.add(entry["evidence"])

    pending=unresolved(record,locator)
    require(not pending, str(pending))
    return rev, digest
