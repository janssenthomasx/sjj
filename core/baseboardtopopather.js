/**
 * Module: BaseboardTopoPather
 * Original ID: 4958
 * Exports: BaseboardTopoPather
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BaseboardTopoPather = void 0;
const i = o(55256),
n = o(82625),
r = o(20198),
a = o(19545),
s = o(85492),
l = o(14502),
c = o(98790);
class d extends a.BaseTopoPather {

    constructor(e, t, o, i, n) {

        super(o, i),
        this.index = e,
        this.isAux = t,
        this.curve = n.clone()
    }
static faceDirty(e) {

    e instanceof n.Face  &&  d.facePathCache.has(e)  &&  d.facePathCache.delete(e)
}
static calcBaseSweepPath(e) {

    if (!(e instanceof n.Face)) return [];
    if (d.facePathCache.has(e)  &&  d.facePathCache.get(e).topoItems.length > 0  &&  !d.faceChanged(e)) return d.facePathCache.get(e).topoItems;
    if (!e.parent) return [];
    if (0   == =  e.wirePath.outer.length) return [];
    const t = d.calcFaceFloorCurves(e);
    if (!t  ||  0   == =  t.length) return [];
    const o = this.extractCuttingCandidates(e),
    i = this.cutBaseSweepPath(t, o, e),
    r = this.extractPatchedEdges(t, o, e);
    r.forEach((e => {

        for (const t of i) {

            if (t.curve3d.getStartPt().equals(e.curve3d.getEndPt())) {

                e.curve3d.reverse(), e.curve2d.reverse();
                break
            }
        if (t.curve3d.getEndPt().equals(e.curve3d.getStartPt())) {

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
return d.facePathCache.set(e, s),
a
}
static faceChanged(e) {

    var t;
    const o = e.realPath,
    i = null   == =  (t = d.facePathCache.get(e))  ||  void 0   == =  t ? void 0 : t.faceRealPath;
    return !i  ||  0   == =  o.length  ||  o.length  ! ==   i.length  ||  o.every((t => {

        i.some((o => s.TgWallUtil.isSameBrepFace({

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
    n = d.PolygonTool().exbool(i, 1e-6, {

        clean: 0,
        scaleFix: 0
    });
return this.extractSortedSplittedBaseEdges(n, e, o, t)
}
static extractPatchedEdges(e, t, o) {

    const n = [];
    return t.forEach((t => {

        const r = parseInt(t.id);
        t.getBaseboardCutterInfo(o).forEach(((t, a) => {

            const s = t.patchLines;
            s.sort(((t, o) => {

                const i = t.getMidPt(),
                n = o.getMidPt();
                return e[0].getParamAt(i) - e[0].getParamAt(n)
            })), s.forEach(((e, t) => {

            const s = 2 * r + t + a,
            l = {

                toponame: String(s),
                hostFace: o,
                index: s,
                isAux: !0,
                curve3d: e,
                curve2d: i.Plane.XOY().getCurve2d(e),
                zlimit: 10
            };
        n.push(l)
    }))
}))
})),
n
}
static extractSortedSplittedBaseEdges(e, t, o, n) {

    var r;
    const a = new Set;
    e.list.forEach((e => {

        e.oldId  &&  e.oldId.length > 0  &&  e.outer.forEach((t => {

            t.oldId  &&  t.oldId.includes("base")  &&  1   == =  t.oldId.length  &&  e.oldId.forEach((e => {

                t.oldId.indexOf(e) < 0  &&  t.oldId.push(e)
            }))
    }))
})),
e.root.holes.forEach((e => {

    e.forEach((e => {

        e.oldId  &&  e.oldId.includes("base")  &&  a.add(e.edge)
    }))
})),
e.list.forEach((e => {

    if (0   == =  e.outer.length) return;
    const t = e.oldId;
    e.outer.forEach((e => {

        e.oldId  &&  e.oldId.includes("base")  &&  (null  ==  t  ||  t.forEach((t => {

            var o, i;
            "base"   == =  t  ||  (null   == =  (o = e.oldId)  ||  void 0   == =  o ? void 0 : o.includes(t))  ||  null   == =  (i = e.oldId)  ||  void 0   == =  i  ||  i.push(t)
        }))), e.oldId  &&  e.oldId.includes("base")  &&  a.add(e.edge)
}))
}));
const s = Array.from(a),
l = t.map((e => i.Plane.XOY().getCurve2d(e)));
s.forEach((e => {

    const t = e.curve.getTangentAt(e.curve.getParamAt(e.from.point)),
    o = l[0].getTangentAt(l[0].getParamAt(e.from.point));
    if (!t.isSameDirection(o)) {

        e.curve.reverse();
        const t = e.from;
        e.to = e.from, e.from = t
    }
})),
s.sort(((e, t) => l[0].getParamAt(e.curve.getMidPt()) - l[0].getParamAt(t.curve.getMidPt())));
let c = 1e4,
h = 0;
const u = [];
for (let e = 0; e < s.length; e++) {

    const t = s[e];
    let a = c,
    l = "";
    if (t.oldId.length > 1) {

        const e = null   == =  (r = t.oldId)  ||  void 0   == =  r ? void 0 : r.filter((e => "base"  ! ==   e)).map((e => parseInt(e.split("_")[0])));
        e.sort(((e, t) => {

            const o = n.get(String(e)),
            i = n.get(String(t));
            return Math.abs(o.z - i.z) < 1e-6 ? e - t : o.z - i.z
        })),
    a = e[0],
    l = e.join("_");
    const o = u.reduce(((e, t) => {

        const o = t.toponame.length - l.length;
        return 2  ! ==   o  &&  0  ! ==   o  ||  !t.toponame.includes(l)  ||  (e  +=  1), e
    }), 0);
o > 0  &&  (l  +=  "_", l  +=  o),
c = a,
h = 0
} else a  *=  200,
a  +=  ++h,
l = a + "";
const g = d.zlimit(l, o),
p = {

    hostFace: o,
    index: a,
    toponame: l,
    isAux: !1,
    curve3d: i.Plane.XOY().getCurve3d(t.curve),
    curve2d: t.curve,
    zlimit: g
};
u.push(p)
}
return u
}
static extractPtInEdges(e, t, o) {

    const n = [];
    return e.map((e => i.Plane.XOY().getCurve2d(e))).forEach((e => n.push({

        curve: e,
        id: "base"
    }))),
t.forEach((e => {

    const t = e.id;
    e.getBaseboardCutterInfo(o).forEach(((e, o) => {

        const r = new i.Loop(e.cutPath.map((e => i.Plane.XOY().getCurve2d(e))));
        r.isAnticlockwise()  ||  r.reverse(), r.getAllCurves().forEach(((e, i) => {

            n.push({

                curve: e,
                lregion: t,
                id: `${
                    t
                }_${
                i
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

    const t = new Map;
    for (const o of e.openings) t.set(o.id, o);
    for (const o of e.parametricOpenings) t.set(o.id, o);
    for (const o of e.dopenings) t.set(o.id, o);
    return e.forEachContent((e => {

        HSCore.Util.Molding.isAffectBaseboardContent(e)  &&  t.set(e.id, e)
    })),
c.FaceUtil.findCoplanarFaces(e).forEach((e => {

    e  &&  e.forEachContent((e => {

        HSCore.Util.Molding.isAffectCoverFacesContent(e)  &&  t.set(e.id, e)
    }))
})),
t
}
static zlimit(e, t) {

    const o = e.split("_").filter((e => !!e)),
    i = d.extractCuttingCandidates(t),
    n = o.reduce(((e, t) => {

        const o = i.get(t);
        return o  &&  e.push(o), e
    }), []).map((e => {

    let o = e.z;
    if (e instanceof HSCore.Model.Content  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)) {

        const e = t.getMolding(l.MoldingTypeEnum.WallBoardBaseboard);
        e  &&  e.length > 0  &&  (o = 0)
    } else e instanceof HSCore.Model.ParametricOpening  &&  (o = e.getHoleZ());
return o
}));
return Math.min(...n, 10)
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
splitByPoints(e) {

    const t = this.getSweepPathWithoutCutting();
    if (!t) return [];
    const o = [],
    i = this.splitParams(t, e);
    for (let e = 0; e < i.length; e++) {

        const t = new d(this.index, this.isAux, i[e].from, i[e].to, this.curve.clone());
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

    return new d(this.index, this.isAux, this.from, this.to, this.curve.clone())
}
static PolygonTool() {

    return r.ServiceManager.getMiscService().PTInstance()
}
}
t.BaseboardTopoPather = d,
d.facePathCache = new Map
}
