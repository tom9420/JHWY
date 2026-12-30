"""Isolated fixtures, never write acceptance receipts."""
import unittest
import io
import json
from contextlib import redirect_stdout, redirect_stderr
import hashlib
from copy import deepcopy
from tempfile import TemporaryDirectory
from unittest.mock import patch
import check as gate
from test_monitor import MonitorTests

def work(actors):
    return [event for a in actors for event in (
        gate.monitor.record(a,"RUN","receipt:fixture",local=False,work=a),
        gate.monitor.record(a,"DONE","receipt:fixture"))]

def retested(issue):
    reporter=issue["owner"]
    tester=issue["retest"]["actor"]
    key=issue["id"]
    version=issue["fix"]["version"]
    event=gate.monitor.record
    return [
        event(reporter,"REJECT",issue["source"],defect=key,result_key="original-failure"),
        event(reporter,"RUN","receipt:rework",work=key+":fix",local=False),
        event(reporter,"FIX",issue["fix"]["evidence"],defect=key,version=version),
        event(reporter,"DONE","receipt:fixed"),
        event(tester,"RUN","receipt:testing",work=key+":test",local=False),
        event(tester,"RETEST",issue["retest"]["evidence"],defect=key,version=version,result="PASS"),
        event(tester,"DONE","receipt:tested")]

def example(role,version):
    record=dict(dispatch=dict(goal="核对目标能否完成",source="receipt:user-source",
                              baseline="repo:team/README.md",scope="只做本轮验收材料",excluded="禁止制作和正式上线",
                              constraints=[dict(text="按现有批准基线",source="receipt:user-source")],
                              deliverables=["可复测候选"],owner_role=role),
                proposal=dict(actor="/root/fixture-"+role,decision="专业负责人提出的处理方式",
                              rationale="针对当前需求和复核证据",evidence="receipt:proposal",version=version))
    record["confirmation"]=dict(source="receipt:confirmed",
        sha256=gate.dispatch.packet("test",{"make":[role]},record,gate.locator)["sha256"])
    return record

