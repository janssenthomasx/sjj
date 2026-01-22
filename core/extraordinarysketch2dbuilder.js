/**
 * Module: ExtraordinarySketch2dBuilder
 * Original ID: 77756
 * Exports: ExtraordinarySketch2dBuilder
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ExtraordinarySketch2dBuilder = void 0;
const i = o(97657),
n = o(55256),
r = o(20198),
a = o(26749),
s = o(9852),
l = o(31177),
c = o(63905),
d = o(18687),
h = o(88143),
u = o(31247),
g = o(66805),
p = o(41861),
f = o(33082);
class m {

    constructor(e) {

        this.sketchable = e,
        this.tol = 1e-6,
        this.exBuilderRegion2PtInEdges = e => {

            const t = [];
            return e.outer.forEach((o => {

                t.push({

                    curve: o.curve,
                    lregion: e.topo,
                    id: o.topo
                })
        })),
    e.holes.forEach((o => {

        o.forEach((o => {

            t.push({

                curve: o.curve,
                lregion: e.topo,
                id: o.topo
            })
    }))
})),
t
};
const t = e.getSketch();
this._sketch2d = t ? Object.assign({
}, t) : void 0
}
getSketch() {

    return this._sketch2d
}
updateSketch2d(e) {

    e  &&  this.sketchable.updateSketch(e);
    const t = this.sketchable.getSketch();
    t  &&  (this._sketch2d = Object.assign({
    }, t))
}
getAllPoints() {

    if (!this._sketch2d) return [];
    const e = new Set;
    return this._sketch2d.faces.forEach((t => {

        [t.outerLoop, ...t.innerLoops].forEach((t => {

            t.coedges.forEach((t => {

                (t.edge.curve instanceof c.ExtraordinaryLine2d  ||  t.edge.curve instanceof h.ExtraordinaryCircleArc2d)  &&  (e.add(t.edge.curve.from), e.add(t.edge.curve.to))
            }))
    }))
})),
Array.from(e)
}
getAllBuilderRegions(e) {

    return this._sketch2d ? this._sketch2d.faces.map((t => t.toBuilderRegion(e))) : []
}
findFaceByCoedge(e) {

    if (this._sketch2d) return this._sketch2d.faces.find((t => [t.outerLoop, ...t.innerLoops].some((t => t.coedges.some((t => t   == =  e))))))
}
changeBackground(e) {

    this._sketch2d  &&  (this._sketch2d.background = e, this.updateSketch2d(this._sketch2d), this.update())
}
addSplitPoint(e, t) {

    if (!this._sketch2d) return;
    const o = HSCore.Util.ExtraordinarySketch2d.cloneSketchData(this._sketch2d),
    r = HSCore.Util.ExtraordinarySketch2d.getAllEdgesFromSketchData(o).find((e => e.id   == =  t.id));
    if (e.setType(i.ExPointType.split), r.curve instanceof d.ExtraordinaryCircle2d) return;
    if (!r.curve.toMathCurve().containsPoint(e)) return;
    const a = r.curve;
    if ((a instanceof c.ExtraordinaryLine2d  ||  a instanceof h.ExtraordinaryCircleArc2d)  &&  (new n.Vector2(a.from).equals(e)  ||  new n.Vector2(a.to).equals(e))) return;
    const s = [];
    o.faces.forEach((e => {

        [e.outerLoop, ...e.innerLoops].forEach((e => {

            e.coedges.some((e => e.edge.id   == =  r.id))  &&  s.push(e)
        }))
})),
p.Logger.console.assert(s.length  <=  2, "exsketch2dbuilder: matched wires number must be less than two!");
const {

    curve1: u,
    curve2: g
} = a.split(e),
f = new l.ExtraordinaryEdge(u, t.id + "", t.topos),
m = new l.ExtraordinaryEdge(g, void 0, t.topos),
y = [m.coedges[0],
    f.coedges[0]],
_ = [f.coedges[1],
    m.coedges[1]];
s.forEach((e => {

    const t = -1   == =  e.coedges.indexOf(r.coedges[0]) ? e.coedges.indexOf(r.coedges[1]) : e.coedges.indexOf(r.coedges[0]),
    o = e.coedges.slice();
    e.coedges[t].isRev ? o.splice(t, 1, ...y) : o.splice(t, 1, ..._), e.setCoedges(o)
})),
this.updateSketch2d(o)
}
clear() {

    this._sketch2d  &&  (this._sketch2d.faces = [])
}
addPaths(e) {

    this.update(void 0, e)
}
addRegions(e) {

    this.update(e)
}
mergeFaces(e) {

    const t = this;
    if (!this._sketch2d) return;
    const o = HSCore.Util.ExtraordinarySketch2d.getAllEdgesFromFaces(e),
    i = HSCore.Util.ExtraordinarySketch2d.getAllPointsFromEdges(o),
    r = o.reduce(((e, t) => ((t.curve instanceof d.ExtraordinaryCircle2d  ||  t.curve instanceof h.ExtraordinaryCircleArc2d)  &&  e.push(t.curve.center), e)), []),
    a = [];
    e.forEach((e => {

        const t = e.toBuilderRegion();
        a.push(...this.exBuilderRegion2PtInEdges(t))
    }));
const {

    list: u
} = m.PolygonTool().exbool(a, this.tol, {

clean: 1,
scaleFix: 0
}),
g = [];
u[0].holes.forEach((e => {

    const t = new Set,
    o = [];
    e.forEach((e => {

        var i;
        null   == =  (i = e.edge.coedges.find((t => t  ! ==   e)).region.oldId)  ||  void 0   == =  i  ||  i.forEach((e => {

            const {

                faceId: i,
                topoName: n
            } = HSCore.Model.ExtraordinaryFace2d.decodeTopoName(e + "");
        n  &&  "background"  ! ==   n  &&  -1  ! ==   i  &&  (t.add(n), o.length  &&  o[0] > i ? o.unshift(i) : o.push(i))
    }))
}));
const a = [];
e.forEach((e => {

    var t;
    const o = e.isRev ? e.edge.curve : e.edge.curve.reversed(),
    i = null   == =  (t = e.oldId)  ||  void 0   == =  t ? void 0 : t.map((e => (e + "").split("_")[0]));
    a.unshift({

        curve: o,
        curveIds: i
    })
}));
const u = a.map((e => {

    let t;
    if (e.curve instanceof n.Arc2d) {

        const o = e.curve.getCenter(),
        n = r.find((e => o.equals(e))),
        a = e.curve.getRadius();
        if (e.curve.isClosed()) t = d.ExtraordinaryCircle2d.create(n, a, e.curve.isCCW());
        else {

            const o = e.curve.getStartPt(),
            r = e.curve.getEndPt(),
            a = i.find((e => o.equals(e))),
            s = i.find((e => r.equals(e)));
            t = h.ExtraordinaryCircleArc2d.create(a, s, n, e.curve.isCCW())
        }
} else {

const o = e.curve.getStartPt(),
n = e.curve.getEndPt(),
r = i.find((e => o.equals(e))),
a = i.find((e => n.equals(e)));
t = c.ExtraordinaryLine2d.create(r, a)
}
const o = e.curveIds  &&  e.curveIds.length > 0 ? e.curveIds[0] : void 0;
return new l.ExtraordinaryEdge(t, o)
})),
p = new s.ExtraordinaryFace2d(o[0] + "");
p.outerLoop.setCoedges(u.map((e => e.coedges[1]))), p.topos = Array.from(t), g.push(p)
})),
e.forEach((e => {

    const o = e.outerLoop.coedges.map((e => e.another));
    t._sketch2d.faces.forEach((t => {

        if (t   == =  e) return;
        const i = [];
        t.innerLoops.forEach((e => {

            e.coedges.some((e => o.includes(e)))  ||  i.push(e)
        })), i.length < t.innerLoops.length  &&  t.setInnerLoops(i)
}))
})),
this._sketch2d.faces = this._sketch2d.faces.filter((t => !e.includes(t))),
this._sketch2d.faces.push(...g),
this.updateSketch2d(this._sketch2d),
this.update()
}
removeEdges(e) {

    this.update(void 0, void 0, e)
}
removeFace(e) {

    if (!this._sketch2d) return;
    const t = f.ExtraordinarySketch2d.cloneSketchData(this._sketch2d),
    o = t.faces.find((t => t.id   == =  e.id)),
    i = o.outerLoop.coedges.map((e => e.another));
    t.faces.forEach((e => {

        if (e   == =  o) return;
        const t = [];
        e.innerLoops.forEach((e => {

            e.coedges.some((e => i.includes(e)))  ||  t.push(e)
        })), t.length < e.innerLoops.length  &&  e.setInnerLoops(t)
})),
t.faces = t.faces.filter((e => e  ! ==   o)),
this.updateSketch2d(t),
this.update()
}
removeFaces(e) {

    if (!this._sketch2d) return;
    const t = f.ExtraordinarySketch2d.cloneSketchData(this._sketch2d),
    o = e.map((e => e.id)),
    i = t.faces.filter((e => o.includes(e.id)));
    i.forEach((e => {

        const o = e.outerLoop.coedges.map((e => e.another));
        t.faces.forEach((t => {

            if (t   == =  e) return;
            const i = [];
            t.innerLoops.forEach((e => {

                e.coedges.some((e => o.includes(e)))  ||  i.push(e)
            })), i.length < t.innerLoops.length  &&  t.setInnerLoops(i)
    }))
})),
t.faces = t.faces.filter((e => !i.includes(e))),
this.updateSketch2d(t),
this.update()
}
addGuideLines(e) {

    if (!this._sketch2d) return;
    const t = [...e,
        ...this._sketch2d.guidelines];
    this._sketch2d.guidelines = t,
    this.sketchable.updateSketch(this._sketch2d)
}
removeGuideLines(e) {

    this._sketch2d  &&  (this._sketch2d.guidelines = this._sketch2d.guidelines.filter((t => !e.includes(t))), this.sketchable.updateSketch(this._sketch2d))
}
update(e, t, o) {

    if (!this._sketch2d) return;
    const i = this._preBuild(e, t, o),
    n = this._updateTopoGraph(i);
    this._updateCanvas(i, n),
    this.sketchable.updateSketch(this._sketch2d)
}
updateAppendix(e) {

}
_preBuild(e, t, o) {

    this.updateSketch2d();
    const i = this._sketch2d.background.toBuilderRegions(),
    n = this._getPreBuildFaceRegions(o),
    r = [];
    i.forEach((e => r.push(...this.exBuilderRegion2PtInEdges(e)))),
    n.forEach((e => r.push(...this.exBuilderRegion2PtInEdges(e)))),
    e  &&  e.forEach((e => r.push(...this.exBuilderRegion2PtInEdges(e)))),
    t  &&  t.forEach((e => r.push({

        curve: e.curve,
        id: e.topo
    })));
const s = this.getAllPoints(),
l = new Map;
for (const e of s) {

    const t = a.ExtraordinaryPoint2d.getCode(e);
    l.set(t, e)
}
const c = new Map;
for (const e of this._sketch2d.faces) c.set(e.id, e);
return {

    ptInEdges: r,
    encodedPointMp: l,
    oldfaceMap: c
}
}
_getPreBuildFaceRegions(e) {

    return this.getAllBuilderRegions(e)
}
_updateTopoGraph(e) {

    const {

        list: t
    } = m.PolygonTool().exbool(e.ptInEdges, this.tol, {

    clean: 1,
    scaleFix: 0
}),
o = new Map,
i = new Map,
n = new Set;
return t.forEach((t => {

    t.oldId  &&  t.oldId.includes("background")  &&  (t.oldId.map((e => s.ExtraordinaryFace2d.decodeTopoName(e))).forEach((n => {

        if (-1  ! ==   n.faceId) {

            const i = e.oldfaceMap.get(n.faceId);
            o.get(i) ? o.get(i).push(t) : o.set(i, [t])
        }
    i.get(t) ? i.get(t).push({

        face: void 0,
        topoName: n.topoName
    }) : i.set(t, [{

        face: void 0,
        topoName: n.topoName
    }])
})), [t.outer, ...t.holes].forEach((e => {

e.forEach((e => {

    n.add(e)
}))
})))
})),
{

    list: t,
    oldFace2Regions: o,
    regionTopoInfoMp: i,
    ptCoedgeSet: n
}
}
_updateCanvas(e, t) {

    const {

        newCoedgeMp: o
    } = this._generateNewEdges(t.ptCoedgeSet, e),
i = this._generateFaces(e, t, o);
this._sketch2d.faces = i
}
_generateFaces(e, t, o) {

    const i = new Map,
    n = new Map,
    r = new Map;
    for (const [, a] of e.oldfaceMap) {

        const e = t.oldFace2Regions.get(a);
        if (!e  ||  0   == =  e.length) continue;
        const l = e.filter((e => !i.get(e)));
        l.sort(((e, t) => (e.oldId ? e.oldId.length : 0) - (t.oldId ? t.oldId.length : 0)));
        const c = l[0],
        d = a,
        h = new Map;
        d.outerLoop.coedges.forEach((e => {

            h.set(e.topoName, e)
        }));
    const u = [];
    c.outer.forEach((e => {

        var t;
        const i = o.get(e),
        n = null   == =  (t = e.oldId)  ||  void 0   == =  t ? void 0 : t.find((e => h.get(e)));
        if (n) {

            const e = h.get(n);
            u.includes(e)  ||  i.edge.forceSetId(e.edge.id)
        }
    u.push(i), r.set(e, i)
}));
const p = new g.ExtraordinaryWire(u),
f = new s.ExtraordinaryFace2d(d.id.toString());
n.set(f, {

    outer: p,
    holes: [],
    region: c
}),
i.set(c, f);
const m = this._generateFaceTopoName(c);
f.topos = m
}
for (const [e] of t.regionTopoInfoMp) {

    if (i.get(e)) continue;
    const t = [];
    e.outer.forEach((e => {

        const i = o.get(e);
        t.push(i), r.set(e, i)
    }));
const a = new s.ExtraordinaryFace2d,
l = new g.ExtraordinaryWire(t);
n.set(a, {

    outer: l,
    holes: [],
    region: e
}),
i.set(e, a);
const c = this._generateFaceTopoName(e);
a.topos = c
}
for (const [e, t] of n) {

    const o = [];
    t.region.holes.forEach((e => {

        const t = [];
        e.forEach((e => {

            const o = e.edge.coedges.find((t => t  ! ==   e)),
            i = r.get(o),
            n = i.edge.coedges.find((e => e  ! ==   i));
            t.push(n)
        }));
    const i = new g.ExtraordinaryWire(t);
    o.push(i)
})),
n.get(e).holes = o,
e.setOuterLoop(t.outer),
e.setInnerLoops(o)
}
return Array.from(i.values())
}
_generateNewEdges(e, t) {

    const o = new Map,
    i = new Map;
    for (const n of e) {

        const e = n.edge;
        let r = o.get(e);
        r  ||  (r = this._createNewEdge(e, t), o.set(e, r));
        const a = r.coedges.find((e => e.isRev   == =  n.isRev));
        i.set(n, a)
    }
return {

    newEdgeMp: o,
    newCoedgeMp: i
}
}
_createNewEdge(e, t) {

    const o = this._generateEdgeTopoName(e);
    if (e.curve instanceof n.Arc2d) {

        const i = e.curve.getRadius(),
        n = e.curve.isCCW(),
        r = e.curve.getCenter();
        if (e.curve.isClosed()) {

            const e = d.ExtraordinaryCircle2d.create(a.ExtraordinaryPoint2d.create(r), i, n);
            return new l.ExtraordinaryEdge(e, void 0, o)
        } {

        const i = a.ExtraordinaryPoint2d.getCode(e.from.point);
        let s;
        t.encodedPointMp.get(i) ? s = t.encodedPointMp.get(i) : (s = a.ExtraordinaryPoint2d.create(e.from.point), t.encodedPointMp.set(i, s));
        const c = a.ExtraordinaryPoint2d.getCode(e.to.point);
        let d;
        t.encodedPointMp.get(c) ? d = t.encodedPointMp.get(c) : (d = a.ExtraordinaryPoint2d.create(e.to.point), t.encodedPointMp.set(c, d));
        const u = h.ExtraordinaryCircleArc2d.create(s, d, a.ExtraordinaryPoint2d.create(r), n);
        return new l.ExtraordinaryEdge(u, void 0, o)
    }
}
if (e.curve instanceof n.Line2d) {

    const i = a.ExtraordinaryPoint2d.getCode(e.from.point);
    let n;
    t.encodedPointMp.get(i) ? n = t.encodedPointMp.get(i) : (n = a.ExtraordinaryPoint2d.create(e.from.point), t.encodedPointMp.set(i, n));
    const r = a.ExtraordinaryPoint2d.getCode(e.to.point);
    let s;
    t.encodedPointMp.get(r) ? s = t.encodedPointMp.get(r) : (s = a.ExtraordinaryPoint2d.create(e.to.point), t.encodedPointMp.set(r, s));
    const d = c.ExtraordinaryLine2d.create(n, s);
    return new l.ExtraordinaryEdge(d, void 0, o)
}
p.Logger.console.assert(!1, "ExtraordinarySketch2dBuilder: curve not support!(_createNewEdge)")
}
_generateEdgeTopoName(e) {

    var t;
    const o = new Set;
    return null   == =  (t = e.oldId)  ||  void 0   == =  t  ||  t.forEach((e => {

        const t = u.ExtraordinaryCoedge.decodeTopoName(e);
        t  &&  t.edgeTopoName  &&  t.edgeTopoName.split(":").forEach((e => o.add(e)))
    })),
0   == =  o.size ? [] : Array.from(o).sort()
}
_generateFaceTopoName(e) {

    var t;
    const o = new Set;
    return null   == =  (t = e.oldId)  ||  void 0   == =  t  ||  t.forEach((e => {

        const t = u.ExtraordinaryCoedge.decodeTopoName(e);
        t  &&  t.edgeTopoName  &&  t.edgeTopoName.split(":").forEach((e => "background"  ! ==   e  &&  o.add(e)))
    })),
0   == =  o.size ? [] : Array.from(o).sort()
}
static PolygonTool() {

    return r.ServiceManager.getMiscService().PTInstance()
}
}
t.ExtraordinarySketch2dBuilder = m
}
