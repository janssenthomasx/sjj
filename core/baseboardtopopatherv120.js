/**
 * Module: BaseboardTopoPatherV120
 * Original ID: 98182
 * Exports: BaseboardTopoPatherV120
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BaseboardTopoPatherV120 = void 0;
const i = o(55256),
n = o(82625),
r = o(86866),
a = o(20198),
s = o(19545),
l = o(85492);
class c extends s.BaseTopoPather {

    constructor(e, t, o, i, n, r) {

        super(i, n),
        this.hostFace = e,
        this.index = t,
        this.isAux = o,
        this.opening = r
    }
static faceDirty(e) {

    e instanceof n.Face  &&  c.facePathCache.has(e)  &&  c.facePathCache.delete(e)
}
static calcBaseSweepPath(e) {

    if (!(e instanceof n.Face)) return [];
    if (c.facePathCache.has(e)  &&  c.facePathCache.get(e).topoItems.length > 0  &&  !c.faceChanged(e)) return c.facePathCache.get(e).topoItems;
    if (!e.parent) return [];
    if (0   == =  e.rawPath.outer.length) return [];
    const t = c.calcFaceFloorCurves(e);
    if (!t  ||  0   == =  t.length) return [];
    const o = this.extractCuttingCandidates(e),
    i = this.cutBaseSweepPath(t, o, e),
    r = this.extractPatchedEdges(t, o, e);
    r.forEach((e => {

        for (const t of i) {

            if (t.curve3d.getStartPt().equals(e.curve3d.getStartPt())) {

                e.curve3d.reverse(), e.curve2d.reverse();
                break
            }
        if (t.curve3d.getEndPt().equals(e.curve3d.getEndPt())) {

            e.curve3d.reverse(), e.curve2d.reverse();
            break
        }
}
}));
const a = [...i,
    ...r],
s = {

    topoItems: a,
    faceRealPath: e.realPath
};
return c.facePathCache.set(e, s),
a
}
static faceChanged(e) {

    var t;
    const o = e.realPath,
    i = null   == =  (t = c.facePathCache.get(e))  ||  void 0   == =  t ? void 0 : t.faceRealPath;
    return !i  ||  0   == =  o.length  ||  o.length  ! ==   i.length  ||  o.every((t => {

        i.some((o => l.TgWallUtil.isSameBrepFace({

            s: e.surfaceObj.surface,
            o: t.outer,
            i: [],
            d: e.surfaceObj.sameDirWithSurface
        }, {

        s: e.surfaceObj.surface,
        o: o.outer,
        i: [],
        d: e.surfaceObj.sameDirWithSurface
    })))
}))
}
static calcFaceFloorCurves(e) {

    const t = e.wirePath.outer.filter((e => e.getLength() > 1e-6  &&  Math.abs(e.getStartPt().z)  <=  1e-6  &&  Math.abs(e.getStartPt().z - e.getEndPt().z) < 1e-6));
    if (t  &&  0  ! ==   t.length) return t.forEach((t => {

        const o = t.getStartPt();
        if (t instanceof i.Arc3d) {

            const i = t.getCenter();
            e.surfaceObj.getNormal(o).dot(i.subtracted(o)) > 0  ||  t.reverse()
        } else t.reverse()
})),
t
}
static cutBaseSweepPath(e, t, o) {

    const i = this.extractPtInEdges(e, t, o),
    n = c.PolygonTool().exbool(i, 1e-6, {

        clean: 0,
        scaleFix: 0
    });
return this.extractSortedSplittedBaseEdges(n, e, o)
}
static extractPatchedEdges(e, t, o) {

    const n = [];
    return t.sort(((e, t) => parseInt(e.id) - parseInt(t.id))),
    t.forEach((t => {

        const a = parseInt(t.id);
        t.getBaseboardCutterInfo(o).forEach(((s, l) => {

            const c = s.patchLines;
            c.sort(((t, o) => {

                const i = t.getMidPt(),
                n = o.getMidPt();
                return e[0].getParamAt(i) - e[0].getParamAt(n)
            })), c.forEach(((e, s) => {

            const c = {

                hostFace: o,
                index: 2 * a + s + l,
                isAux: !0,
                curve3d: e,
                curve2d: i.Plane.XOY().getCurve2d(e),
                opening: t instanceof r.Opening ? t : void 0
            };
        n.push(c)
    }))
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
a = t.map((e => i.Plane.XOY().getCurve2d(e)));
r.forEach((e => {

    const t = e.curve.getTangentAt(e.curve.getParamAt(e.from.point)),
    o = a[0].getTangentAt(a[0].getParamAt(e.from.point));
    if (!t.isSameDirection(o)) {

        e.curve.reverse();
        const t = e.from;
        e.to = e.from, e.from = t
    }
})),
r.sort(((e, t) => a[0].getParamAt(e.curve.getMidPt()) - a[0].getParamAt(t.curve.getMidPt())));
let s = 1e4,
l = -1;
const c = [];
for (let e = 0; e < r.length; e++) {

    const t = r[e];
    if (t.oldId.length > 1) {

        const e = t.oldId.filter((e => "base"  ! ==   e)).map((e => parseInt(e.split("_")[0])));
        s = Math.min(...e)
    } else {

    const e = 1e4   == =  s ? l : s;
    0  ! ==   c.length  &&  c[c.length - 1].index  ! ==   e  ||  (l++, s = 1e4);
    const n = {

        hostFace: o,
        index: 1e4   == =  s ? l : s,
        isAux: !1,
        curve3d: i.Plane.XOY().getCurve3d(t.curve),
        curve2d: t.curve
    };
c.push(n)
}
}
return c
}
static extractPtInEdges(e, t, o) {

    const n = [];
    return e.map((e => i.Plane.XOY().getCurve2d(e))).forEach((e => n.push({

        curve: e,
        id: "base"
    }))),
t.sort(((e, t) => parseInt(e.id) - parseInt(t.id))),
t.forEach((e => {

    const t = e.id;
    e.getBaseboardCutterInfo(o).forEach(((e, o) => {

        e.cutPath.forEach(((e, r) => {

            n.push({

                curve: i.Plane.XOY().getCurve2d(e),
                lregion: t,
                id: `${
                    t
                }_${
                r
            }_${
            o
        }`
})
}))
}))
})),
n
}
static extractCuttingCandidates(e) {

    const t = new Set;
    for (const o of e.openings) o.z  <=  1e-6  &&  t.add(o);
    const o = e.getMaster();
    if (o instanceof HSCore.Model.Wall) {

        for (const e of Object.values(o.openings)) e.z  <=  1e-6  &&  t.add(e);
        for (const e of o.parametricOpenings.values()) e.getHoleZ()  <=  1e-6  &&  t.add(e)
    }
return Array.from(t)
}
getSweepPathWithoutCutting() {

    var e;
    const t = null   == =  (e = c.calcBaseSweepPath(this.hostFace).find((e => e.index   == =  this.index  &&  e.isAux   == =  this.isAux)))  ||  void 0   == =  e ? void 0 : e.curve3d;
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

        const t = new c(this.hostFace, this.index, this.isAux, i[e].from, i[e].to, this.opening);
        o.push(t)
    }
return o
}
dump() {

    var e;
    return {

        hostFaceId: this.hostFace.id,
        index: this.index + "",
        isAux: this.isAux,
        openingId: null   == =  (e = this.opening)  ||  void 0   == =  e ? void 0 : e.id,
        from: this.from,
        to: this.to
    }
}
clone() {

    return new c(this.hostFace, this.index, this.isAux, this.from, this.to, this.opening)
}
static PolygonTool() {

    return a.ServiceManager.getMiscService().PTInstance()
}
}
t.BaseboardTopoPatherV120 = c,
c.facePathCache = new Map
}
