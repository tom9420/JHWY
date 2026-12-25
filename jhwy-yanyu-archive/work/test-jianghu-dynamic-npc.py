from pathlib import Path
p=Path('work/test-jianghu-combat.cjs');s=p.read_text(encoding='utf-8');i=s.index('const powered=');s=s[:i]+'''assert.equal(JianghuCombat.spec({source:{npc:{1:{4:"GetP('d','temp')"}}}},{journey:{flags:{d:30324}}}).roster[0].id,30324);
'''+s[i:];p.write_text(s,encoding='utf-8')
