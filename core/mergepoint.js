/**
 * Module: MergePoint
 * Original ID: 85492
 * Exports: MergePoint, Disjoint, TgWallUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MergePoint = t.Disjoint = t.TgWallUtil = t.getRegionPath = void 0;
const i = o(4061),
n = o(55256),
r = o(82625),
a = o(11502),
s = o(20198),
l = o(41464),
c = o(93596),
d = o(81711),
h = o(65581),
u = o(59130),
g = o(32994),
p = o(30817),
f = o(97264),
m = o(93932),
y = o(48217),
C = o(62372),
S = o(41861),
P = o(90687),
E = (e, t) => {

    e.userData  ||  (e.userData = {
    }),
Object.assign(e.userData, t)
};
t.getRegionPath = e => {

    const {

        outer: t,
        holes: o
    } = e;
return {

    outer: t.map((e => e.isRev ? e.edge.curve.reversed() : e.edge.curve.clone())),
    holes: o.map((e => e.map((e => e.isRev ? e.edge.curve.reversed() : e.edge.curve.clone()))))
}
};
let M = 1;

function v(e, t, o = n.Tolerance.LENGTH_EPS) {

    return !!(e.pos.equals(t.pos, o)  &&  Math.abs(e.radius - t.radius) < o)
}
class b {

    static _handleFacesFromBody(e, t) {

        const o = [],
        i = [],
        r = [],
        a = [];
        e.getFaces().forEach((e => {

            if (e.getSurface().isPlane()) {

                const t = e.getCenterNorm(),
                a = n.Vector3.Z();
                t.dot(a) > 1e-6 ? o.push(e) : t.dot(a.reversed()) > 1e-6 ? i.push(e) : r.push(e)
            } else a.push(e)
    })),
r.forEach((e => {

    n.MathUtil.isNearlyEqual(e.getBoundingBox().min.z, 0) ? a.push(e) : o.push(e)
}));
const s = [],
l = a.map((e => {

    const t = [];
    return e.getEdges().map((e => e.getCurve())).filter((e => n.MathUtil.isNearlyEqual(e.getStartPt().z, 0)  &&  n.MathUtil.isNearlyEqual(e.getEndPt().z, 0))).forEach((e => {

        const o = new n.Vector2(e.getStartPt());
        t.find((e => e.equals(o)))  ||  t.push(o);
        const i = new n.Vector2(e.getEndPt());
        t.find((e => e.equals(i)))  ||  t.push(i)
    })), {

    face: e,
    pts: t
}
}));
return t.forEach((e => {

    const t = e.getStartPt(),
    o = e.getEndPt(),
    i = l.findIndex((e => e.pts.find((e => e.equals(t)))  &&  e.pts.find((e => e.equals(o)))));
    if (i > -1) {

        const e = l.splice(i, 1)[0];
        s.push(e.face)
    }
})),
l.length > 0  &&  s.push(...l.map((e => e.face))),
{

    topFaces: o,
    bottomFaces: i,
    sideFaces: s
}
}
static _unionBodys(e, t) {

    try {

        const o = P.Clipper3D.clip2([e], t, i.ClipMode.Union, !0).bodys[0];
        return o  &&  1   == =  o.length  &&  o[0] instanceof d.BrepBody ? o[0] : void 0
    } catch (o) {

    const i = "HSCore.Exbool",
    r = "3d exbool for root: exbool result is wrong",
    a = "屋顶3Dbool union error",
    s = {

        bodys: n.Log.toString([e, ...t])
    };
return void C.BuilderUtil.logError(i, a, a, r, s)
}
}
static _handleShellForRoofUseUnion(e, t, o) {

    if (e.length > 0) {

        const i = [];
        if (e.forEach((e => {

            e.outerLoops.forEach((e => {

                e.faceOuter.length > 0  &&  n.MathAlg.PositionJudge.loopToLoop(new n.Loop(e.faceOuter), new n.Loop(o.outer))  ! ==   n.MathAlg.LoopLoopPositonType.OUT  &&  i.push({

                    face: e.face,
                    roofOuter: e.faceOuter
                })
        }))
})), i.length > 0) {

const e = "wall",
r = "roof",
a = [];
o.outer.forEach(((t, o) => {

    a.push({

        curve: t.clone(),
        lregion: e,
        id: `${
            e
        }_${
        o
    }`
})
})),
i.forEach(((e, t) => {

    const o = e.face.getSameDirWithSurface();
    e.roofOuter.forEach(((e, i) => {

        a.push({

            curve: o ? e.clone().reverse() : e.clone(),
            lregion: `${
                r
            }_${
            t
        }`,
    id: `${
        r
    }_${
    t
}_${
i
}`
})
}))
}));
const {

    root: s,
    list: l
} = b.PTInstance().exbool(a, 1e-6, {

clean: 1,
scaleFix: 0
}),
c = [];
return l.forEach((a => {

    var l;
    a  ! ==   s  &&  (null   == =  (l = a.oldId)  ||  void 0   == =  l ? void 0 : l.length)  &&  2   == =  a.oldId.length  &&  a.oldId.some((t => t   == =  e))  &&  a.oldId.forEach((e => {

        var s;
        const l = e.split("_");
        if (l[0]   == =  r) {

            const e = [],
            r = null   == =  (s = i[parseInt(l[1])])  ||  void 0   == =  s ? void 0 : s.face;
            if (r) {

                const i = a.outer.map((e => e.isRev ? e.edge.curve.reversed() : e.edge.curve.clone())),
                s = new n.Loop(i),
                l = new n.Polygon(s);
                if (s.isClosed()  &&  !n.MathUtil.isNearlyBigger(s.calcArea(), new n.Loop(o.outer).calcArea(), .1)) {

                    const o = t.getCoord().getDz(),
                    i = r.getSameDirWithSurface() ? r.getSurface().clone().reverse() : r.getSurface().clone(),
                    n = this._extrudeByPlaneEx(t.getCoord(), l, o, t, i, e);
                    n  &&  c.push(n)
                }
        }
}
}))
})),
c
}
}
}
static _extrudeByPlaneEx(e, t, o, i, r, a) {

    try {

        const s = d.alg.BodyBuilder.extrudeByPlane(e, t, o, i, r, !1, a);
        if (s) {

            if (n.MathUtil.isNearlySmaller(s.getBoundingBox().min.z, 0)) return;
            return s
        }
} catch (e) {

const o = "HSCore.RoofCutByPlane",
i = "region extrude fail",
n = "extrude by plane",
r = {

    poly: t.dump()
};
return void C.BuilderUtil.logError(o, n, n, i, r)
}
}
static _handleShellForRoof(e, t, o) {

    const {

        roofs: i,
        region: r,
        fp: a,
        height: s
    } = o;
if (!r) return;
const l = i.filter((e => {

    var o;
    let i = r.targetWall.height3d;
    null   == =  (o = r.linkWallIds)  ||  void 0   == =  o  ||  o.forEach((e => {

        const t = a.getEntityById(e);
        t  &&  _.isNumber(t.height3d)  &&  n.MathUtil.isNearlyBigger(t.height3d, i)  &&  (i = t.height3d)
    }));
const l = _.isNumber(e.roof.parameters.roomHeight) ? .001 * e.roof.parameters.roomHeight : s;
return n.MathUtil.isNearlyEqual(i, l)  &&  e.outerLoops.some((e => n.MathAlg.PositionJudge.loopToLoop(new n.Loop(e.faceOuter), new n.Loop(t.outer))  ! ==   n.MathAlg.LoopLoopPositonType.OUT))
}));
return 0  ! ==   l.length ? {

    bodys: this._handleShellForRoofUseUnion(l, e, t)
} : void 0
}
static _getPoly(e, t = !1) {

    var o;
    const i = new n.Polygon(new n.Loop(e.outer));
    return t  ||  null   == =  (o = e.holes)  ||  void 0   == =  o  ||  o.map((e => new n.Loop(e))).forEach((e => {

        i.addLoop(e, !1)
    })),
i
}
static getShellWrapper(e, t, o, i, r) {

    if (!(e instanceof n.Plane  ||  e instanceof n.Cylinder)) throw Error("不支持的surface类型");
    let a,
    s,
    l;
    if (r  &&  e instanceof n.Plane) {

        const n = this._handleShellForRoof(e, t, r);
        if (n) {

            if (n.bodys  &&  n.bodys.length > 0) {

                a = [];
                const r = this._getPoly(t, !0),
                c = d.alg.BodyBuilder.extrude(e.getCoord(), r, e.getCoord().getDz(), o, i, !1, a),
                h = this._unionBodys(c, n.bodys);
                h  &&  (l = h, s = this._handleFacesFromBody(h, t.outer))
            }
    } else {

    a = [];
    const n = this._getPoly(t);
    l = d.alg.BodyBuilder.extrude(e.getCoord(), n, e.getCoord().getDz(), o, i, !1, a)
}
}
if (!l) {

    a = [];
    const n = this._getPoly(t);
    l = d.alg.BodyBuilder.extrude(e.getCoord(), n, e.getCoord().getDz(), o, i, !1, a)
}
const c = l,
h = this._getPoly(t),
u = h.getAllCurves().some((e => n.MathUtil.isNearlySmallerOrEqual(e.getLength(), 1e-6)))  ||  n.MathUtil.isNearlySmallerOrEqual(h.calcArea(), 1e-6);
if (s) return {

    shell: c,
    faces: c.getFaces(),
    sideFaces: [s.sideFaces],
    topFace: s.topFaces[0],
    extraTopFaces: s.topFaces,
    bottomFace: s.bottomFaces[0],
    inValid: u
};
{

    const e = a[0];
    return {

        shell: c,
        faces: c.getFaces(),
        sideFaces: e.sideFaces,
        topFace: e.topFace,
        extraTopFaces: void 0,
        bottomFace: e.bottomFace,
        inValid: u
    }
}
}
static curveOnSurface(e, t, o = 1e-4) {

    return t.containsCurve(e, o)
}
static getMergeCurveByGroupCoEdges(e) {

    if (1   == =  e.length) return e[0].clone();
    const t = e[0];
    if (t) {

        if (t instanceof n.Arc2d) return n.Arc2d.makeArcByStartEndPoints(t.getCenter(), t.getStartPt(), e[e.length - 1].getEndPt(), t.isCCW());
        if (t instanceof n.Line2d) return new n.Line2d(t.getStartPt(), e[e.length - 1].getEndPt())
    }
}
static getVerticalFaceCurve(e, t, o) {

    const i = n.Plane.XOY(),
    r = e.map((e => i.getCurve2d(e))).filter((e => n.MathUtil.isNearlyBigger(e.getLength(), 0))),
    a = b.mergeCurve(r);
    if (1   == =  a.length) return b._isSame(a[0], t, o) ? a[0] : a[0].reversed()
}
static getInsideCurves(e, t) {

    const o = t.map((e => ({

        curve: e,
        id: "split"
    })));
[e.outer].concat(e.holes).forEach((e => e.forEach((e => {

    o.push({

        curve: e,
        lregion: "bg",
        id: "bg_curve"
    })
}))));
const {

    list: i
} = b.PTInstance().exbool(o, 1e-6, {

clean: 0,
scaleFix: 0
}),
n = new Set;
return i.forEach((e => {

    var t;
    1   == =  (null   == =  (t = e.oldId)  ||  void 0   == =  t ? void 0 : t.length)  &&  "bg"  ==  `${
        e.oldId[0]
    }`  &&  [e.outer].concat(e.holes).forEach((e => e.forEach((e => {

    var t;
    1   == =  (null   == =  (t = e.oldId)  ||  void 0   == =  t ? void 0 : t.length)  &&  "split"  ==  `${
        e.oldId[0]
    }`  &&  n.add(e.edge)
}))))
})),
Array.from(n).map((e => e.curve))
}
static _isSame(e, t, o) {

    if (e instanceof n.Line2d  &&  t instanceof n.Plane) {

        const i = e.getDirection().vecRotated(-n.CONST.PI_2),
        r = o ? t.getNorm() : t.getNorm().reversed();
        return i.equals(r)
    }
if (e instanceof n.Arc2d  &&  t instanceof n.Cylinder) {

    const i = e.isCCW(),
    r = t.getNormAtPoint(new n.Vector3(e.getMidPt().x, e.getMidPt().y, 0)),
    a = o ? r : r.reversed();
    return e.getCenter().subtracted(e.getMidPt()).normalized().equals(a) ? !i : i
}
return !0
}
static cloneMaterial(e, t) {

    e.material = t.clone(),
    e.material.mixpaint  &&  (e.material.mixpaint.faceEntity = e)
}
static splitBrepFace(e, t) {

    if (!t.length) return [e];
    const o = e.getSurface(),
    i = e.getLoops(),
    r = [];
    for (let e = 0; e < i.length; ++e) o.wireToUV(i[e]).loop.forEach((e => r.push({

        curve: e,
        lregion: 1
    })));
for (let e = 0; e < t.length; ++e) b.curveOnSurface(t[e], o)  &&  r.push({

    curve: o.getCurve2d(t[e])
});
const a = b.PTInstance().exbool(r, 1e-6, {

    clean: 1,
    scaleFix: 0
});
let s = -1,
l = 1 / 0;
for (let e = 0; e < a.list.length; ++e) {

    if (a.list[e]   == =  a.root) continue;
    if (!a.list[e].oldId  ||  1  ! ==   a.list[e].oldId[0]) continue;
    const t = a.list[e];
    for (let o = 0; o < t.outer.length; ++o) {

        const i = t.outer[o].edge.curve.getMidPt().getLength();
        i > l  ||  (s = e, l = i)
    }
}
const c = [],
d = new Set,
h = t => {

    if (t   == =  a.root) return;
    if (!t.oldId  ||  1  ! ==   t.oldId[0]) return;
    if (d.has(t)) return;
    if (Math.abs(new n.Loop(t.outer.map((e => e.isRev ? e.edge.curve.reversed() : e.edge.curve))).calcArea()) < 1e-10) return;
    d.add(t);
    const i = [],
    r = [];
    for (let e = 0; e < t.outer.length; ++e) r.push(t.outer[e].isRev ? t.outer[e].edge.curve.reversed() : t.outer[e].edge.curve);
    i.push(r);
    for (let e = 0; e < t.holes.length; ++e) {

        const o = t.holes[e],
        n = [];
        for (let e = 0; e < o.length; ++e) n.push(o[e].isRev ? o[e].edge.curve.reversed() : o[e].edge.curve);
        i.push(n)
    }
c.push(n.TrimmedSurface.createByBoundary2d(o.clone(), i, e.getSameDirWithSurface())),
t.link.forEach((e => h(e)))
};
return s < 0 ? [] : (h(a.list[s]), c)
}
static getCurveId() {

    return "" + M++
}
static PTInstance() {

    return s.ServiceManager.getMiscService().PTInstance()
}
static curvesFix(e) {

    const t = [];
    for (let o = 0; o < e.length; ++o) {

        const i = e[o];
        if (i.isLine2d()  ||  i.isArc2d()  &&  i.isEqualAB()) t.push(i);
        else {

            const i = e[o].discrete();
            for (let e = 1; e < i.length; ++e) t.push(new n.Line2d(i[e - 1], i[e]))
        }
}
return t
}
static isSameDirection(e, t, o, i) {

    if (e.isCoplanar(o, n.Tolerance.DEFAULT)) {

        if (e instanceof n.Plane  &&  o instanceof n.Plane) return e.getNorm().equals(o.getNorm())   == =  (t   == =  i);
        if (e instanceof n.Cylinder  &&  o instanceof n.Cylinder) return t   == =  i
    }
return !1
}
static getCurves2d(e, t, o = []) {

    const i = [t];
    if (o)
    for (let e = 0; e < o.length; ++e) i.push(o[e]);
    if (e instanceof n.Cylinder) {

        let t;
        const o = [];
        i.forEach((i => {

            const n = [];
            for (let o = 0; o < i.length; ++o) {

                const r = e.getCurve2d(i[o]);
                t  &&  r.translate(t.subtract(r.getStartPt())), t = r.getEndPt(), n.push(r)
            }
        o.push(n)
    }));
const r = [];
for (let e = -1; e < 2; ++e) o.forEach((t => r.push(t.map((t => t.clone().translate({

    x: 2 * Math.PI * e,
    y: 0
}))))));
const a = [
    [new n.Line2d({

            x: 0,
            y: -1e10
        }, {

        x: 2 * Math.PI,
        y: -1e10
    }),
new n.Line2d({

    x: 2 * Math.PI,
    y: -1e10
}, {

x: 2 * Math.PI,
y: 1e10
}),
new n.Line2d({

    x: 2 * Math.PI,
    y: 1e10
}, {

x: 0,
y: 1e10
}),
new n.Line2d({

    x: 0,
    y: 1e10
}, {

x: 0,
y: -1e10
})]
],
s = r.map((e => b.curvesFix(e)));
return b.PTInstance().intersect(s, a).map((e => ({

    outer: e[0],
    holes: e.slice(1)
})))
}
if (e instanceof n.Plane) return [i.map((t => t.map((t => e.getCurve2d(t)))))].map((e => ({

    outer: e[0],
    holes: e.slice(1)
})));
throw new Error("")
}
static isSameBrepFace(e, t) {

    function o(e, t) {

        if (e.length  ! ==   t.length) return !1;
        for (let o = 0; o < e.length; o++)
        if (!e[o].equals(t[o])) return !1;
        return !0
    }
const {

    s: i,
    o: n,
    i: r,
    d: a
} = e,
{

    s,
    o: l,
    i: c,
    d
} = t;
if (!b.isSameDirection(i, a, s, d)) return !1;
if (r.length  ! ==   c.length) return !1;
let h = l,
u = c;
if (a  ! ==   d  &&  (h = l.map((e => e.reversed())).reverse(), u = c.map((e => e.map((e => e.reversed().reverse()))))), o(n, h)  &&  r.every(((e, t) => o(e, u[t])))) return !0;
const g = b.getCurves2d(i, n, r),
p = b.getCurves2d(i, h, u);
return b.isSame2D(g, p)
}
static brepFaceBrepFace(e, t) {

    const {

        surface: o,
        outerPath: i,
        innerPaths: n,
        sameDirWithSurface: r
    } = e,
{

    surface: a,
    outerPath: l,
    innerPaths: c,
    sameDirWithSurface: d
} = t;
if (!b.isSameDirection(o, r, a, d)) return [];
let h = l,
u = c;
r  ! ==   d  &&  (h = l.map((e => e.reversed())).reverse(), u = c.map((e => e.map((e => e.reversed().reverse())))));
const g = b.getCurves2d(o, i, n),
p = b.getCurves2d(o, h, u);
return m.TgUtil.clip(g, p, s.ClipMode.Inter)
}
static isSame2D(e, t, o = .001) {

    const i = m.TgUtil.clip(e, t, s.ClipMode.Xor);
    return b.getArea(i) < o
}
static getArea(e) {

    const t = [];
    return e.forEach((e => {

        var o;
        t.push(new n.Loop(e.outer)), null   == =  (o = e.holes)  ||  void 0   == =  o  ||  o.forEach((e => t.push(new n.Loop(e))))
    })),
new n.Polygon(t).calcArea()
}
static doClip(e) {

    const t = b.PTInstance(),
    o = [];
    for (const t of e) {

        const e = t.id,
        i = t.path.map((t => {

            const o = t.userData.tag;
            return {

                curve: t,
                lregion: e,
                id: [e, o].join("_")
            }
    }));
o.push(...i),
b.wall2PTInEdges.set(e, i)
}
return t.exbool(o, 1e-4)
}
static getWall2DOutputUniqueRegions(e) {

    return e.filter((e => e.oldId  &&  1   == =  e.oldId.length  &&  0  ! ==   e.outer.length))
}
static getWall2DOutputSharedRegions(e) {

    return e.filter((e => e.oldId  &&  e.oldId.length > 1  &&  0  ! ==   e.outer.length))
}
static getWall2DOutputRegions(e) {

    return e.filter((e => e.oldId  &&  e.oldId.length > 0  &&  e.outer.length > 0))
}
static getRoom2DOutputRegions(e) {

    return e.filter((e => e.oldId  &&  0   == =  e.oldId.length  &&  0  ! ==   e.outer.length))
}
static getGlobal2DOutputRegion(e) {

    return e.filter((e => e.oldId  &&  0   == =  e.oldId.length  &&  0   == =  e.outer.length  &&  -1   == =  e.id))[0]
}
static isInValidRegion(e) {

    const t = e.outer.map((e => e.isRev ? e.edge.curve.reversed() : e.edge.curve.clone())),
    o = "HSCore.Exbool";
    if (!new n.Loop(t).isClosed()) {

        const i = "exbool: exbool result is wrong",
        r = `区域不闭合, 关联的墙体id: ${
            e.oldId
        }`,
    a = {

        curves: n.Log.toString(t)
    };
return C.BuilderUtil.logError(o, r, r, i, a),
!1
}
if (1   == =  t.length) return !0;
for (let i = 1; i < t.length; i++) {

    const r = t[i - 1],
    a = t[i];
    if (a.getLength()  <=  1e-6) {

        const i = "exbool: exbool result is wrong",
        r = `区域中存在超短边, 关联的墙体id: ${
            e.oldId
        }`,
    a = {

        curves: n.Log.toString(t)
    };
return C.BuilderUtil.logError(o, r, r, i, a),
!1
}
if (r.equals(a.reversed(), 1e-8)) {

    const i = "exbool: exbool result is wrong",
    r = `区域中存在curve来回走的情况, 关联的墙体id: ${
        e.oldId
    }`,
a = {

    curves: n.Log.toString(t)
};
return C.BuilderUtil.logError(o, r, r, i, a),
!1
}
}
return !0
}
static isValidRegions(e) {

    const t = b.getWall2DOutputRegions(e);
    return !b.getRoom2DOutputRegions(e).concat(t).find((e => !b.isInValidRegion(e)))
}
static createModelFaceFromBrepFace(e, t, o, i) {

    const {

        outerPath: n,
        innerPaths: r,
        surface: a,
        sameDirWithSurface: s
    } = m.TgUtil.getFaceBaseInfo(e);
return b.createModelFaceFromPolygon({

    outer: n,
    holes: r
}, a, s, t, o, i)
}
static createModelFaceFromPolygon(e, t, o, i, n, s) {

    const l = a.Loop.createFromCurves(e.outer),
    c = e.holes.map((e => a.Loop.createFromCurves(e)));
    let d = r.Face;
    return "floor"   == =  s ? d = HSCore.Model.Floor : "ceiling"   == =  s  &&  (d = HSCore.Model.Ceiling),
    d.create(c, l, i  ||  HSConstants.Constants.DEFAULT_WALL_INNER_MATERIAL, p.SurfaceObj.create(e.outer, t, o, n))
}
static isLoopOverlapped(e, t) {

    const o = b.PTInstance().offset([e], 1e-4, i.JointType.jtMiter, void 0, void 0),
    n = b.PTInstance().offset([t], 1e-4, i.JointType.jtMiter, void 0, void 0);
    return !(!o[0]  ||  !n[0])  &&  b.PTInstance().intersect(o[0], n[0]).length > 0
}
static isLoopInLoop(e, t) {

    let o = new n.Loop(e),
    i = new n.Loop(t);
    const {

        offsetPolygon: r
    } = n.MathAlg.PolygonOffset.execute(new n.Polygon(o), 1e-4),
{

    offsetPolygon: a
} = n.MathAlg.PolygonOffset.execute(new n.Polygon(i), 1e-4);
return o = r.getLoops()[0],
i = a.getLoops()[0],
!(!o  ||  !i)  &&  n.MathAlg.PositionJudge.loopToLoop(o, i)   == =  n.MathAlg.LoopLoopPositonType.IN
}
static getTargetWallId(e, t) {

    return `${
        e.map((e => t.getEntityById(`${
            e
        }`))).sort(((e, t) => e.height3d  ! ==   t.height3d ? t.height3d - e.height3d : Number(e.id) - Number(t.id)))[0].id
}`
}
static updateLayerByWalls(e, t, o) {

    t.roomBuilder.build(o)
}
static updateLayer(e, t) {

    e.roomBuilder.build(t)
}
static mapWall2Faces(e, t) {

    t.forEach((t => e.addChild(t))),
    e.roomBuilder.build({

        skipMatchOldSlab: !0,
        skipUpdateHole: !0
    });
const o = new Map;
for (const e of t) o.set(e.id, e.faceList);
return o
}
static getWorldToLocal(e) {

    const t = c.TransUtil.toXYPlanMatrixUp(e),
    o = e.map((e => new THREE.Vector3(e.x, e.y, e.z).applyMatrix4(t))),
    i = new n.Box2(o);
    return t.premultiply((new THREE.Matrix4).makeTranslation(-i.min.x, -i.min.y, 0)),
    t
}
static _mergeFace1(e, t, o) {

    const i = o  ||  e[0].getSurface(),
    r = void 0  ! ==   t ? t : e[0].getSameDirWithSurface(),
    a = new Set;
    let s = [];
    const l = [];
    for (let t = 0; t < e.length; ++t) {

        a.add(e[t]);
        const o = [],
        r = [],
        c = e[t].getLoops();
        b.getCurves2d(i, c[0], c.slice(1)).forEach((e => {

            r.push(e.outer), e.holes.forEach((e => r.push(e)))
        }));
    for (let e = 0; e < c.length; ++e) {

        const t = c[e],
        i = [];
        for (let e = 0; e < t.length; ++e) i.push(t[e]);
        o.push(i)
    }
if (i instanceof n.Plane) {

    let e = 0;
    for (let t = 0; t < o.length; ++t) e  +=  f.Util.getArea(i, o[t]);
    if (e < 0)
    for (let e = 0; e < r.length; ++e) {

        for (let t = 0; t < r[e].length; ++t) r[e][t].reverse();
        r[e].reverse()
    }
}
l.push(r),
s = s.concat(r)
}
return s = s.map((e => b.curvesFix(e))),
b.PTInstance().union(s, void 0, {

    lengthEps: 1e-5,
    angleEps: 1e-4
}).map((e => new n.TrimmedSurface(i, new n.Polygon(e.map((e => new n.Loop(e)))), r)))
}
static mergeFace1(e, t) {

    if (1   == =  e.length) return e;
    const o = [];
    for (let i = 0; i < e.length; i++) {

        const n = b._mergeFace1(e, t, e[i].getSurface());
        if (1   == =  n.length) return n;
        o.push(n)
    }
const i = Math.min(...o.map((e => e.length)));
return o.find((e => e.length   == =  i))
}
static getMergeBrepFace(e) {

    const t = e.map((e => n.TrimmedSurface.createByBoundary3d(e.getSurface(), e.getWires().map((e => e.toPath())), e.getSameDirWithSurface())));
    return b.mergeFace1(t)
}
static getWallPath(e, t) {

    let o = [];
    const i = t / 2;
    if (e.isLine2d()) {

        const t = e.getDirection().normalized().vecRotate(n.CONST.PI_2).multiplied(i),
        r = e.getStartPt(),
        a = e.getEndPt(),
        l = [r.subtracted(t),
            a.subtracted(t),
            a.added(t),
            r.added(t)];
        o = s.ServiceManager.getMathService().getLinesFromVectors(l)
    } else if (e.isArc2d()) {

    const t = e.getRadius(),
    r = e.clone();
    r.setA(t - i),
    r.setB(t - i);
    const a = e.clone();
    let s,
    l;
    a.setA(t + i),
    a.setB(t + i),
    e.isCCW() ? (s = a, l = r.reverse()) : (s = r, l = a.reverse()),
    o = [s,
        new n.Line2d(s.getEndPt(), l.getStartPt()),
        l,
        new n.Line2d(l.getEndPt(), s.getStartPt())]
}
return [l.WallFaceType.right,
    l.WallFaceType.back,
    l.WallFaceType.left,
    l.WallFaceType.front].forEach(((e, t) => E(o[t], {

    tag: e,
    index: 0
}))),
o
}
static getWallCurve(e, t, o) {

    const i = new n.Vector2(e, t).getLength();
    if (i  <=  .001) return;
    if (!o) return new n.Line2d(e, t);
    const r = new THREE.Vector3(e.x, e.y, 0),
    a = new THREE.Vector3(t.x, t.y, 0),
    s = GeLib.ArcUtils.getCenterRadiusBySagitta(a, r, i / 3);
    return n.Arc2d.makeArcByStartEndPoints(s.center, e, t, !1)
}
static createRectWallsJoints(e) {

    const t = e.length,
    o = [];
    for (let i = 0; i < t; i++) {

        const n = (i - 1 + t) % t,
        r = e[i],
        a = e[n],
        s = y.JointUtil.getDefaultLType(),
        l = u.WallJoint.create(s);
        l.wallInfos = [{

                wall: a,
                type: u.JointPointType.to
            },
        {

            wall: r,
            type: u.JointPointType.from
        }].sort(((e, t) => parseInt(e.wall.id) - parseInt(t.wall.id))),
o.push(l)
}
return o
}
static processWallsJoints(e, t = []) {

    const o = HSCore.Doc.getDocManager().activeDocument.wallJointManager;
    for (const i of e) {

        const e = o.getWallJoints(i);
        t.push(...e)
    }
const i = e.map((e => o.getWallLink(e))),
{

    joints: n,
    links: r
} = b.getAffectedJointsLinks([...new Set(t)]);
b.buildJoint(n, [...new Set([...i, ...r])])
}
static updateLinkWalls(e, t, o) {

    const i = e.doc.wallJointManager.getWallJoints(e);
    for (const r of i) {

        if (r.type & h.JointType.Tangent) continue;
        if (r.type & h.AllTJoint  &&  e   == =  r.walls[1]) continue;
        const i = r.getWallPointType(e);
        if (!i) continue;
        const a = r.getLinkWallInfo(e);
        if (!a) continue;
        const s = a.wall,
        l = a.type,
        c = y.JointUtil.isFromPointType(l),
        {

            curve: d,
            jointCurve: g
        } = o.get(s.id),
    p = b.getPositionCurveByCurve(s, d);
    if (i   == =  u.JointPointType.between) {

        const t = h.DDBuilder.curveInter(d, e.curve),
        o = y.JointUtil.isFromPointType(l) ? s.curve.getStartPt() : s.curve.getEndPt();
        t.sort(((e, t) => e.distanceTo(o) - t.distanceTo(o)));
        const i = t[0];
        if (i) {

            const e = c ? i.subtracted(g.getStartPt()) : i.subtracted(g.getEndPt());
            c ? s.updateFromPoint(p.getStartPt().add(e)) : s.updateToPoint(p.getEndPt().add(e))
        }
    continue
}
const f = y.JointUtil.isFromPointType(i) ? t.from : t.to,
m = n.Vector3.XY(f);
c ? s.isArcWall() ? s.updateFromPoint(p.getStartPt().add(m)) : s.from = n.Vector3.XY(d.getStartPt().add(f)) : s.isArcWall() ? s.updateToPoint(p.getEndPt().add(m)) : s.to = n.Vector3.XY(d.getEndPt().add(f))
}
}
static updateTangentWalls(e, t, o) {

    const i = h.DDBuilder.curveInter(e.curve, o)[0];
    if (!i) return;
    const r = n.Vector3.XY(i);
    t   == =  u.JointPointType.from ? e.from = r : e.to = r
}
static getAffectedJointsLinks(e) {

    const t = HSCore.Doc.getDocManager().activeDocument.wallJointManager;
    let o = e.map((e => e.links)).flat();
    o = [...new Set(o)];
    let i = o.map((e => t.getWallJoints(e.wall))).flat();
    return i.push(...e),
    i = [...new Set(i)],
    o = i.map((e => e.links)).flat(),
    o = [...new Set(o)],
    i = o.map((e => t.getWallJoints(e.wall))).flat(),
    i = [...new Set(i)],
    i = i.filter((e => !(e.walls.length < 2))),
    {

        joints: i,
        links: o
    }
}
static buildJoint(e, t) {

    S.Logger.console.time("buildJoint");
    const o = t.map((e => e.wall)),
    i = e => {

        const t = new Map;
        for (let i = 0; i < e.length; i++) {

            const n = e[i],
            r = o[i],
            a = n.loop,
            s = a.length,
            c = n.lcurve,
            d = n.rcurve,
            h = [a.slice(d, d + 1),
                a.slice(d + 1, c % s  ||  s),
                a.slice(c, c + 1),
                a.slice(c + 1, d % s  ||  s)],
            u = [];
            [l.WallFaceType.right,
                l.WallFaceType.back,
                l.WallFaceType.left,
                l.WallFaceType.front].forEach(((e, t) => {

                const o = h[t];
                o.forEach((t => {

                    E(t, {

                        tag: e,
                        index: 0
                    })
            })), u.push(...o)
    })),
t.set(r, u)
}
return t
},
n = new h.DDBuilder,
r = [];
e = e.filter((e => y.JointUtil.isValidProcessJoint(e)));
const a = i(n.build(e, t, r));
for (const [e, t] of a) e.crossPath = t;
y.JointUtil.convertCrossToUncross(e);
const s = i(n.build(e, t, r));
for (const [e, t] of s) e.path = t;
y.JointUtil.convertUnCrossToCross(e),
S.Logger.console.timeEnd("buildJoint")
}
static getPointConnectedWalls(e, t, o) {

    return e.doc.wallJointManager.getWallEndJoints(e, t, o).map((e => e.walls)).flat().filter((t => t  ! ==   e))
}
static getWallConnectedWalls(e) {

    return e.doc.wallJointManager.getWallJoints(e).map((e => e.walls)).flat().filter((t => t  ! ==   e))
}
static isWallsConnected(e, t) {

    return !!e.doc.wallJointManager.getWallJoints(e).find((e => e.walls.includes(t)))
}
static _canCreateWallJoint(e, t) {

    return !(!e.isArcWall()  &&  !t.isArcWall()  &&  b.isWallsConnected(e, t))
}
static isTangentWalls(e, t) {

    if (!b.isLoopOverlapped(e.crossPath, t.crossPath)  ||  !b.isParallelWalls(e, t)) return !1;
    const o = e.curve,
    i = t.curve;
    if (!o.isLine2d()  ||  !i.isLine2d()) return !1;
    const r = n.MathAlg.CalculateProject.line1ToLine2(o, i),
    a = i.getRange(),
    s = r.intersected(a);
    return !(s  &&  s[0]  &&  n.MathUtil.isNearlyBigger(s[0].getLength(), 0))
}
static getTangentJoint(e, t) {

    return HSCore.Doc.getDocManager().activeDocument.wallJointManager.wallJointList.find((o => o.type & h.JointType.Tangent  &&  o.walls.includes(e)  &&  o.walls.includes(t)))
}
static getTangentWall(e, t) {

    var o;
    const i = HSCore.Doc.getDocManager().activeDocument.wallJointManager.getWallEndJoint(e, t, {

        include: h.JointType.Tangent
    });
if (i) return null   == =  (o = i.getLinkWallInfo(e))  ||  void 0   == =  o ? void 0 : o.wall
}
static linkTangentWalls(e, t, o) {

    const i = HSCore.Doc.getDocManager().activeDocument.wallJointManager,
    n = i.getWallEndJoint(e, t);
    if (n  &&  n.walls[1]   == =  e) {

        const t = n.getLinkWallInfo(e);
        if (!t  ||  t.type   == =  u.JointPointType.between) return !1;
        if (i.getWallEndJoints(t.wall, t.type).some((e => e.type & h.JointType.Tangent  &&  e.walls.includes(o)))) return !0
    }
return !1
}
static _createWallJointT(e, t) {

    if (e.walls.length < 2) throw new Error("info.walls.length < 2");
    const o = e.walls[0],
    i = e.walls[1],
    n = e.pointType[1];
    if (n   == =  u.JointPointType.between) return;
    const r = t.getWallEndJoint(i, n);
    if (r  &&  r.type  &&  !b.linkTangentWalls(i, n, o)) return;
    const a = u.WallJoint.create(e.jointType),
    s = [];
    for (let t = 0; t < e.walls.length; ++t) s.push({

        wall: e.walls[t],
        type: e.pointType[t]
    });
return a.wallInfos = s,
a.type  ! ==   e.jointType  &&  (a.type = e.jointType),
a
}
static _createWallJointL(e, t) {

    if (e.walls.length < 2) throw new Error("info.walls.length < 2");
    const o = e.walls[0],
    i = e.walls[1],
    n = e.pointType[0],
    r = e.pointType[1];
    if (n   == =  u.JointPointType.between  ||  r   == =  u.JointPointType.between) return;
    const a = () => (e.jointType = y.JointUtil.getDefaultTType(), b._createWallJointT(e, t)),
    s = () => {

        const a = {

            walls: [i,
                o],
            pointType: [r,
                n],
            jointPoint: e.jointPoint,
            jointType: y.JointUtil.getDefaultTType(),
            subjectWall: i
        };
    return b._createWallJointT(a, t)
},
l = {

    include: h.JointType.Tangent
},
c = t.getWallEndJoint(o, n, l),
d = t.getWallEndJoint(i, r, l);
if (c  &&  d) return;
if (c) return a();
if (d) return s();
const g = t.getWallEndJoint(o, n),
p = t.getWallEndJoint(i, r);
if (g  &&  g.type) {

    const e = g.walls.find((e => e  ! ==   o));
    return e  &&  b.isTangentWalls(i, e) ? a() : void 0
}
if (p  &&  p.type) {

    const e = p.walls.find((e => e  ! ==   o));
    return e  &&  b.isTangentWalls(o, e) ? s() : void 0
}
const f = u.WallJoint.create(e.jointType),
m = [];
for (let t = 0; t < e.walls.length; ++t) m.push({

    wall: e.walls[t],
    type: e.pointType[t]
});
return f.wallInfos = m,
f.type  ! ==   e.jointType  &&  (f.type = e.jointType),
f
}
static _createWallJointTangent(e) {

    if (!(e.jointType & h.JointType.Tangent)) return;
    if (e.walls.length < 2) throw new Error("info.walls.length < 2");
    const t = e.pointType[0],
    o = e.pointType[1];
    if (t   == =  u.JointPointType.between  ||  o   == =  u.JointPointType.between) return;
    const i = u.WallJoint.create(e.jointType),
    n = [];
    for (let t = 0; t < e.walls.length; ++t) n.push({

        wall: e.walls[t],
        type: e.pointType[t]
    });
return i.wallInfos = n,
i.type  ! ==   e.jointType  &&  (i.type = e.jointType),
i
}
static _createWallJoint(e) {

    if (e.jointType & h.JointType.DIYJoint) throw new Error("info.jointType & JointType.DIYJoint");
    const t = e.walls[0],
    o = e.walls[1];
    if (!b._canCreateWallJoint(t, o)) return;
    const i = HSCore.Doc.getDocManager().activeDocument.wallJointManager;
    return y.JointUtil.isTType(e.jointType) ? b._createWallJointT(e, i) : y.JointUtil.isLType(e.jointType) ? b._createWallJointL(e, i) : e.jointType & h.JointType.Tangent ? b._createWallJointTangent(e) : void 0
}
static _createWallJoints(e) {

    const t = [];
    for (const o of e) {

        const e = b._createWallJoint(o);
        e  &&  t.push(e)
    }
return t
}
static extendCurve(e) {

    if (e.isLine2d()) return e.clone().extendDouble(1e6);
    {

        const t = e.getRange().getLength();
        return e.clone().extendDouble((n.CONST.PI2 - t) / 2)
    }
}
static unlinkWallJoints(e) {

    const t = HSCore.Doc.getDocManager().activeDocument,
    o = new Set;
    for (const i of e) t.wallJointManager.getWallJoints(i).forEach((e => o.add(e)));
    const i = [];
    for (const e of o) e.walls.length < 2  ||  b.isLoopOverlapped(e.walls[0].crossPath, e.walls[1].crossPath)  ||  (i.push(...e.walls), e.destroy());
    return [...new Set(i)]
}
static createWallJoints(e, t = void 0) {

    if (e.isFlagOn(l.WallFlagEnum.disableAutoConnect)) return;
    S.Logger.console.time("createWallJoints");
    const o = HSCore.Doc.getDocManager().activeDocument;
    let i = t  ||  Object.values(o.scene.activeLayer.walls);
    i = i.filter((t => t.isFlagOff(l.WallFlagEnum.disableAutoConnect)  &&  e  ! ==   t));
    const n = [
        [!0,
            !0],
        [!0,
            !1],
        [!1,
            !0],
        [!1,
            !1]
    ],
r = [],
a = [];
for (const t of i) b.isTangentWalls(e, t) ? a.push(t) : b.isLoopOverlapped(e.crossPath, t.crossPath)  &&  r.push(t);
const s = [],
c = new Set;
for (let t = 0; t < a.length; ++t) {

    const o = a[t];
    if (c.has(o)) continue;
    const [i,
        n] = b._getTangentPointInfo(o, e),
    r = b._createWallJointInfos(o, e, i, n, !0);
    s.push(...r.jointinfos),
    r.handledWalls.forEach((e => c.add(e)))
}
for (let t = 0; t < r.length; ++t) {

    const o = r[t];
    if (c.has(o)) continue;
    const i = [{

            subjectWall: o,
            subtopicWall: e
        },
    {

        subjectWall: e,
        subtopicWall: o
    }];
for (const {

    subjectWall: e,
    subtopicWall: t
} of i)
for (const o of n) {

    const i = b._createWallJointInfos(e, t, o[0], o[1]);
    s.push(...i.jointinfos),
    i.handledWalls.forEach((e => c.add(e)))
}
}
const d = b._updateWallJointInfos(e, s);
b._createWallJoints(d),
S.Logger.console.timeEnd("createWallJoints")
}
static createWallJoint(e, t) {

    const o = e.wall,
    i = t.wall,
    n = y.JointUtil.isFromPointType(e.pointType),
    r = y.JointUtil.isFromPointType(t.pointType),
    a = b._createWallJointInfos(o, i, n, r);
    return b._createWallJoints(a.jointinfos)[0]
}
static _createWallJointInfos(e, t, o, i, n = !1) {

    const r = (e, t, o, i, n) => {

        l.push({

            walls: e,
            pointType: t,
            jointPoint: i,
            jointType: o,
            subjectWall: n
        }),
    e.forEach((e => c.add(e)))
},
a = y.JointUtil.getWallInfo(e),
s = y.JointUtil.getWallInfo(t),
l = [],
c = new Set,
d = {

    jointinfos: l,
    handledWalls: c
},
g = [e,
    t],
p = [y.JointUtil.getEndPointType(o),
    y.JointUtil.getEndPointType(i)];
if (n) return r(g, p, h.JointType.Tangent, void 0, e),
d;
const f = h.DDBuilder.genJointInfo(a, s, o, i);
if (f.type   == =  h.JointType.Null) return d;
f.type & h.AllTJoint  &&  !(f.type & h.AllLJoint)  &&  (p[0] = u.JointPointType.between);
const m = y.JointUtil.getLType(f.type);
m & h.AllLJoint  &&  r(g, p, m & h.AllLJoint, f.joint, e);
const _ = y.JointUtil.getTType(f.type);
return _ & h.AllTJoint  &&  r(g, p, _ & h.AllTJoint, f.joint, e),
d
}
static isParallelWalls(e, t, o = .001) {

    const i = e.curve,
    n = t.curve;
    return i.isLine2d()  &&  n.isLine2d()  &&  i.isParallelTo(n, o)
}
static _updateWallJointInfos(e, t) {

    const o = b._getWallsPointInfoMap(t),
    i = [],
    n = b._getWallJointInfos(e, u.JointPointType.from, o),
    r = b._getWallJointInfos(e, u.JointPointType.to, o),
    a = b._getWallJointInfos(e, u.JointPointType.between, o);
    return i.push(...n),
    i.push(...r),
    i.push(...a),
    i
}
static _getWallJointInfos(e, t, o) {

    const i = o.get(e);
    if (!i) return [];
    const n = i.get(t);
    return n ? (b.sortLinkWallPointInfos({

        wall: e,
        pointType: t
    }, n), n.map((o => b._getProcessedWallJointInfo([e, o.wall], [t, o.pointType], o.jointType, o.jointPoint, o.subjectWall)))) : []
}
static _getProcessedWallJointInfo(e, t, o, i, n) {

    let r = e,
    a = t;
    return (y.JointUtil.isLType(o)  &&  parseInt(r[0].id) > parseInt(r[1].id)  ||  o & h.AllTJoint  &&  r[0]  ! ==   n)  &&  (r = [r[1], r[0]], a = [a[1], a[0]]),
    {

        walls: r,
        pointType: a,
        jointPoint: i,
        jointType: o,
        subjectWall: n
    }
}
static _getWallsPointInfoMap(e) {

    const t = new Map,
    o = (e, o) => {

        const {

            wall: i,
            pointType: n
        } = e;
    let r = t.get(i);
    r  ||  (r = new Map, t.set(i, r));
    const a = r.get(n);
    a ? a.some((e => b._wallPointInfoEqual(e, o)))  ||  a.push(o) : r.set(n, [o])
};
for (const t of e) o(i = {

    wall: t.walls[0],
    pointType: t.pointType[0],
    jointPoint: t.jointPoint,
    jointType: t.jointType,
    subjectWall: t.subjectWall
}, n = {

wall: t.walls[1],
pointType: t.pointType[1],
jointPoint: t.jointPoint,
jointType: t.jointType,
subjectWall: t.subjectWall
}),
o(n, i);
var i,
n;
return t
}
static _wallPointInfoEqual(e, t) {

    return e.wall   == =  t.wall  &&  e.pointType   == =  t.pointType  &&  e.jointType   == =  t.jointType
}
static getWallBeforeData(e) {

    const t = new Map;
    return (Array.isArray(e) ? e : [e]).forEach((e => {

        t.set(e.id, {

            width: e.width,
            curve: e.curve.clone()
        })
})),
t
}
static getJointLinkWalls(e) {

    const t = Array.isArray(e) ? e : [e],
    o = new Set(t),
    i = HSCore.Doc.getDocManager().activeDocument.wallJointManager;
    return t.forEach((e => {

        i.getWallJoints(e).forEach((e => e.walls.forEach((e => o.add(e)))))
    })),
Array.from(o)
}
static sortLinkWallPointInfos(e, t) {

    const o = e => {

        const {

            wall: t,
            pointType: o
        } = e,
    i = new n.Vector2(t.direction);
    return y.JointUtil.isToPointType(o) ? i.reverse() : i
},
i = (e, t) => {

    const i = o(e),
    n = o(t);
    return Math.atan2(i.cross(n), i.dot(n))
};
return t.sort(((t, o) => {

    const r = i(e, t),
    a = i(e, o),
    s = Math.abs(Math.abs(r) - .5 * Math.PI),
    l = Math.abs(Math.abs(a) - .5 * Math.PI);
    return n.MathUtil.isNearlyEqual(s, l) ? t.jointType  ! ==   o.jointType ? t.jointType - o.jointType : t.pointType.length - o.pointType.length : s - l
})),
t
}
static makeArcCurveByWallSagitta(e, t) {

    const o = GeLib.VectorUtils.toTHREEVector3(e.from),
    i = GeLib.VectorUtils.toTHREEVector3(e.to),
    r = e.clockwise ? i : o,
    a = e.clockwise ? o : i,
    s = GeLib.ArcUtils.getCenterRadiusBySagitta(r, a, t);
    return n.Arc2d.makeArcByStartEndPoints(s.center, e.from, e.to, !e.clockwise)
}
static makeArcCurveByWallEndPoints(e, t, o) {

    const i = GeLib.VectorUtils.toTHREEVector3(t),
    r = GeLib.VectorUtils.toTHREEVector3(o),
    a = e.clockwise ? r : i,
    s = e.clockwise ? i : r,
    l = GeLib.ArcUtils.getCenterRadiusBySagitta(a, s, e.sagitta);
    return n.Arc2d.makeArcByStartEndPoints(l.center, t, o, !e.clockwise)
}
static makeArcCurveByCDwh(e, t, o, i, r, a = 1e-6, s) {

    const l = s  ||  n.Vector2.O(),
    c = e.distanceTo(t),
    d = e.distanceTo(t);
    if (Math.abs(i) < a  ||  0  ! ==   d  &&  e.distanceTo(t) < Math.abs(o)) return (() => {

        const i = Math.sqrt(c * c - o * o),
        r = c * o / i,
        a = e.subtracted(t);
        a.equals(n.Vector2.O())  ||  a.normalize();
        const s = new n.Vector2(-a.y, a.x).multiply(r).add(t).subtract(e).normalize();
        return new n.Line2d(e, e.added(s.multiply(i)))
    })();
const h = 8 * o * i - 4 * i * i,
u = h + o * o - c * c,
g = 8 * i,
p = u,
f = o * (u - h),
m = p * p - 4 * g * f,
y = () => {

    const a = .5 * (i - o),
    s = e.subtracted(t).normalized();
    o < 0  &&  s.reverse();
    const l = e.added(s.multiplied(a)),
    c = Math.atan2(-s.y, -s.x);
    return n.Arc2d.makeArcByStartEndAngles(l, a, c, c + 2 * Math.PI, r)
};
if (m < 0) return y();
const _ = Math.sqrt(m);
let C,
S;
p > 0 ? (C = -(p + _) / (2 * g), S = -2 * f / (p + _)) : (C = (-p + _) / (2 * g), S = 2 * f / (-p + _));
const P = i => {

    if (i  <=  0  ||  Number.isNaN(i)  ||  !Number.isFinite(i)) return [];
    const r = (c * c - 2 * i * o - o * o) / (2 * c);
    if (i * i - r * r < 0) return [];
    const a = Math.sqrt(i * i - r * r),
    s = t.subtracted(e).normalize(),
    l = new n.Vector2(-s.y, s.x);
    return [e.added(s.multiplied(r)).add(l.multiplied(a)),
        e.added(s.multiplied(r)).add(l.multiplied(-a))]
},
E = a => {

    const s = a.distanceTo(e),
    l = t.subtracted(a).multiplied(s / (s + o)).add(a),
    c = b.makeByOffset(n.Arc2d.makeArcByStartEndPoints(a, e, l, r), r ? o : -o),
    d = c.getEndPt().subtracted(c.getStartPt()).normalize(),
    h = new n.Vector2(-d.y, d.x),
    u = Math.abs(c.getMidPt().subtracted(c.getStartPt()).dot(h));
    return !(Math.abs(u - i) > 1e-4)
},
M = [];
let v;
P(C).forEach((e => M.push(e))),
P(S).forEach((e => M.push(e)));
for (let e = 0, t = 1 / 0; e < M.length; ++e) {

    const o = M[e].distanceTo(l);
    t < o  ||  !E(M[e])  ||  (v = M[e], t = o)
}
if (!v) return y();
const T = v.distanceTo(e),
x = t.subtracted(v).multiplied(T / (T + o)).add(v);
return n.Arc2d.makeArcByStartEndPoints(v, e, x, r)
}
static getVectorsFromCurves(e, t) {

    const o = e.reduce(((e, o) => {

        const i = o.discrete(t);
        return i.length ? (e.length  &&  i[0].equals(e[e.length - 1])  ||  e.push(i[0]), i.slice(1).forEach((t => e.push(t))), e) : e
    }), []);
return o.length  &&  o[0].equals(o[o.length - 1])  &&  o.splice(o.length - 1, 1),
o
}
static getPathGeometry(e) {

    return {

        outer: b.getVectorsFromCurves(e.outer),
        holes: e.holes.map((e => b.getVectorsFromCurves(e)))
    }
}
static makeByOffset(e, t) {

    return e.offset(t),
    e
}
static makeByOffseted(e, t) {

    return b.makeByOffset(e.clone(), t)
}
static mergeCurveLine2d(e, t) {

    const o = [],
    i = [];
    for (let t = 0; t < e.length; ++t) e[t].getType()   == =  n.EN_GEO_ELEMENT_TYPE.EN_LINE_2D  &&  i.push(e[t]);
    const r = [];
    for (let e = 0; e < i.length; ++e) {

        const o = i[e].getDirection(),
        n = new g.HalfPlane(i[e].getStartPt(), i[e].getEndPt());
        Math.abs(o.x) > t ? o.x > 0 ? r.push([n.w.x, n.w.y, n.b]) : r.push([-n.w.x, -n.w.y, -n.b]) : o.y > 0 ? r.push([n.w.x, n.w.y, n.b]) : r.push([-n.w.x, -n.w.y, -n.b])
    }
const a = new x(50 * t).merge(r),
s = [];
for (let e = 0; e < a.points.length; ++e) s.push(new g.HalfPlane({

    x: a.points[e][0],
    y: a.points[e][1]
}, a.points[e][2]));
const l = 30 * t;
for (let e = 0; e < s.length; ++e) {

    let r = !0;
    const a = s[e],
    c = a.toLine2d(),
    d = [];
    for (let e = 0; e < i.length; ++e) Math.abs(a.distance(i[e].getStartPt())) > l  ||  Math.abs(a.distance(i[e].getEndPt())) > l  ||  (c.getDirection().dot(i[e].getDirection()) > 0 ? (d.push({

        t: c.getParamAt(i[e].getStartPt()),
        wind: 1
    }), d.push({

    t: c.getParamAt(i[e].getEndPt()),
    wind: -1
}), r = !0) : (d.push({

t: c.getParamAt(i[e].getStartPt()),
wind: -1
}), d.push({

t: c.getParamAt(i[e].getEndPt()),
wind: 1
}), r = !1));
d.sort(((e, t) => e.t - t.t));
let h = !1,
u = !1,
g = 0,
p = 1 / 0;
for (let e = 0; e < d.length;) {

    const i = d[e].t;
    for (; e < d.length  &&  Math.abs(d[e].t - i) < t;) g  +=  d[e++].wind;
    if (h = g > 0, u  ! ==   h) {

        const e = new n.Line2d(c.getPtAt(p), c.getPtAt(i));
        h  ||  o.push(r ? e : e.reverse()),
        p = i
    }
u = h
}
}
return o
}
static mergeCurveArc2d(e, t = n.Tolerance.LENGTH_EPS) {

    const o = [],
    i = [];
    for (let t = 0; t < e.length; ++t) e[t].getType()   == =  n.EN_GEO_ELEMENT_TYPE.EN_ARC_2D  &&  i.push(e[t]);
    const r = [];
    for (const e of i) {

        const t = e.getCenter();
        r.push({

            pos: t,
            radius: e.getRadius()
        })
}
const a = [];
for (let e = 0; e < r.length; e++) {

    const o = a.find((o => v(o.arcInfo, r[e], t)));
    o ? o.indexs.push(e) : a.push({

        arcInfo: r[e],
        indexs: [e]
    })
}
for (const e of a) {

    const t = e.arcInfo,
    r = [],
    a = e.indexs;
    for (const e of a) {

        const o = i[e].getStartPt(),
        a = i[e].getEndPt(),
        s = i[e].getRange().getLength(),
        l = i[e].isCCW() ? n.Vector2.X().angleTo(o.subtracted(t.pos)) : n.Vector2.X().angleTo(a.subtracted(t.pos)),
        c = new n.PeriodInterval(l, l + s, n.CONST.PI2);
        r.push(c)
    }
const s = n.Interval.merge(r);
for (const e of s) {

    const i = new n.Coordinate2(t.pos, n.Vector2.X()),
    r = new n.Arc2d(i, t.radius, t.radius, !0, e.toArray());
    o.push(r)
}
}
return o
}
static getBool3d(e, t, o, i, n) {

    if (!t.length) return e;
    const r = e.map((e => m.TgUtil.getBrepFacePath({

        outerPath: e.outer,
        innerPaths: e.holes
    }, o))),
a = t.map((e => m.TgUtil.getBrepFacePath({

    outerPath: e.outer,
    innerPaths: e.holes
}, o))),
s = (1   == =  n ? r : a)[0].reversed;
return m.TgUtil.clip(r, a, i).map((e => {

    const t = {

        outer: o.getCurve3ds(e.outer),
        holes: (e.holes  ||  []).map((e => o.getCurve3ds(e)))
    };
return s ? b.reversePolygon(t) : t
}))
}
static reversePolygon(e) {

    return {

        outer: e.outer.map((e => e.reversed())).reverse(),
        holes: e.holes.map((e => e.map((e => e.reversed())).reverse()))
    }
}
static mergeCurve(e, t = 1e-5) {

    const o = [],
    i = b.mergeCurveArc2d(e, t),
    n = b.mergeCurveLine2d(e, t);
    for (let e = 0; e < i.length; ++e) o.push(i[e]);
    for (let e = 0; e < n.length; ++e) o.push(n[e]);
    return o
}
static getPositionCurveByCurve(e, t) {

    const o = t.clone(),
    i = e.width / 2;
    switch (e.mode) {

        case l.WallMode.Inner:
        o.offset(i);
        break;
        case l.WallMode.Outer:
        o.offset(-i)
    }
return o
}
static getCurveByPositionCurve(e, t) {

    const o = t.clone(),
    i = e.width / 2;
    switch (e.mode) {

        case l.WallMode.Inner:
        o.offset(-i);
        break;
        case l.WallMode.Outer:
        o.offset(i)
    }
return o
}
static _getTangentPointInfo(e, t) {

    const o = (e, t) => t ? e.curve.getStartPt() : e.curve.getEndPt();
    let i = !0,
    r = !0,
    a = 1 / 0;
    const s = [
        [!0,
            !0],
        [!0,
            !1],
        [!1,
            !0],
        [!1,
            !1]
    ];
for (const l of s) {

    const s = o(e, l[0]),
    c = o(t, l[1]),
    d = s.distanceTo(c);
    n.MathUtil.isNearlySmaller(d, a)  &&  (a = d, i = l[0], r = l[1])
}
return [i,
    r]
}
static cloneWallPath(e) {

    return e.map((e => {

        const t = e.clone();
        return t.userData = Object.assign({
        }, e.userData), t
}))
}
static updateWallsFaceState(e, t = []) {

    const o = Object.values(e.walls).filter((e => e.isFlagOn(HSCore.Model.EntityFlagEnum.hidden))),
    i = new Set;
    for (const e of o) i.add(e),
    b.getWallConnectedWalls(e).forEach((e => i.add(e)));
    t.forEach((e => i.add(e)));
    const n = Array.from(i),
    r = o.map((e => e.id)),
    a = Array.from(new Set(o.map((t => e.roomBuilder.getWallInfo(t.id).regions)).flat())).filter((e => e.linkWallIds.every((e => r.includes(e))))),
    s = [];
    for (const e of a) {

        const t = e.topoFaces;
        s.push(...t)
    }
const c = b.getFaceObj(e, s);
for (const [t, o] of c) {

    const i = e.roomBuilder.getFaceInfo(t.id);
    if (!i) continue;
    const n = i.topoFaces.length  ! ==   o.length,
    r = t.holes.filter((e => e.type  ! ==   HSCore.Model.FaceHoleType.ClipHole));
    if (n) {

        t.setFlagOff(HSCore.Model.EntityFlagEnum.hidden);
        for (const e of b.getTopoFacesPaths(o)) {

            const t = [],
            o = HSCore.Model.FaceHoleType.ClipHole;
            r.push({

                outer: e,
                holes: t,
                type: o
            })
    }
t.holes = r
} else t.setFlagOn(HSCore.Model.EntityFlagEnum.hidden),
t.holes = r
}
const d = Array.from(new Set(n.map((e => e.faceList.concat(e.auxFaceList).filter((t => t.getMaster()   == =  e)))).flat())).filter((e => !c.has(e)));
for (const e of d) {

    e.setFlagOff(HSCore.Model.EntityFlagEnum.hidden);
    const t = e.holes.filter((e => e.type  ! ==   HSCore.Model.FaceHoleType.ClipHole));
    e.holes = t
}
Object.values(e.openings).forEach((e => {

    e.host instanceof l.Wall  &&  e.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  &&  e.faceList.forEach((e => e.setFlagOn(HSCore.Model.EntityFlagEnum.hidden)))
})),
Object.values(e.parametricOpenings).forEach((e => {

    e.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  &&  e.faceList.forEach((e => e.setFlagOn(HSCore.Model.EntityFlagEnum.hidden)))
}))
}
static getFaceObj(e, t) {

    const o = new Map;
    for (const i of t) {

        const t = e.roomBuilder.getFaceByTopoKey(i.topoKey);
        t.length  &&  t.forEach((e => {

            const t = o.get(e);
            t ? t.push(i) : o.set(e, [i])
        }))
}
return o
}
static getTopoFacesPaths(e) {

    const t = [];
    for (const o of e) {

        const e = o.brepFace.getWires()[0].toPath();
        t.push(e)
    }
return t
}
}
t.TgWallUtil = b,
b.wall2PTInEdges = new Map,
b.dumpPtEges = e => {

    const t = [];
    for (const o of e) {

        const e = {
        };
    e.rregion = o.rregion,
    e.curve = o.curve.dump(),
    t.push(e)
}
S.Logger.console.log(`ptedges is: ${
    JSON.stringify(t)
}`)
};
class T {

    constructor() {

        this.set = []
    }
clear() {

    this.set.length = 0
}
find(e) {

    for (; this.set.length  <=  e;) this.set.push(this.set.length);
    return e   == =  this.set[e] ? e : this.set[e] = this.find(this.set[e])
}
merge(e, t) {

    if (e < 0  ||  t < 0) return;
    const o = this.find(e),
    i = this.find(t);
    o < i ? this.set[i] = o : this.set[o] = i
}
}
t.Disjoint = T;
class x {

    constructor(e = 1e-6) {

        this.tol = e,
        this._tmp = [
            [],
            [],
            []
        ],
    this._disjoint = new T
}
clear() {

    this._disjoint.clear()
}
merge(e) {

    if (0   == =  e.length) return {

        index: [],
        points: []
    };
const t = e[0].length - 1,
o = [];
for (let t = 0; t < e.length; ++t) o.push(t);
this.clear(),
o.sort(((o, i) => e[o][t] - e[i][t])),
this._mergeex(e, o, 0, o.length, t);
const i = [];
for (let t = 0; t < e.length; ++t) this._disjoint.find(t)  ! ==   t ? o[t] = o[this._disjoint.find(t)] : (o[t] = i.length, i.push(e[t]));
return {

    index: o,
    points: i
}
}
_mergeex(e, t, o, i, n) {

    if (!(i - o < 2))
    if (n) {

        const r = i + o >> 1,
        a = e[t[r]][n];
        this._mergeex(e, t, o, r, n),
        this._mergeex(e, t, r, i, n);
        const s = this._tmp[n];
        s.length = 0;
        for (let r = o; r < i; ++r) Math.abs(e[t[r]][n] - a) > this.tol  ||  s.push(t[r]);
        const l = n - 1;
        s.sort(((t, o) => e[t][l] - e[o][l])),
        this._mergeex(e, s, 0, s.length, l)
    } else
for (let o = 1; o < t.length; ++o) Math.abs(e[this._disjoint.find(t[o])][0] - e[this._disjoint.find(t[o - 1])][0]) > this.tol  ||  this._disjoint.merge(t[o], t[o - 1])
}
}
t.MergePoint = x
}
