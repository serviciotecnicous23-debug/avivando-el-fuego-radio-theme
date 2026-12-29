import sys, json
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen
f=TTFont(sys.argv[1]); gs=f.getGlyphSet(); cmap=f.getBestCmap(); upm=f['head'].unitsPerEm
print('upm',upm,'nombre',f['name'].getDebugName(0),'|',(f['name'].getDebugName(13) or '')[:120])
kern={}
if 'GPOS' in f:
    for lk in f['GPOS'].table.LookupList.Lookup:
        for st in lk.SubTable:
            if st.LookupType==9: st=st.ExtSubTable
            if st.LookupType!=2: continue
            cov=st.Coverage.glyphs
            if st.Format==1:
                for g,ps in zip(cov,st.PairSet):
                    for r in ps.PairValueRecord:
                        v=r.Value1.XAdvance if r.Value1 and hasattr(r.Value1,'XAdvance') else 0
                        kern.setdefault((g,r.SecondGlyph),v)
            else:
                c1=st.ClassDef1.classDefs; c2=st.ClassDef2.classDefs
                for g in cov:
                    a=c1.get(g,0)
                    for g2 in [cmap[ord(c)] for c in 'AVINDOELFUG']:
                        rec=st.Class1Record[a].Class2Record[c2.get(g2,0)]
                        v=rec.Value1.XAdvance if rec.Value1 and hasattr(rec.Value1,'XAdvance') else 0
                        kern.setdefault((g,g2),v)
def palabra(t):
    x=0; pen=SVGPathPen(gs, ntos=lambda v: ('%d'%round(v))); prev=None; bp=BoundsPen(gs)
    for ch in t:
        g=cmap[ord(ch)]
        if prev: x+=kern.get((prev,g),0)
        tp=TransformPen(pen,(1,0,0,-1,x,0)); gs[g].draw(tp)
        gs[g].draw(TransformPen(bp,(1,0,0,-1,x,0)))
        x+=f['hmtx'][g][0]; prev=g
    return {'texto':t,'avance':x,'caja':[round(v) for v in bp.bounds],'d':pen.getCommands()}
o=[palabra('AVIVANDO'),palabra('EL FUEGO')]
for p in o: print(p['texto'],p['avance'],p['caja'],len(p['d']))
json.dump({'upm':upm,'palabras':o},open(sys.argv[2],'w'))
