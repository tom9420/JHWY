"""Isolated fixtures, never write acceptance receipts."""
import unittest
from unittest.mock import patch
import check as gate

class Team(unittest.TestCase):
    def setUp(self):
        self.rows=gate.plan([])
        self.sha="a"*40
        self.task=self.rows["C19"]
        self.record=dict(candidate=self.sha,status="PASS",open_issues=[],
                         proof={n:"receipt:fixture-"+n for n in gate.gates("C19",self.task)})
        self.record["visual"]=dict(task="C19",revision="test-a",approved_revision="test-a",decision="APPROVED",
                                   reviewer="producer",response="receipt:fixture",overview="artifact:overview",
                                   scene="artifact:scene",motion="artifact:motion")
        for stage in ("make","review","accept"):
            self.record[stage]={n:dict(actor="agent:fixture-"+n,candidate=self.sha,
                result="PASS",finding="fixture only",evidence="artifact:fixture")
                for n in self.task[stage]}
            for entry in self.record[stage].values():
                entry.update({key:"fixture-"+key for key in gate.skills.STAGE_FIELDS[stage]})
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
        with patch.object(gate,"changes",side_effect=[{path,"team/records/D01.json"},set()]),patch.object(gate,"git",return_value=self.sha),self.assertRaisesRegex(ValueError,"Creator"):
            gate.delivery(self.rows,{"D01":dict(candidate=self.sha,files=[path])},{"D01"},self.sha)

    def test_missing_approval(self):
        with patch.object(gate,"changes",return_value={"jhwy-server/File.java"}),self.assertRaises(ValueError):
            gate.delivery(self.rows,{},set(),self.sha)

if __name__=="__main__":
    unittest.main()
