/**
 * Module: TgUtil
 * Original ID: 93932
 * Exports: TgUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TgUtil = void 0;
const i = o(82625),
n = o(55256),
r = o(20198),
a = o(85492),
s = o(82400),
l = o(94828);
class c {

    static getPrevWallFace(e, t) {

        var o;
        const i = t.structureFaceInfos instanceof Array ? [t.structureFaceInfos] : [t.structureFaceInfos.outer].concat(t.structureFaceInfos.holes);
        for (let t = 0; t < i.length; t++) {

            const n = i[t],
            r = n.findIndex((t => t.face   == =  e));
            if (r  >=  0) return null   == =  (o = n[(r - 1 + n.length) % n.length])  ||  void 0   == =  o ? void 0 : o.face
        }
}
static getNextWallFace(e, t) {

    var o;
    const i = t.structureFaceInfos instanceof Array ? [t.structureFaceInfos] : [t.structureFaceInfos.outer].concat(t.structureFaceInfos.holes);
    for (let t = 0; t < i.length; t++) {

        const n = i[t],
        r = n.findIndex((t => t.face   == =  e));
        if (r  >=  0) return null   == =  (o = n[(r + 1) % n.length])  ||  void 0   == =  o ? void 0 : o.face
    }
}
static getBrepFacePath2d(e) {

    const {

        outerPath: t,
        innerPaths: o,
        sameDirWithSurface: i
    } = c.getFaceBaseInfo(e);
let r = i;
return e.getNormAt(n.Vector2.O()).equals(n.Vector3.Z(-1))  &&  (r = !i),
c.convert3dPolygonTo2dPolygon({

    outer: t,
    holes: o
}, r)
}
static convert3dCurvesTo2dCurves(e) {

    return e.map((e => c.convert3dCurveTo2dCurve(e)))
}
static convert3dCurveTo2dCurve(e) {

    return n.Plane.XOY().getCurve2d(e)
}
static convert2dCurvesTo3dCurves(e, t) {

    return e.map((e => c.convert2dCurveTo3dCurve(e, t)))
}
static convert2dCurveTo3dCurve(e, t) {

    return n.Plane.XOY(t).getCurve3d(e)
}
static convert2dPolygonTo3dPolygon(e, t, o) {

    let i = e;
    return o  ||  (i = c.reversedPath({

        outer: e.outer,
        holes: e.holes
    })),
{

    outer: c.convert2dCurvesTo3dCurves(i.outer, t),
    holes: i.holes.map((e => c.convert2dCurvesTo3dCurves(e, t)))
}
}
static convert3dPolygonTo2dPolygon(e, t) {

    let o = e;
    return t  ||  (o = c.reversedPath({

        outer: e.outer,
        holes: e.holes
    })),
{

    outer: c.convert3dCurvesTo2dCurves(o.outer),
    holes: o.holes.map((e => c.convert3dCurvesTo2dCurves(e)))
}
}
static convertIpathToIPolygon(e) {

    return {

        outer: e.outer,
        holes: e.holes  ||  []
    }
}
static convertIpathsToIPolygons(e) {

    return e.map((e => c.convertIpathToIPolygon(e)))
}
static reversePath(e) {

    return [e.outer].concat(e.holes).forEach((e => {

        e.reverse(), e.forEach((e => e.reverse()))
    })),
e
}
static reversedPath(e) {

    return {

        outer: e.outer.map((e => e.reversed())).reverse(),
        holes: e.holes.map((e => e.map((e => e.reversed())).reverse()))
    }
}
static clip(e, t, o, i) {

    const n = e => {

        var t;
        return {

            outer: a.TgWallUtil.curvesFix(e.outer),
            holes: null   == =  (t = e.holes)  ||  void 0   == =  t ? void 0 : t.map((e => a.TgWallUtil.curvesFix(e)))
        }
},
s = e.map((e => n(e))),
l = t.map((e => n(e)));
return r.ServiceManager.getClipperService().clip(s, l, o, i)
}
static curvePathIntersect(e, t) {

    const o = a.TgWallUtil.curvesFix([e]),
    i = a.TgWallUtil.curvesFix(t),
    r = new n.Loop(i);
    return n.MathAlg.BoolOperate2d.polylineIntersect(new n.PolyCurve(o), [r], !0).length > 0
}
static getBBoxCenter(e) {

    if (!e  ||  !e.length) return n.Vector2.O();
    const t = new n.Box2;
    return e.forEach((e => t.union(e.getBoundingBox()))),
    t.getCenter()
}
static getFaceBaseInfo(e) {

    if (e instanceof i.Face) {

        let t = e.surfaceObj.sameDirWithSurface;
        const o = e.getMaster();
        return o instanceof HSCore.Model.Slab  &&  o.getFaceType(e)   == =  l.SlabFaceType.bottom  &&  (t = !t),
        {

            outerPath: e.wirePath.outer,
            innerPaths: e.wirePath.holes,
            surface: e.surfaceObj.surface,
            sameDirWithSurface: t
        }
}
let t = [];
e.getType()   == =  n.EN_GEO_ELEMENT_TYPE.EN_BREP_FACE ? t = e.getWires().map((e => e.toPath())) : e.getType()   == =  n.EN_GEO_ELEMENT_TYPE.EN_TRIM  &&  (t = e.getLoops());
const o = e.getSurface(),
r = e.getSameDirWithSurface();
return {

    outerPath: t[0],
    innerPaths: t.slice(1),
    surface: o,
    sameDirWithSurface: r
}
}
static getOldFaceInfo(e) {

    var t;
    return {

        outerPath: e.rawPath.outer,
        surfaceObj: e.surfaceObj,
        material: null   == =  (t = e.material)  ||  void 0   == =  t ? void 0 : t.clone()
    }
}
static getBrepFacePath(e, t) {

    const {

        outerPath: o,
        innerPaths: i
    } = e,
n = {

    outer: t.getCurve2ds(o),
    holes: i.map((e => t.getCurve2ds(e))),
    reversed: !1
};
return r.ServiceManager.getMathService().isClockWise(n.outer)  &&  (n.outer.reverse().forEach((e => e.reverse())), n.holes.forEach((e => e.reverse().forEach((e => e.reverse())))), n.reversed = !0),
n
}
static getUnionFacePath(e) {

    if (!e.length) return {

        outer: [],
        holes: []
    };
const t = e[0].surfaceObj,
o = [];
e.map((e => {

    const i = e.rawPath,
    n = c.getBrepFacePath({

        outerPath: i.outer,
        innerPaths: i.holes  ||  []
    }, t);
o.push(n)
}));
const i = c.clip(o, [], r.ClipMode.Union);
if (1   == =  i.length) {

    const o = {

        outer: t.getCurve3ds(i[0].outer),
        holes: (i[0].holes  ||  []).map((e => t.getCurve3ds(e)))
    },
n = !t.sameDirWithSurface;
return n  &&  (o.outer = o.outer.map((e => e.reversed())).reverse(), o.holes = o.holes.map((e => e.map((e => e.reversed())).reverse()))),
e.forEach((e => {

    let i = !n;
    e.surfaceObj.sameDirWithSurface  ! ==   t.sameDirWithSurface  &&  (i = !i), e.holesPath.forEach((e => {

        let t = e.outer;
        i  &&  (t = t.map((e => e.reversed())).reverse()), o.holes.push(t)
    }))
})),
o
}
return {

    outer: [],
    holes: []
}
}
static isCurvesOverLap(e, t) {

    const o = [n.MathAlg.CurveCuvePositonType.OVERLAP,
        n.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP];
    return e.some((e => t.some((t => o.includes(n.MathAlg.PositionJudge.curveCurveOverlap(e, t, 1e-5, 1e-5))))))
}
static isPathPathOverlap(e, t) {

    const o = c.clip([e], [t], r.ClipMode.Inter);
    return 0  ! ==   o.length  &&  o.reduce(((e, t) => e + new n.Loop(t.outer).calcArea()), 0) > 1e-6
}
static simplifyPath(e) {

    return c.clip([e], [], r.ClipMode.Union)
}
static setMap(e, t, o) {

    const i = new Map(e);
    return i.set(t, o),
    i
}
static getFaceHorizonPlaneIntersect(e, t) {

    return e.wirePath.outer.filter((e => n.MathUtil.isNearlyEqual(e.getStartPt().z, t)  &&  n.MathUtil.isNearlyEqual(e.getEndPt().z, t)))
}
static computeSlabFaceLinkedStructFaces(e, t) {

    if (e instanceof HSCore.Model.Floor  ||  e instanceof HSCore.Model.Ceiling) return [];
    const o = e.getUniqueParent();
    if (!o) return [];
    if (!s.LayerUtil.getUnderLayer(o)) return [];
    const i = (e, t) => e.surfaceObj.getNormal(t),
    r = [],
    a = c.getFaceHorizonPlaneIntersect(e, 0)[0];
    if (!a) return [];
    const l = [];
    for (const o of [...t]) {

        if (l.includes(o)) continue;
        const s = c.getFaceHorizonPlaneIntersect(o, 0)[0];
        if (!s) continue;
        const d = .001,
        h = new n.Tolerance(d),
        u = n.MathAlg.CalculateOverlap.curve3ds(a, s, h);
        if (1  ! ==   u.length) continue;
        const g = u[0].range1;
        if (n.MathUtil.isNearlyZero(g.getLength(), d)) continue;
        const p = a.clone().setRange(u[0].range1).getMidPt(),
        f = i(e, p),
        m = i(o, p);
        n.MathUtil.isNearlyBigger(f.dot(m), 0)  &&  (r.push(o), t.xRemove(o), l.push(o))
    }
return r
}
}
t.TgUtil = c
}