class Submission(unittest.TestCase):
    def setUp(self):
        tmp=TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.html=gate.Path(tmp.name)/"test.html"
        self.html.write_bytes(b"<html>fixture</html>")
        sha=hashlib.sha256(self.html.read_bytes()).hexdigest()
        self.art=dict(actor="/root/artist1",result="PASS",revision="test",sha256=sha,
                      evidence="receipt:art-review",finding="fixture only")
        self.player=dict(self.art,actor="/root/player1",evidence="receipt:player-review")
        self.issue=dict(id="scale",owner="/root/fixture-ui_designer",status="CLOSED",
                        source="receipt:complaint",fix=dict(version=sha,evidence="receipt:corrected"),
                        retest=dict(self.art,role="art_director",evidence="receipt:scale"))
        self.sub=dict(html=self.html.name,sha256=sha,revision="test",makers=[self.issue["owner"]],
                      open_issues=[],reviews=dict(art_director=self.art,player_review=self.player),
                      defects=[self.issue])
        self.record=dict(visual=dict(task="C12",revision="test",decision="PENDING"),
                         status="REWORK",submission=self.sub,open_issues=["formal QA outstanding"],
                         **example("ui_designer",sha))
        self.sub.update(deepcopy(example("ui_designer",sha)))
        self.row=gate.plan([])["C12"]

    def check(self):
        return gate.submission.verify(self.record,gate.locator,self.html,row=self.row)

    def test_no_coordinator_override(self):
        for entry,key,value in [
            (self.sub,"makers",["/root"]), (self.sub,"makers",["/root/another"]),
            (self.record["dispatch"],"solution","Override"),
            (self.record["dispatch"],"constraints",[{"text":"No source"}]),
            (self.record["dispatch"],"owner_role","art_director"),
            (self.record["proposal"],"version","c"*64),
            (self.record["proposal"],"actor","/root")]:
            with self.subTest(key=key),patch.dict(entry,{key:value}):
                self.assertRaises(ValueError,self.check)

    def test_archived_needs_approval_and_reviews(self):
        self.assertRaises(ValueError,gate.submission.verify,self.record,gate.locator,row=self.row,archived=True)
        self.record["visual"].update(decision="APPROVED",approved_revision="test")
        gate.submission.verify(self.record,gate.locator,row=self.row,archived=True)
        with patch.dict(self.sub["proposal"],actor="/root/new_owner"):
            self.assertRaises(ValueError,gate.submission.verify,self.record,gate.locator,row=self.row,archived=True)
        self.sub["reviews"].pop("player_review")
        self.assertRaises(ValueError,gate.submission.verify,self.record,gate.locator,row=self.row,archived=True)

    def test_pause_and_queue(self):
        rows=gate.plan([])
        for keys in [["*"],["C12"]]:
            paused=gate.dispatch.pauses({"paused":keys},rows)
            self.assertRaises(ValueError,gate.dispatch.authorize,"C12",rows["C12"],paused)
            report=gate.dispatch.pending("C12",rows["C12"],self.record,paused,set(),gate.locator)
            self.assertIn("暂停",report["action"])
        self.assertRaises(ValueError,gate.dispatch.pauses,{"paused":["C999"]},rows)
        gate.dispatch.authorize("C12",rows["C12"],set())
        self.issue["retest"]["sha256"]="d"*64
        report=gate.dispatch.pending("C12",rows["C12"],self.record,set(),set(),gate.locator)
        self.assertEqual(report["defects"][0]["id"],"scale")

    def test_queue_retest_rejections(self):
        for field,value in (("revision","stale"),("evidence",""),("actor","/root"),("role","user")):
            with self.subTest(field=field),patch.dict(self.issue["retest"],{field:value}):
                self.assertRaises(ValueError,self.check)
                report=gate.dispatch.pending("C12",self.row,self.record,set(),set(),gate.locator)
                self.assertTrue(report["defects"])

    def test_locked_instructions(self):
        dispatch=gate.dispatch
        for field,value in (("goal","总控临时指定额外目标"),("excluded","加入未批准限制条件"),
                            ("scope","总控擅自扩展授权范围"),("deliverables",["改变后的材料"])):
            with self.subTest(field=field),patch.dict(self.record["dispatch"],{field:value}):
                self.assertRaises(ValueError,dispatch.intake,"C12",self.row,self.record,gate.locator)
        with patch.dict(self.record["confirmation"],source=""):
            self.assertRaises(ValueError,dispatch.intake,"C12",self.row,self.record,gate.locator)

    def cli(self,command,paused=None):
        team=self.html.parent
        (team/"resume.json").write_text(json.dumps(dict(selected=[],focus="C12",paused=paused or [])),encoding="utf8")
        (team/"records").mkdir(exist_ok=True)
        (team/"records"/"C12.json").write_text(json.dumps(self.record),encoding="utf8")
        args=["C12",command]+([str(self.html)] if command=="submit" else [])
        with patch.object(gate,"TEAM",team),patch.object(gate,"roles_check",return_value=34),\
             redirect_stdout(io.StringIO()) as out,redirect_stderr(io.StringIO()):
            gate.main(args)
            return out.getvalue()

    def test_cli_rework_packet(self):
        self.issue["status"]="OPEN"
        self.record["monitor"]=retested(self.issue)[:1]
        sent=json.loads(self.cli("assign"))
        self.assertEqual(sent["action"],"限返工和复测")
        self.assertNotIn("proposal",sent)
        self.assertEqual(sent["defects"][0]["owner"],self.issue["owner"])
        with patch.dict(self.record["monitor"][0],actor="/root/unassigned"):
            self.assertRaises(ValueError,self.cli,"assign")
        self.record["dispatch"]["goal"]+="新增目标"
        with self.assertRaisesRegex(ValueError,"用户确认"):
            self.cli("assign")

    def test_cli_pause_before_monitor_and_approval(self):
        for command in ("assign","submit","start"):
            with self.subTest(command=command),self.assertRaisesRegex(ValueError,"暂停"):
                self.cli(command,["*"])

    def test_cli_submit_monitor(self):
        self.assertRaises(ValueError,self.cli,"submit")
        self.record["monitor"]=work(self.sub["makers"]+[self.art["actor"],self.player["actor"]])
        self.assertRaises(ValueError,self.cli,"submit")
        self.record["monitor"]+=retested(self.issue)
        self.assertIn("可送制作人看图",self.cli("submit"))
        self.issue["fix"]["evidence"]="receipt:different"
        self.assertRaises(ValueError,self.cli,"submit")

    def test_submit_cannot_approve(self):
        self.assertEqual(self.check()[0],"test")
        self.assertEqual(self.record["status"],"REWORK")
        with self.assertRaises(ValueError):
            gate.visual("C12",self.record)

    def test_changed_file(self):
        self.html.write_bytes(b"changed")
        self.assertRaises(ValueError,self.check)

    def test_wrong_version_or_identity(self):
        for entry,key,value in [
            (self.art,"revision","old"),(self.player,"sha256","old"),
            (self.art,"actor","/root"),(self.art,"actor","agent:/ROOT/PLAYER1"),
            (self.player,"evidence",self.art["evidence"]),(self.player,"result","REWORK"),
            (self.record["visual"],"revision","old"),(self.art,"finding","TODO review"),
            (self.issue["retest"],"actor","/root"),(self.issue["retest"],"sha256","old"),
            (self.issue["retest"],"evidence",""),(self.issue,"status","OPEN"),
            (self.sub,"open_issues",["unresolved action"]),(self.sub,"defects",[]),
            (self.sub,"defects",[self.issue,self.issue])]:
            with self.subTest(key=key,value=value),patch.dict(entry,{key:value}):
                self.assertRaises(ValueError,self.check)

    def test_missing_independent_review(self):
        self.sub["reviews"].pop("player_review")
        self.assertRaises(ValueError,self.check)

    def test_missing_retest(self):
        self.issue.pop("retest")
        self.assertRaises(ValueError,self.check)


