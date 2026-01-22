/**
 * Module: CorniceHoleCutter
 * Original ID: 34256
 * Exports: CorniceTopoPatherV120, CorniceHoleCutter
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CorniceTopoPatherV120 = t.CorniceHoleCutter = void 0;
const i = o(55256),
n = o(82625),
r = o(20198),
a = o(19545),
s = o(64926),
l = o(62266);
class c {

    constructor(e, t, o) {

        this.id = e,
        this.cutPath = t,
        this.replaceSweepCurves = o,
        this.offsetTop = 10
    }
getCorniceCutterInfo(e) {

    return {

        cutPath: this.cutPath,
        replaceSweepCurves: this.replaceSweepCurves
    }
}
}
t.CorniceHoleCutter = c;
class d extends a.BaseTopoPather {

    constructor(e, t, o, i, n) {

        super(i, n),
        this.hostFace = e,
        this.index = t,
        this.isAux = o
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
    t.sort(((e, t) => parseInt(e.id) - parseInt(t.id)));
    const i = this.extractPtInEdges(e, t, o),
    n = d.PolygonTool().exbool(i, 1e-6, {

        clean: 0,
        scaleFix: 0
    });
return this.extractSortedSplittedBaseEdges(n, e, o)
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
    o = [];
    e.holes.forEach((e => {

        if (e.id  &&  e.type  &&  (e.type   == =  n.FaceHoleType.BeamHole  ||  e.type   == =  n.FaceHoleType.OpeningHole)) {

            const t = new c(e.id, e.outer, void 0);
            o.push(t)
        }
}));
const r = new Set;
return e.roomInfos.forEach((e => {

    e.floors.forEach((e => {

        Object.values(t.children).forEach((t => {

            t instanceof s.NCustomizedCeilingModel  &&  t.isContentInRoom(e)  &&  r.add(t)
        }))
}))
})),
Array.from(r).forEach((n => {

    const r = (new i.Matrix4).fromArray(n.getLocalToWorldMatrix().toArray());
    n.breps.length > 0  &&  n.breps[0].getFaces().forEach((a => {

        if (a.getCenterNorm().isParallel({

            x: 0,
            y: 0,
            z: 1
        })) return;
    const s = a.getCentroidPoint().transformed(r),
    l = a.getSurface().transformed(r),
    d = e.surfaceObj.surface;
    if (l.getType()  ! ==   d.getType()) return;
    if (!d.containsPoint(s)) return;
    if (!l.getNormAt(s).isParallel(d.getNormAt(s))) return;
    const h = a.getWires()[0].getCoedge3ds().map((e => e.getCurve().transformed(r))),
    u = e.wirePath.outer.filter((e => Math.abs(e.getStartPt().z - e.getEndPt().z) < 1e-6)).sort(((e, t) => t.getStartPt().z - e.getStartPt().z))[0];
    let g, p;
    u.transform(i.Matrix4.makeTranslate({

        x: 0,
        y: 0,
        z: -u.getStartPt().z
    }));
for (const e of h)
if (Math.abs(e.getStartPt().z - e.getEndPt().z) < 1e-6) {

    const o = e.transformed(i.Matrix4.makeTranslate({

        x: 0,
        y: 0,
        z: -e.getStartPt().z
    })),
n = i.MathAlg.CalculateOverlap.curve3ds(u, o);
if (0   == =  n.length  ||  n[0].range2.getLength() < 1e-6) continue;
o.setRange(n[0].range2), o.transform(i.Matrix4.makeTranslate({

    x: 0,
    y: 0,
    z: e.getStartPt().z
})), Math.abs(o.getStartPt().z - t.height) < .001 ? g = o : p = o
}
if (g  &&  p) {

    const e = new c(n.id, [], p);
    o.push(e)
}
}))
})),
e.roomInfos.forEach((n => {

    n.floors.forEach((n => {

        Object.values(t.children).forEach((r => {

            r instanceof l.NCustomizedParametricCeiling  &&  r.isContentInRoom(n)  &&  r.breps.map((e => e.getFaces())).flat().filter((t => i.MathAlg.Distance.pointToSurface(t.getCentroidPoint().transformed(i.Matrix4.makeTranslate(r)), e.surfaceObj.surface) < 1e-6)).forEach((e => {

                const n = e.getWires()[0].getCoedge3ds().map((e => e.getCurve().transformed(i.Matrix4.makeTranslate(r))));
                let a, s;
                for (const e of n) Math.abs(e.getStartPt().z - e.getEndPt().z) < 1e-6  &&  (Math.abs(e.getStartPt().z - t.height) < .001 ? a = e : s = e);
                if (a  &&  s) {

                    const e = new c(r.id, [], s);
                    o.push(e)
                }
        }))
}))
}))
})),
o
}
static extractPtInEdges(e, t, o) {

    const i = t.filter((t => {

        const i = t.getCorniceCutterInfo(o);
        return !!i.replaceSweepCurves  &&  0   == =  i.cutPath.length  &&  !!e.getRange().containsPoint(e.getParamAt(i.replaceSweepCurves.getMidPt()))
    })).map((e => e.getCorniceCutterInfo(o).replaceSweepCurves)).sort(((t, o) => {

    const i = e.getParamAt(t.getStartPt()),
    n = e.getParamAt(t.getEndPt()),
    r = e.getParamAt(o.getStartPt()),
    a = e.getParamAt(o.getEndPt());
    return Math.min(i, n) - Math.min(r, a)
})).map((t => {

const o = e.getParamAt(t.getStartPt()),
i = e.getParamAt(t.getEndPt());
return {

    from: Math.min(o, i),
    to: Math.max(o, i),
    replaceCurve: t
}
})),
n = [];
let r = e.getStartParam();
if (i.length > 0) {

    for (let t = 0; t < i.length; t++) {

        const a = i[t];
        if (Math.abs(r - a.from) > 1e-6) {

            const t = e.clone().setRange(r, a.from);
            n.push({

                curve: o.surfaceObj.getCurve2ds([t])[0],
                id: "base"
            })
    }
n.push({

    curve: o.surfaceObj.getCurve2ds([a.replaceCurve])[0],
    id: "base"
}),
r = a.to
}
if (Math.abs(e.getEndParam() - r) > 1e-6) {

    const t = e.clone().setRange(r, e.getEndParam());
    n.push({

        curve: o.surfaceObj.getCurve2ds([t])[0],
        id: "base"
    })
}
} else n.push({

curve: o.surfaceObj.getCurve2ds([e])[0],
id: "base"
});
const a = [];
return t.filter((e => {

    const t = e.getCorniceCutterInfo(o);
    return t.cutPath.length > 0  &&  !t.replaceSweepCurves
})).sort(((e, t) => parseInt(e.id) - parseInt(t.id))).forEach((e => {

a.find((t => t.id   == =  e.id))  ||  a.push(e)
})),
a.forEach(((e, t) => {

    e.getCorniceCutterInfo(o).cutPath.forEach(((e, i) => {

        n.push({

            curve: o.surfaceObj.getCurve2ds([e])[0],
            id: `${
                t
            }_${
            i
        }`,
    lregion: t
})
}))
})),
n
}
static extractSortedSplittedBaseEdges(e, t, o) {

    const n = new Set;
    e.root.holes.forEach((e => {

        e.forEach((e => {

            e.oldId  &&  e.oldId.includes("base")  &&  n.add(e.edge)
        }))
})),
e.list.forEach((e => {

    0  ! ==   e.outer.length  &&  e.outer.forEach((e => {

        e.oldId  &&  e.oldId.includes("base")  &&  n.add(e.edge)
    }))
}));
const r = Array.from(n),
a = o.surfaceObj.getCurve2ds([t])[0];
r.forEach((e => {

    const t = e.curve.getTangentAt(e.curve.getParamAt(e.from.point)),
    o = a.getTangentAt(a.getParamAt(e.from.point));
    if (!t.isSameDirection(o)) {

        e.curve.reverse();
        const t = e.from;
        e.to = e.from, e.from = t
    }
})),
r.sort(((e, t) => a.getParamAt(e.curve.getMidPt()) - a.getParamAt(t.curve.getMidPt())));
let s = 1e4,
l = 100;
const c = [];
for (let e = 0; e < r.length; e++) {

    const n = r[e];
    if (n.oldId.length > 1) {

        const e = n.oldId.filter((e => "base"  ! ==   e)).map((e => parseInt(e.split("_")[0])));
        s = Math.min(s, ...e)
    } else {

    const e = o.surfaceObj.getCurve3ds([n.curve])[0],
    r = t.getStartPt().z - e.getStartPt().z;
    e.transform(i.Matrix4.makeTranslate({

        x: 0,
        y: 0,
        z: r
    }));
const a = {

    hostFace: o,
    index: 1e4   == =  s ? l++ : s + 1,
    isAux: !1,
    curve3d: e,
    offset: r,
    curve2d: n.curve
};
c.push(a),
s = 1e4
}
}
return c
}
getSweepPathWithoutCutting() {

    var e;
    const t = null   == =  (e = d.calcBaseSweepPath(this.hostFace).find((e => e.index   == =  this.index  &&  e.isAux   == =  this.isAux)))  ||  void 0   == =  e ? void 0 : e.curve3d;
    return null  ==  t ? void 0 : t.clone()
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
splitByPoints(e) {

    const t = this.getSweepPathWithoutCutting();
    if (!t) return [];
    const o = [],
    i = this.splitParams(t, e);
    for (let e = 0; e < i.length; e++) {

        const t = new d(this.hostFace, this.index, this.isAux, i[e].from, i[e].to);
        o.push(t)
    }
return o
}
dump() {

    return {

        hostFaceId: this.hostFace.id,
        index: this.index + "",
        isAux: this.isAux,
        from: this.from,
        to: this.to
    }
}
clone() {

    return new d(this.hostFace, this.index, this.isAux, this.from, this.to)
}
static PolygonTool() {

    return r.ServiceManager.getMiscService().PTInstance()
}
}
t.CorniceTopoPatherV120 = d
}
