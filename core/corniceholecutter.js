/**
 * Module: CorniceHoleCutter
 * Original ID: 33696
 * Exports: CorniceTopoPather, CorniceHoleCutter
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CorniceTopoPather = t.CorniceHoleCutter = void 0;
const i = o(55256),
n = o(20198),
r = o(19545),
a = o(64926),
s = o(62266),
l = o(98790);
class c {

    constructor(e, t, o, i) {

        this.id = e,
        this.cutPath = t,
        this.replaceSweepCurves = o,
        this.offsetTop = i
    }
getCorniceCutterInfo(e) {

    return {

        cutPath: this.cutPath,
        replaceSweepCurves: this.replaceSweepCurves
    }
}
}
t.CorniceHoleCutter = c;
class d extends r.BaseTopoPather {

    constructor(e, t, o, i, n) {

        super(o, i),
        this.index = e,
        this.isAux = t,
        this.curve = n
    }
static calcBaseSweepPath(e) {

    if (!e.parent) return [];
    if (0   == =  e.rawPath.outer.length) return [];
    const t = d.calcFaceCeilingCurve(e);
    if (!t) return [];
    const o = this.extractCuttingCandidates(e);
    return this.cutBaseSweepPath(t, o, e)
}
static cutBaseSweepPath(e, t, o) {

    if (0   == =  e.getLength()) return [];
    const i = this.extractPtInEdges(e, t, o),
    n = d.PolygonTool().exbool(i, 1e-6, {

        clean: 0,
        scaleFix: 0
    });
return this.extractSortedSplittedBaseEdges(n, e, o, t)
}
static calcFaceCeilingCurve(e) {

    const t = e.parent.height,
    o = e.wirePath.outer.find((e => Math.abs(e.getStartPt().z - t)  <=  1e-6  &&  Math.abs(e.getStartPt().z - e.getEndPt().z) < 1e-6));
    if (!o) return;
    const n = o.getStartPt();
    if (o instanceof i.Arc3d) {

        const t = o.getCenter();
        e.surfaceObj.getNormal(n).dot(t.subtracted(n)) > 0  &&  o.reverse()
    }
return o
}
static extractCuttingCandidates(e) {

    const t = e.parent,
    o = t.height,
    i = new Map;
    for (const t of e.openings) {

        if (!t.getCorniceCutterInfo) continue;
        const n = t.getCorniceCutterInfo(e);
        if (0   == =  n.cutPath.length) continue;
        const r = o - t.z - t.ZSize,
        a = new c(t.id, n.cutPath, void 0, r);
        i.set(a.id, a)
    }
for (const t of e.parametricOpenings) {

    if (!t.getCorniceCutterInfo) continue;
    const n = t.getCorniceCutterInfo(e);
    if (0   == =  n.cutPath.length) continue;
    const r = o - t.z - t.ZSize,
    a = new c(t.id, n.cutPath, void 0, r);
    i.set(a.id, a)
}
return e.forEachContent((t => {

    if (!HSCore.Util.Molding.isAffectCorniceContent(t)) return;
    const n = t.getCorniceCutterInfo(e);
    if (0   == =  n.cutPath.length) return;
    const r = o - t.z - t.ZSize;
    if (!i.get(t.id)) {

        const e = new c(t.id, n.cutPath, void 0, r);
        i.set(e.id, e)
    }
})),
l.FaceUtil.findCoplanarFaces(e).forEach((e => {

    e  &&  e.forEachContent((t => {

        if (HSCore.Util.Molding.isAffectCoverFacesContent(t)) {

            const n = t.getCorniceCutterInfo(e);
            if (0   == =  n.cutPath.length) return;
            const r = o - t.z - t.ZSize;
            if (!i.get(t.id)) {

                const e = new c(t.id, n.cutPath, void 0, r);
                i.set(e.id, e)
            }
    }
}))
})),
Object.values(t.beams).forEach((t => {

    const o = t.getCorniceCutterInfo(e);
    if (0   == =  o.cutPath.length) return;
    const n = new c(t.id, o.cutPath, void 0, 0);
    i.set(n.id, n)
})),
this.extractCuttingCandidatesFromSketchCeiling(e, i),
this.extractCuttingCandidatesFromParametricCeiling(e, i),
i
}
static extractCuttingCandidatesFromSketchCeiling(e, t) {

    const o = e.parent,
    n = new Set;
    e.roomInfos.forEach((e => {

        e.floors.forEach((e => {

            Object.values(o.children).forEach((t => {

                t instanceof a.NCustomizedCeilingModel  &&  t.isContentInRoom(e)  &&  n.add(t)
            }))
    }))
})),
n.forEach((n => {

    let r = 0;
    const a = (new i.Matrix4).fromArray(n.getLocalToWorldMatrix().toArray());
    n.breps.length > 0  &&  n.breps[0].getFaces().forEach(((s, l) => {

        if (s.getCenterNorm().isParallel({

            x: 0,
            y: 0,
            z: 1
        })) return;
    const d = s.getCentroidPoint().transformed(a),
    h = s.getSurface().transformed(a),
    u = e.surfaceObj.surface;
    if (h.getType()  ! ==   u.getType()) return;
    if (!u.containsPoint(d)) return;
    if (!h.getNormAt(d).isParallel(u.getNormAt(d))) return;
    const g = s.getWires()[0].getCoedge3ds().map((e => e.getCurve().transformed(a)));
    let p, f, m;
    if (e.wirePath.outer.forEach((e => {

        e.isLine3d()  &&  Math.abs(e.getDirection().z) < 1e-6  &&  (p ? p.getMidPt().z < e.getMidPt().z  &&  (p = e) : p = e)
    })), p) {

    p.transform(i.Matrix4.makeTranslate({

        x: 0,
        y: 0,
        z: -p.getStartPt().z
    }));
for (const e of g)
if (Math.abs(e.getStartPt().z - e.getEndPt().z) < 1e-6) {

    const t = e.transformed(i.Matrix4.makeTranslate({

        x: 0,
        y: 0,
        z: -e.getStartPt().z
    })),
n = i.MathAlg.CalculateOverlap.curve3ds(p, t);
if (0   == =  n.length  ||  n[0].range2.getLength() < 1e-6) continue;
t.setRange(n[0].range2), t.transform(i.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: e.getStartPt().z
})), Math.abs(t.getStartPt().z - o.height) < .001 ? f = t : m = t
}
if (f  &&  m) {

    const e = 200 * parseInt(n.id) + r++,
    o = new c(String(e), [], m, 0);
    t.set(o.id, o)
}
}
}))
}))
}
static extractCuttingCandidatesFromParametricCeiling(e, t) {

    const o = e.parent;
    e.roomInfos.forEach((n => {

        n.floors.forEach((n => {

            Object.values(o.children).forEach((r => {

                if (r instanceof s.NCustomizedParametricCeiling  &&  r.isContentInRoom(n)) {

                    let n = 0;
                    r.breps.map((e => e.getFaces())).flat().filter((t => i.MathAlg.Distance.pointToSurface(t.getCentroidPoint().transformed(i.Matrix4.makeTranslate(r)), e.surfaceObj.surface) < 1e-6)).forEach((e => {

                        const a = e.getWires()[0].getCoedge3ds().map((e => e.getCurve().transformed(i.Matrix4.makeTranslate(r))));
                        let s, l;
                        for (const e of a) Math.abs(e.getStartPt().z - e.getEndPt().z) < 1e-6  &&  (Math.abs(e.getStartPt().z - o.height) < .001 ? s = e : l = e);
                        if (s  &&  l) {

                            const e = 200 * parseInt(r.id) + n++,
                            o = new c(String(e), [], l, 0);
                            t.set(o.id, o)
                        }
                }))
        }
}))
}))
}))
}
static extractPtInEdges(e, t, o) {

    const n = Array.from(t.values()),
    r = n.reduce(((t, i) => {

        const n = i.getCorniceCutterInfo(o);
        if (n.replaceSweepCurves  &&  0   == =  n.cutPath.length  &&  e.getRange().containsPoint(e.getParamAt(n.replaceSweepCurves.getMidPt()))) {

            const o = n.replaceSweepCurves,
            i = e.getParamAt(o.getStartPt()),
            r = e.getParamAt(o.getEndPt());
            t.push({

                from: Math.min(i, r),
                to: Math.max(i, r),
                replaceCurve: o
            })
    }
return t
}), []);
r.sort(((e, t) => e.from - t.from));
const a = [];
let s = e.getStartParam();
if (r.length > 0) {

    for (let t = 0; t < r.length; t++) {

        const i = r[t];
        if (i.from - s > 1e-6) {

            const t = e.clone().setRange(s, i.from);
            a.push({

                curve: o.surfaceObj.getCurve2ds([t])[0],
                id: "base"
            })
    }
a.push({

    curve: o.surfaceObj.getCurve2ds([i.replaceCurve])[0],
    id: "base"
}),
s = i.to
}
if (e.getEndParam() - s > 1e-6) {

    const t = e.clone().setRange(s, e.getEndParam());
    a.push({

        curve: o.surfaceObj.getCurve2ds([t])[0],
        id: "base"
    })
}
} else a.push({

curve: o.surfaceObj.getCurve2ds([e])[0],
id: "base"
});
return n.forEach((e => {

    const t = e.getCorniceCutterInfo(o);
    if (0   == =  t.cutPath.length  ||  t.replaceSweepCurves) return;
    const n = t.cutPath.map((e => o.surfaceObj.getCurve2ds([e])[0])),
    r = new i.Loop(n);
    r.isAnticlockwise()  ||  r.reverse();
    const s = r.getAllPoints().map((e => e.y)).sort(((e, t) => e - t))[0];
    r.transform(i.Matrix3.makeScale({

        x: 0,
        y: s
    }, {

    x: 1,
    y: 3
})), r.getAllCurves().forEach(((t, o) => {

a.push({

    curve: t,
    id: `${
        e.id
    }_${
    o
}`,
lregion: e.id
})
}))
})),
a
}
static extractSortedSplittedBaseEdges(e, t, o, n) {

    const r = new Set;
    e.list.forEach((e => {

        e.oldId  &&  e.oldId.length > 0  &&  e.outer.forEach((t => {

            if (t.oldId  &&  t.oldId.includes("base")  &&  1   == =  t.oldId.length) {

                const o = e.oldId.reduce(((e, t) => (e  +=  String(t)) + "_"), "");
                t.oldId.push(o)
            }
    }))
})),
e.root.holes.forEach((e => {

    e.forEach((e => {

        e.oldId  &&  e.oldId.includes("base")  &&  r.add(e.edge)
    }))
})),
e.list.forEach((e => {

    0  ! ==   e.outer.length  &&  e.outer.forEach((e => {

        e.oldId  &&  e.oldId.includes("base")  &&  r.add(e.edge)
    }))
}));
const a = Array.from(r),
s = o.surfaceObj.getCurve2ds([t])[0];
a.forEach((e => {

    const t = e.curve.getTangentAt(e.curve.getParamAt(e.from.point)),
    o = s.getTangentAt(s.getParamAt(e.from.point));
    if (!t.isSameDirection(o)) {

        e.curve.reverse();
        const t = e.from;
        e.to = e.from, e.from = t
    }
})),
a.sort(((e, t) => s.getParamAt(e.curve.getMidPt()) - s.getParamAt(t.curve.getMidPt())));
let l = 1e4,
c = 0;
const h = [];
for (let e = 0; e < a.length; e++) {

    const r = a[e],
    s = o.surfaceObj.getCurve3ds([r.curve])[0],
    u = t.getStartPt().z - s.getStartPt().z;
    let g = l,
    p = "";
    if (r.oldId.length > 1  ||  u > 1e-6) {

        const e = r.oldId.filter((e => "base"  ! ==   e)).map((e => e.split("_").filter((e => !!e)).map((e => parseInt(e))))).flat();
        if (u > 1e-6) {

            const t = Array.from(n.values()).find((e => {

                const t = e.getCorniceCutterInfo(o).replaceSweepCurves;
                if (!t) return !1;
                const n = i.MathAlg.CalculateOverlap.curve3ds(t, s);
                return n.length > 0  &&  n[0].range1.getLength() > 1e-6
            }));
        t  &&  e.push(parseInt(t.id))
    }
e.sort(((e, t) => {

    const o = n.get(String(e)),
    i = n.get(String(t));
    return Math.abs(o.offsetTop - i.offsetTop) < 1e-6 ? e - t : o.offsetTop - i.offsetTop
})),
g = e[0],
p = e.join("_"),
l = g,
c = 0;
const t = h.filter((e => e.index   == =  g)).length;
t > 0  &&  (p  +=  "_" + t)
} else g  *=  200,
g  +=  ++c,
p = g + "";
s.transform(i.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: u
}));
const f = d.offsetZLimit(p, o),
m = {

    hostFace: o,
    index: g,
    toponame: p,
    isAux: !1,
    curve3d: s,
    offset: u,
    curve2d: r.curve,
    offsetZLimit: f
};
h.push(m)
}
return h
}
getSweepPathWithoutCutting() {

    return this.curve.clone()
}
getSweepPath() {

    const e = this.getSweepPathWithoutCutting();
    if (!e) return;
    if (this.from  >=  this.to) return;
    const t = e.getStartParam(),
    o = e.getEndParam(),
    i = t + (o - t) * this.from,
    n = t + (o - t) * this.to;
    return e.setRange(i, n),
    e
}
static offsetZLimit(e, t) {

    const o = e.split("_").filter((e => !!e)),
    i = d.extractCuttingCandidates(t),
    n = o.reduce(((e, t) => {

        const o = i.get(t);
        return o  &&  e.push(o), e
    }), []),
r = t.getMaster();
if (r instanceof HSCore.Model.Wall  ||  r instanceof HSCore.Model.NCustomizedStructure) {

    const e = r.height3d,
    o = [];
    for (const e of n) e.getCorniceCutterInfo(t).replaceSweepCurves  ||  o.push(e.offsetTop);
    return 0   == =  o.length ? e : Math.min(...o, 10)
}
return 10
}
splitByPoints(e) {

    const t = this.getSweepPathWithoutCutting();
    if (!t) return [];
    const o = [],
    i = this.splitParams(t, e);
    for (let e = 0; e < i.length; e++) {

        const t = new d(this.index, this.isAux, i[e].from, i[e].to, this.curve);
        o.push(t)
    }
return o
}
dump() {

    return {

        index: this.index,
        isAux: this.isAux,
        from: this.from,
        to: this.to,
        curve: this.curve.dump()
    }
}
clone() {

    return new d(this.index, this.isAux, this.from, this.to, this.curve)
}
static PolygonTool() {

    return n.ServiceManager.getMiscService().PTInstance()
}
}
t.CorniceTopoPather = d
}