class Team(unittest.TestCase):
    def setUp(self):
        self.rows=gate.plan([])
        self.sha="a"*40
        self.task=self.rows["C19"]
        self.record=dict(candidate=self.sha,status="PASS",open_issues=[],**example("ui_designer",self.sha),
                         proof={n:"receipt:fixture-"+n for n in gate.gates("C19",self.task)})
        self.record["visual"]=dict(task="C19",revision="test-a",approved_revision="test-a",decision="APPROVED",
                                   reviewer="producer",response="receipt:fixture",overview="artifact:overview",
                                   scene="artifact:scene",motion="artifact:motion")
        for stage in ("make","review","accept"):
            self.record[stage]={n:dict(actor="agent:/root/fixture-"+n,candidate=self.sha,
                result="PASS",finding="fixture only",evidence="artifact:fixture")
                for n in self.task[stage]}
            for entry in self.record[stage].values():
                entry.update({key:"fixture-"+key for key in gate.skills.STAGE_FIELDS[stage]})
        self.record["monitor"]=work(entry["actor"] for stage in gate.skills.STAGE_FIELDS
                                    for entry in self.record[stage].values())
        self.record["standard"]=gate.skills.brief("C19",self.task,gate.skills.cards())["standard"]
        self.record["map_checks"]={key:dict(result="PASS",finding="fixture only",evidence="artifact:fixture-"+key) for key in gate.skills.MAP_CHECKS}

    def test_negative_observation(self):
        self.record["accept"]["qa"]["actual"]="FAIL: regression reproduced"
        self.invalid()

    def test_map_placeholder(self):
        self.record["map_checks"]["growth"]["finding"]="TODO future work"
        self.invalid()

    def test_map_pending(self):
        self.record["map_checks"]["party"]["result"]="PENDING"
        self.invalid()

    def test_baseline_role(self):
        self.task["review"].remove("lead_planner")
        with self.assertRaisesRegex(ValueError,"基础岗位"):
            gate.roles_check(self.rows)

    def test_full_visual(self):
        with self.assertRaisesRegex(ValueError,"制作人"):
            gate.visual("C30",{})

    def test_source_edit(self):
        read=gate.Path.read_text
        def changed(path,*args,**kwargs):
            return read(path,*args,**kwargs)+("changed" if path.name=="qa.toml" else "")
        with patch.object(gate.Path,"read_text",changed):
            self.invalid()

    def test_matrix(self):
        self.assertEqual(gate.roles_check(self.rows),34)
        self.assertEqual(sum(t["enabled"] for t in self.rows.values()),110)
        full=gate.plan(["CX%02d"%i for i in range(1,7)])
        self.assertTrue(all(t["enabled"] for t in full.values()))
        self.assertIn("CX06",full["T07"]["deps"])
        self.assertIn("CX01",full["T01"]["deps"])
        for k,key in [("F04","human_scope"),("C34","C03A"),("C35","C03I")]:
            self.assertIn(key,gate.gates(k,self.rows[k]))

    def test_ok(self):
        gate.check_record("C19",self.task,self.record)

    def test_dropped_agent_not_delivery(self):
        self.record["monitor"].pop()
        self.invalid()

    def test_done_without_run(self):
        self.record["monitor"]=[e for e in self.record["monitor"] if e["event"]=="DONE"]
        self.invalid()

    def test_overlapping_work_elsewhere_not_hidden_by_done(self):
        initial=self.record["monitor"][0]
        duplicate=dict(initial,actor="/root/duplicate",at="2020-01-01T00:00:00+00:00")
        other=dict(monitor=[duplicate,gate.monitor.record("/root/duplicate","DONE","receipt:other")])
        records={"C19":self.record,"C12":other}
        with self.assertRaisesRegex(ValueError,"重复"):
            gate.check_record("C19",self.task,self.record,records)

    def test_monitor_cannot_mask_exit_limit_or_rejection(self):
        owner=self.record["make"]["ui_designer"]["actor"]
        def event(name,**data):
            return gate.monitor.record(owner,name,"receipt:negative",**data)
        for sequence in (
            [event("RUN",local=False,work="C19:design",tokens=5,token_limit=10),
             event("DONE",tokens=11)],
            [event("CRASH"),event("REPLACE",replacement="/root/new_maker"),event("DONE")],
            [event("REJECT",defect="issue",result_key="wrong-size"),event("DONE")],
            [event("REJECT",defect="issue",result_key="wrong-size"),
             event("RUN",local=False,work="C19:design"),event("DONE")],
        ):
            with self.subTest(sequence[0]["event"]),patch.dict(self.record,monitor=self.record["monitor"]+sequence):
                self.invalid()

    def test_rework_owner_and_retest(self):
        item=dict(id="issue",source="receipt:reject",owner_role="ui_designer",
                  owner="/root/fixture-ui_designer",status="OPEN")
        self.record["rework"]=[item]
        self.invalid()
        item.update(status="FIXED",fix=dict(version=self.sha,evidence="receipt:resolution"))
        self.invalid()
        item.update(status="CLOSED",retest=dict(role="qa",actor="/root/fixture-qa",
                    version=self.sha,result="PASS",finding="retested independently",evidence="receipt:retest"))
        self.invalid()
        self.record["monitor"]+=retested(item)
        gate.check_record("C19",self.task,self.record)
        for receipt,key in ((item,"source"),(item["fix"],"evidence"),(item["retest"],"evidence")):
            with patch.dict(receipt,{key:"receipt:unrelated"}):
                self.invalid()
        with patch.dict(self.record,rework=[]):
            self.invalid()
        item["retest"]["actor"]=item["owner"]
        self.invalid()

    def test_proposal_owner_is_assigned_maker(self):
        self.record["proposal"]["actor"]="/root/other"
        self.invalid()

    def test_no_root_as_author(self):
        self.record["make"]["ui_designer"]["actor"]="agent:/root"
        self.record["proposal"]["actor"]="/root"
        self.invalid()

    def test_paused_delivery(self):
        with patch.object(gate,"changes",return_value={"team/records/C19.json"}):
            with self.assertRaisesRegex(ValueError,"暂停投递"):
                gate.delivery(self.rows,{"C19":self.record},{"C19"},self.sha,{"C19"})

    def test_contract(self):
        self.record["standard"]="old"
        self.invalid()

    def test_missing_growth(self):
        del self.record["map_checks"]["growth"]
        self.invalid()

    def test_reused_reference(self):
        self.record["map_checks"]["growth"]=self.record["map_checks"]["party"]
        self.invalid()

    def test_review_method(self):
        self.record["review"]["lead_planner"]["counterexample"]="TODO missing"
        self.invalid()

    def test_no_observation(self):
        self.record["accept"]["qa"]["actual"]=""
        self.invalid()

    def test_all_routes(self):
        library=gate.skills.cards()
        for k,t in self.rows.items():
            brief=gate.skills.brief(k,t,library)
            self.assertTrue(all(brief[s] for s in gate.skills.STAGE_FIELDS))
        self.rows["C19"]["make"].remove("onboarding_planner")
        with self.assertRaisesRegex(ValueError,"onboarding_planner"):
            gate.roles_check(self.rows)

    def test_producer_gate(self):
        for field,value in [("decision","PENDING"),("reviewer","art_director"),("response",""),
                            ("approved_revision","test-b"),("motion",""),("task","C12")]:
            r=dict(self.record,visual={**self.record["visual"],field:value})
            with self.subTest(field=field),self.assertRaises(ValueError):
                gate.visual("C19",r)

    def invalid(self):
        with self.assertRaises(ValueError):
            gate.check_record("C19",self.task,self.record)

    def test_self(self):
        self.record["accept"]["qa"]["actor"]=self.record["make"]["cocos_dev"]["actor"]
        self.invalid()

    def test_old_alias(self):
        self.record["review"]["cocos_architect"]["actor"]="agent:java_arch"
        self.invalid()

    def test_version(self):
        self.record["review"]["art_director"]["candidate"]="b"*40
        self.invalid()

    def test_missing(self):
        self.record["proof"].pop("creator_log")
        self.invalid()

    def test_placeholder(self):
        self.record["accept"]["player_review"]["evidence"]="x"
        self.invalid()

    def test_defects(self):
        self.record["open_issues"]=["hidden NPC"]
        self.invalid()

    def test_requires_dependencies(self):
        with patch.object(gate,"git",return_value=self.sha),self.assertRaises(ValueError):
            gate.validate(self.rows,{"C19":self.record})

    def test_wrong_task(self):
        path="jhwy-client/assets/scripts/Boot.ts"
        with patch.object(gate.monitor,"guard",return_value={}),patch.object(gate,"changes",side_effect=[{path,"team/records/D01.json"},set()]),patch.object(gate,"git",return_value=self.sha),self.assertRaisesRegex(ValueError,"Creator"):
            gate.delivery(self.rows,{"D01":dict(candidate=self.sha,files=[path])},{"D01"},self.sha)

    def test_missing_approval(self):
        with patch.object(gate,"changes",return_value={"jhwy-server/File.java"}),self.assertRaises(ValueError):
            gate.delivery(self.rows,{},set(),self.sha)

if __name__=="__main__":
    unittest.main()
