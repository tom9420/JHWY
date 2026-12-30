"""Standalone planning checks, no client or simulated receipts."""
import csv
from collections import defaultdict, deque
from pathlib import Path
import re

def rows(name):
    with Path(__file__).with_name(name+'.tsv').open(encoding='utf8') as f:
        return list(csv.reader(f,delimiter='\t'))[1:]

def coords(point):
    return tuple(map(int,point.split(',')))

def sides(s):
    a=s.split('(')[0]
    target,foot=map(coords,re.findall(r'\(([0-9,]+)\)',s))
    return a,target,foot

def adjacent(p,q):
    return sum(abs(i-j) for i,j in zip(p,q))==1

def reach(graph,start):
    seen={start}
    queue=deque([start])
    while queue:
        node=queue.popleft()
        for item in graph[node]:
            if item not in seen:
                seen.add(item)
                queue.append(item)
    return seen

def check():
    links=rows("C12-links")+rows("FZ5-roads")
    places=rows("FZ5-places")
    assert len({r[0] for r in links})==len(links)==30
    assert len({r[0] for r in places})==len(places)
    assert {r[0] for r in places if r[0].startswith('OLD')}=={'OLD%02d'%i for i in range(98)}
    floor=defaultdict(set)
    blocks=defaultdict(set)
    edges=defaultdict(set)
    doors={}
    for key,l,r,rule,owner in links:
        a,b=sides(l)[0],sides(r)[0]
        if key not in {'E06','E08','E09','E12','E16'}:
            edges[a].add(b)
            edges[b].add(a)
        for area,target,foot in (sides(l),sides(r)):
            assert adjacent(target,foot) and target not in blocks[area]
            doors[key,area]=(target,foot)
            floor[area].add(foot)
            blocks[area].add(target)
    assert reach(edges,'F1')==set(floor)-{'F6','HM01','HM02','ROAD'}
    points={}
    for key,a,name,kind,guard,x,y,owner,source in places:
        t,p=coords(x),coords(y)
        assert a in floor and (adjacent(t,p) or (kind=='标' and t==p)),key
        if guard in {row[0] for row in links}:
            assert (t,p)==doors[guard,a],key
        elif kind!='标':
            assert t not in blocks[a],(a,key,t)
            blocks[a].add(t)
        floor[a].add(p)
        points[key]=t
    assert adjacent(points['F3-02'],points['F3-03'])
    assert adjacent(points['F2-05'],points['F2-09'])
    checked=0
    for a in floor:
        assert not floor[a]&blocks[a],(a,floor[a]&blocks[a])
        board=defaultdict(set)
        for x in range(1,30):
            for y in range(1,21):
                H=20
                u,v=64*H+64*(x-y),32+32*(x+y)
                i,j=(u-64*H)/64,(v-32)/32
                assert ((i+j)/2,(j-i)/2)==(x,y)
                checked+=1
                if (x,y) in blocks[a]:
                    continue
                for other in [(x-1,y),(x,y-1)]:
                    if other not in blocks[a] and min(other)>0:
                        board[x,y].add(other)
                        board[other].add((x,y))
        assert floor[a]<=reach(board,next(iter(floor[a]))),a
    assert len(rows('C12-cases'))==14
    for name,area,path in rows('FZ5-footsteps'):
        line=list(map(coords,path.split()))
        assert all(1<=x<30 and 1<=y<=20 for x,y in line),name
        assert all(adjacent(a,b) for a,b in zip(line,line[1:])),name
        assert not set(line)&blocks[area],(name, set(line)&blocks[area])
    for wins,xp,reading,money,energy in [(1,80,112,16,114),(4,140,148,28,96),(20,460,340,92,0)]:
        assert (60+20*wins,20+40+40+12*wins,12+4*wins,120-6*wins)==(xp,reading,money,energy)
    print(len(places),'positions',len(links),'paired links',len(floor),'layers',checked,'projection roundtrips. Anchor grid only.')
if __name__=='__main__':
    check()
