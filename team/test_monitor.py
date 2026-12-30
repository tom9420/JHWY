"""Synthetic ledger only. No live process or real receipt is altered."""
from datetime import datetime,timedelta,timezone
import unittest
import monitor


class MonitorTests(unittest.TestCase):
    def setUp(self):
        self.a="/root/author1"
        self.b="/root/author2"
        self.log=[]
        self.records={"C12":{"proposal":{"actor":self.a},"monitor":self.log}}

    def add(self,event,actor=None,**data):
        self.log.append(monitor.record(actor or self.a,event,"receipt:test-only",**data))

    def blocked(self,phase="assign"):
        with self.assertRaises(ValueError):
            monitor.guard("C12",self.records,phase)

    def test_missing_and_partial(self):
        monitor.guard("C12",self.records)
        self.blocked("start")
        self.add("RUN",local=False,work="C12:proposal")
        self.blocked("start")
        self.add("DONE")
        monitor.guard("C12",self.records,"start")
        self.records["C12"]["submission"]={"reviews":{"art_director":{"actor":self.b}}}
        self.blocked("submit")
        self.add("RUN",self.b,local=False,work="C12:art")
        self.add("DONE",self.b)
        monitor.guard("C12",self.records,"submit")

    def test_unavailable_tokens_are_not_zero(self):
        self.add("RUN",local=False,work="C12:proposal")
        self.add("DONE")
        r=monitor.status(self.records)["C12"]
        self.assertEqual(r["unknown_tokens"],[self.a])
        self.assertEqual(r["observed_tokens"],{})

    def test_budget_or_stale_or_missing_observation(self):
        for details in ({"tokens":100,"token_limit":100},{"tokens":None,"token_limit":10},
                        {"at":(datetime.now(timezone.utc)-timedelta(hours=1)).isoformat()}):
            self.log.clear()
            self.add("RUN",local=False,work="C12:brief",**details)
            self.blocked()

    def test_loop_even_if_reassigned(self):
        self.add("REJECT",defect="same",result_key="same_failure")
        self.add("REJECT",self.b,defect="same",result_key="same_failure")
        self.blocked()
        self.add("RESUME",self.b,user_decision="fixture only")
        monitor.guard("C12",self.records)

    def test_cannot_bury_escalation(self):
        for state in ("UNSOLVED","CONFLICT","LOOP","UNFIT","CRASH"):
            self.log.clear()
            self.add(state)
            self.add("DONE")
            self.blocked()

    def test_replacement(self):
        self.add("UNFIT")
        self.blocked()
        self.add("REPLACE",replacement=self.b)
        monitor.guard("C12",self.records)
        self.blocked("start")

    def test_combined_node_memory_and_duplicate(self):
        for count,size,heavy,pid,work in [(2,10,False,22,"b"),(1,2**31,False,22,"b"),
                                         (1,10,True,22,"b"),(1,10,False,11,"b"),(1,10,False,22,"a")]:
            self.log.clear()
            self.add("RUN",local=True,node_count=1,node_bytes=100,rss_bytes=150,
                     pids=[11],heavy=True,work="a")
            other=monitor.record(self.b,"RUN","receipt:test-only",local=True,node_count=count,
                                node_bytes=size,rss_bytes=size,pids=list(range(pid,pid+count)),
                                heavy=heavy,work=work)
            self.records["C19"]={"monitor":[other]}
            self.blocked()

    def test_invalid_meter(self):
        for value in (True,-2,"0"):
            self.log.clear()
            self.add("RUN",local=False,work="C12:proposal")
            self.add("DONE",tokens=value)
            self.blocked()

    def test_done_requires_current_run(self):
        for state in (None,"STOPPED","CRASH"):
            self.log.clear()
            if state:
                self.add("RUN",local=False,work="A")
                self.add(state)
            self.add("DONE")
            self.blocked("start")

    def test_budget_survives_omitted_limit(self):
        for data in ({"tokens":11},{"tokens":10},{"tokens":None},{"tokens":11,"token_limit":15}):
            self.log.clear()
            self.add("RUN",local=False,work="A",tokens=5,token_limit=10)
            self.add("DONE",**data)
            self.blocked("start")

    def test_resource_fault_survives_done(self):
        self.add("RUN",local=True,work="A",heavy=True,node_count=3,node_bytes=3300000000,
                 rss_bytes=3300000000,pids=[1,2,3])
        self.add("DONE")
        self.blocked("start")
        self.add("STOPPED")
        self.blocked("start")
        self.add("RUN",local=False,work="A")
        self.add("DONE")
        monitor.guard("C12",self.records,"start")

    def test_crash_retired_and_new_instance_required(self):
        self.add("RUN",local=False,work="A")
        self.add("CRASH")
        self.add("REPLACE",replacement=self.b)
        self.add("DONE")
        self.blocked("start")
        self.log.pop()
        self.records["C12"]["proposal"]["actor"]=self.b
        self.blocked("start")
        self.add("RUN",self.b,local=False,work="A")
        self.add("DONE",self.b)
        monitor.guard("C12",self.records,"start")

    def test_reject_requires_fix_and_independent_retest(self):
        self.add("REJECT",defect="d",result_key="x")
        self.add("RUN",local=False,work="A")
        self.add("DONE")
        self.blocked("start")
        self.log.pop()
        self.add("FIX",defect="d",version="a"*40)
        self.add("DONE")
        self.blocked("start")
        for actor,version in [(self.a,"a"),(self.b,"b"),(self.b,"a")]:
            self.add("RUN",actor,local=False,work="B")
            self.log.append(monitor.record(actor,"RETEST","receipt:independent",
                                           defect="d",version=version*40,result="PASS"))
            self.add("DONE",actor)
            if actor==self.b and version=="a":
                monitor.guard("C12",self.records,"start")
            else:
                self.blocked("start")
                del self.log[-3:]

    def test_invalid_pid_rejected_before_sampling(self):
        for pids in ([],[0],[-1],[10,10],["all"]):
            self.assertRaises(ValueError,monitor.sample,pids)


if __name__=="__main__":
    unittest.main()
