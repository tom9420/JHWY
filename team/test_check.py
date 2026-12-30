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

    def test_matrix(self):
        self.assertEqual(gate.roles_check(self.rows),20)
        self.assertEqual(sum(t["enabled"] for t in self.rows.values()),110)
        full=gate.plan(["CX%02d"%i for i in range(1,7)])
        self.assertTrue(all(t["enabled"] for t in full.values()))
        self.assertIn("CX06",full["T07"]["deps"])
        self.assertIn("CX01",full["T01"]["deps"])
        for k,key in [("F04","human_scope"),("C34","C03A"),("C35","C03I")]:
            self.assertIn(key,gate.gates(k,self.rows[k]))

    def test_ok(self):
        gate.check_record("C19",self.task,self.record)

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
