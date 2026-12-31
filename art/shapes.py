# Draws src/art/shapes.js. Needs: pip install shapely numpy. Run: python art/shapes.py src/art/shapes.js
import numpy as np, math, json
from shapely.geometry import Polygon, Point, LineString, box
from shapely.ops import unary_union as U
from shapely import affinity as A
def rnd(g,o,i): return g.buffer(o).buffer(-o-i).buffer(i)
def poly(*p): return Polygon(p)
def leaf(x,y,l,w,a):
    t=np.linspace(0,math.pi,24); up=[(l*(1-math.cos(k))/2, w*math.sin(k)**.9) for k in t]; dn=[(px,-py) for px,py in reversed(up)]
    return A.translate(A.rotate(Polygon(up+dn[1:-1]),a,origin=(0,0)),x,y)
def curve(f,a,b,n=60): return [(x,f(x)) for x in np.linspace(a,b,n)]
sun=lambda x,y,r: A.scale(Point(x,y).buffer(r),1.04,.96)
S={}
# Hills
S["hills"]=(1600,[Polygon(curve(lambda x:720-170*math.exp(-((x-330)/230)**2)-110*math.exp(-((x-1330)/210)**2)-50*math.exp(-((x-900)/160)**2),-40,1640,80)+[(1640,1060),(-40,1060)])])
# Devils Gate Reservoir: eucalyptus hanging over the water
tw=LineString([(500,-30),(480,300),(530,600),(500,960)]).buffer(15)
S["eucalyptus"]=(1000,[rnd(U([tw]+[leaf(495+(8 if k%2 else -8),70+k*84,440-k*10,46,(28 if k%2 else 152)+(k%3)*7) for k in range(10)]),5,3)])
# Laurel Canyon: a laurel sprig
st=LineString([(130,1030),(330,720),(560,400),(720,30)]).buffer(15)
L=[(205,915),(345,700),(480,512),(595,320),(675,140)]
S["laurel"]=(1000,[rnd(U([st]+[leaf(x,y,400-i*34,64-i*5,-6-i*4) for i,(x,y) in enumerate(L)]+[leaf(x,y,400-i*34,64-i*5,-122+i*3) for i,(x,y) in enumerate(L)]),4,3)])
# Placerita Canyon: oaks
def oak(x,b,h,r): return U([Polygon([(x-20,b-h),(x+20,b-h),(x+34,b),(x-34,b)])]+[Point(x+dx*r,b-h+dy*r).buffer(r*q) for dx,dy,q in((-.6,0,.55),(.62,.02,.52),(0,-.45,.72),(-.05,.1,.6))])
S["trees"]=(1000,[rnd(oak(265,930,330,215),10,6),rnd(oak(740,960,520,265),10,6)])
# Sunnynook River Park: the river, bending
S["river"]=(1000,[LineString([(500+300*math.sin(y/143)*(0.55+y/2100),y) for y in np.linspace(-60,1060,90)]).buffer(95,cap_style=2),sun(190,250,95)])
# On top of a hill, in the dry grass
hy=lambda x:960-300*math.sin(max(0,min(1,(x+60)/1120))*math.pi)
S["grass"]=(1000,[rnd(U([Polygon(curve(hy,-40,1040)+[(1040,1060),(-40,1060)])]+[leaf(x,hy(x)+30,l,25,-90+t) for x,l,t in((70,420,-14),(190,560,-5),(300,380,12),(420,600,-9),(540,480,6),(650,620,10),(770,400,-8),(880,560,13),(970,360,4))]),5,0)])
# Colorado Street Bridge
S["bridge"]=(1600,[box(-40,300,1640,400).union(box(-40,390,1640,1060)).difference(U([A.scale(Point(x,1060).buffer(178),1,3.1) for x in(0,400,800,1200,1600)]))]+[box(x-13,205,x+13,285) for x in range(50,1600,125)])
# Topanga Time Tunnel: arches inside arches
def arch(r): return U([Point(500,520).buffer(r),box(500-r,520,500+r,1060)]).intersection(box(0,0,1000,1060))
S["tunnel"]=(1000,[arch(455).difference(arch(345)),arch(270).difference(arch(170)),arch(100)])
# Will Rogers State Beach
def wave(y,ph,h): return Polygon(curve(lambda x:y-44*math.sin(x/88+ph)-12*math.sin(x/33),-40,1640,140)+[(x,y+h-40*math.sin(x/94+ph+.5)) for x in np.linspace(1640,-40,140)])
S["waves"]=(1600,[sun(370,270,185),wave(520,0,85),wave(690,1.6,90),wave(865,3.1,95)])
# The sun on the home page
S["sun"]=(1000,[sun(500,500,455)])
# The edge of the footer
S["edge"]=(1600,[Polygon(curve(lambda x:50-22*math.sin(x/120)-10*math.sin(x/47),-20,1620,140)+[(1620,600),(-20,600)])])
# A play button
S["play"]=(1000,[rnd(poly((270,170),(840,500),(270,830)),30,30)])
def d(g,seed):
    r=np.random.default_rng(seed); out=[]
    for q in (g.geoms if hasattr(g,'geoms') else [g]):
        for ring in [q.exterior,*q.interiors]:
            n=max(7,int(ring.length/30)); P=[ring.interpolate(i/n,normalized=True) for i in range(n)]
            P=[(p.x+r.normal(0,2.6),p.y+r.normal(0,2.6)) for p in P]
            # points pull, midpoints touch: soft corners, like scissors through thick paper
            m=lambda a,b:((a[0]+b[0])/2,(a[1]+b[1])/2); a=m(P[-1],P[0]); s=f"M{a[0]:.0f} {a[1]:.0f}"
            for i,p in enumerate(P): b=m(p,P[(i+1)%n]); s+=f"Q{p[0]:.0f} {p[1]:.0f} {b[0]:.0f} {b[1]:.0f}"
            out.append(s+"Z")
    return "".join(out)
KEEP=("sun","hills","eucalyptus","laurel","trees","waves","edge","play")
R={k:{"width":w,"cuts":["".join(d(g,s*100+i) for i,g in enumerate(v)) for s in range(3)]} for k,(w,v) in S.items() if k in KEEP}
import sys
open(sys.argv[1],"w").write("// Placeholder art, waiting for Owen's: a few cut-paper shapes the whole site shares, 1000 tall and `width` wide.\n// Each has three slightly different cuts, so it can wobble like stop-motion (see Paper.jsx).\n\nexport const shapes = "+json.dumps(R,indent=1)+";\n")
