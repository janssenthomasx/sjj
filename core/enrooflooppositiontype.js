/**
 * Module: EnRoofLoopPositionType
 * Original ID: 55483
 * Exports: RoofUtil, EnRoofLoopType, EnRoofLoopPositionType
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoofUtil = t.EnRoofLoopType = t.EnRoofLoopPositionType = void 0;
const i = o(55256),
n = o(28394),
r = o(43297),
a = o(34927),
s = o(96415),
l = o(85492),
c = o(82400),
d = o(1966),
h = o(62266),
u = o(24567),
g = o(93596),
p = 1e3;
var f,
m;
! function (e) {

    e.Valid = "valid",
    e.Hide = "hide",
    e.Intersect = "intersect"
}(f = t.EnRoofLoopPositionType  ||  (t.EnRoofLoopPositionType = {
})),
function (e) {

    e.NORMAL = "normal",
    e.INCLUDE_ARC = "include_arc",
    e.RECT = "rect",
    e.CONVEX_POLY = "convex_poly"
}(m = t.EnRoofLoopType  ||  (t.EnRoofLoopType = {
}));
class y {

    static getAnotherFaceInPair(e, t) {

        if (!t.includes(">")) return;
        if (e.isPyramidRoof()) return y.getPyramidalCorrespondingFaceByFaceTag(e, t);
        const o = t.split(">")[0],
        n = [],
        {

            top: r,
            bottom: a
        } = e.getPartFaces(),
    s = e => e.filter((e => e.tag.split(">")[0]   == =  o));
    n.push(...s(r)),
    n.push(...s(a));
    const l = n.find((e => e.tag   == =  t));
    if (!l) return;
    const c = e.getThickness(t);
    if (!c) return l;
    const d = l.getCenterNorm(),
    h = l.getCentroidPoint();
    return n.find((e => {

        const t = e.getCenterNorm(),
        o = i.MathAlg.CalculateDistance.pointToSurface(h, e.getSurface());
        return (t.isSameDirection(d)  ||  t.isSameDirection(d.reversed()))  &&  i.MathUtil.isNearlyEqual(1e3 * o, c)
    }))
}
static getAllRoofs() {

    const e = [];
    return HSCore.Util.Roof.getOvergroundLayers().forEach((t => {

        Object.values(t.roofs).forEach((t => {

            e.push(t)
        }))
})),
e
}
static getProjectedPtOnRoof(e, t, o, n = .5) {

    const r = t.getSurface(),
    a = (new i.Matrix4).fromArray(e.getLocalToWorldMatrix().toArray()),
    s = r.transformed(a);
    if (s.containsPoint(o)) return o;
    const l = s.getProjectedPtBy(o),
    c = s.getNormAtPoint(l);
    t.getSameDirWithSurface()  ||  c.reverse();
    const d = e.getThickness(t.tag);
    if (void 0  ! ==   d) {

        const e = c.reversed().multiplied(d / 1e3 * n);
        return l.added(e)
    }
return l
}
static getOpeningRotationOnRoofFace(e, t, o = i.Vector3.Y(-1)) {

    const n = t.getSurface(),
    r = (new i.Matrix4).fromArray(e.getLocalToWorldMatrix().toArray()),
    a = n.transformed(r).getNorm();
    t.getSameDirWithSurface()  ||  a.reverse();
    const s = (new THREE.Vector3).fromArray(a.toArray3()),
    l = new THREE.Vector3(0, 0, 1);
    let c = (new THREE.Vector3).crossVectors(l, s).normalize();
    c.length() < 1e-4  &&  (c = new THREE.Vector3(1, 0, 0), s.dot(new THREE.Vector3(0, 0, 1)) < 0  &&  (c = c.negate()));
    let d = (new THREE.Vector3).crossVectors(s, c).normalize();
    d.dot(l) < 0  &&  (c = c.negate(), d = (new THREE.Vector3).crossVectors(s, c).normalize()),
    o.equals(i.Vector3.Y(-1))  &&  s.negate();
    const h = new THREE.Matrix4;
    h.set(c.x, s.x, d.x, 0, c.y, s.y, d.y, 0, c.z, s.z, d.z, 0, 0, 0, 0, 1);
    const u = new THREE.Euler;
    return u.setFromRotationMatrix(h, u.order),
    u
}
static getRoofObstacleInfos(e) {

    const t = e.openings,
    o = e.parametricOpenings,
    i = new Map;
    for (const e of t) {

        if (e.isFlagOn(u.EntityFlagEnum.removed)) continue;
        const t = e.getHostRoofFaceId();
        if (!t) continue;
        const o = i.get(t)  ||  [];
        o.push(e),
        i.set(t, o)
    }
for (const e of o) {

    if (e.isFlagOn(u.EntityFlagEnum.removed)) continue;
    const t = e.getHostRoofFaceId();
    if (!t) continue;
    const o = i.get(t)  ||  [];
    o.push(e),
    i.set(t, o)
}
const n = new Map,
r = HSCore.Util.Layer.getEntityBaseHeight(e),
a = e.getNCPLocalToWorldMatrix();
for (const [t, o] of i) {

    const i = this.getAnotherFaceInPair(e, t);
    if (!i  ||  !i.getSurface().isPlane()) continue;
    const s = [],
    l = i.getSurface().getCoord().clone().reverseZDir(),
    c = l.transformed(a);
    for (const t of o) {

        let o;
        const n = e.getThickness(t.getHostRoofFaceId()),
        a = {

            opening: t,
            brepFace: i,
            coord: c,
            baseHeight: r,
            extruderHeight: null  !=  n ? n : 0
        };
    t instanceof h.Opening ? o = this._getOpeningObstacleInfo(a) : t instanceof h.ParametricOpening  &&  (o = this._getParametricObstacleInfo(a)),
    o  &&  (o.baseCoord = l, s.push(o))
}
s.length > 0  &&  n.set(t, s)
}
return n
}
static _getOpeningObstacleInfo(e) {

    const {

        opening: t,
        coord: o,
        extruderHeight: n
    } = e;
if (t instanceof h.ParametricOpening) return;
const r = HSCore.Doc.getDocManager().geometryManager.getGeometryObject(t.id);
if (!r) return;
let a = r.getModelMatrix().clone();
a = g.TransUtil.revertMatrixUnit(a);
const s = (new i.Matrix4).fromArray(a.toArray()),
l = HSCore.Util.ProfileParser.parseOpeningProfile(t);
if (!l) return;
const c = l.map((e => new i.Vector3(e.x, 0, e.y)));
c.forEach((e => {

    e.transform(s)
}));
const d = c.map((e => o.getLocalPtAt(e))),
u = new i.Loop(d);
return u.isValid() ? {

    coord: o,
    loop: u,
    extruderHeight: n + .001
} : void 0
}
static _getParametricObstacleInfo(e) {

    const {

        opening: t,
        brepFace: o,
        coord: n,
        extruderHeight: r
    } = e;
if (t instanceof h.Opening) return;
const a = HSCore.Doc.getDocManager().geometryManager.getGeometryObject(t.id);
if (!a) return;
const s = a.getOpeningOuterByBrepFace(o, {

    onlySelf: !0
});
if (!s) return;
const {

    points: l
} = s,
c = l.map((e => n.getLocalPtAt(e))),
d = new i.Loop(c);
return d.isValid() ? {

    coord: n,
    loop: d,
    extruderHeight: r + .001
} : void 0
}
static _getLoopsWithPosition(e, t, o, n) {

    const r = [];
    return y._getClipLoops(o, n).forEach((o => {

        if (0   == =  e.length) r.push({

            level: t,
            loop: o,
            roofLoopPostionType: f.Valid
        });
    else {

        const n = e.map((e => ({

            type: i.MathAlg.PositionJudge.loopToLoop(e.loop, o.loop),
            isHide: e.roof.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)
        })));
    n.every((e => e.type   == =  i.MathAlg.LoopLoopPositonType.OUT)) ? r.push({

        level: t,
        loop: o,
        roofLoopPostionType: f.Valid
    }) : n.some((e => e.isHide)) ? r.push({

    level: t,
    loop: o,
    roofLoopPostionType: f.Hide
}) : n.some((e => e.type   == =  i.MathAlg.LoopLoopPositonType.INTERSECT  ||  e.type   == =  i.MathAlg.LoopLoopPositonType.IN))  &&  r.push({

level: t,
loop: o,
roofLoopPostionType: f.Intersect
})
}
})),
r
}
static getRoofGenerativeLoops(e) {

    var t;
    if (e) {

        const t = c.LayerUtil.getLayerIndex(e);
        if (t > 0) {

            const o = y._getGlobalPaths(e),
            i = e.next ? y._getGlobalPaths(e.next) : void 0,
            n = y.getOuterLoopInfos(e);
            return y._getLoopsWithPosition(n, t, o, i)
        }
    return []
}
const o = [],
i = y.getOvergroundLayers().map((e => ({

    info: y._getGlobalPaths(e),
    layer: e
})));
for (let e = 0; e < i.length; e++) {

    const n = i[e].layer,
    r = i[e].info,
    a = null   == =  (t = i[e + 1])  ||  void 0   == =  t ? void 0 : t.info,
    s = y.getOuterLoopInfos(n);
    o.push(...y._getLoopsWithPosition(s, e + 1, r, a))
}
return o
}
static getOvergroundLayers() {

    const e = HSCore.Doc.getDocManager().activeDocument.scene.rootLayer,
    t = [e];
    let o = e;
    for (; o.next;) t.push(o.next),
    o = o.next;
    return t
}
static mergeCurves(e) {

    const t = [];
    for (let o = 0; o < e.length; o++) {

        const n = e[o],
        r = t.length - 1,
        a = t[r];
        if (a  &&  a.isLine2d()  &&  n.isLine2d()  &&  a.getDirection().isSameDirection(n.getDirection()) ? t[r] = new i.Line2d(a.getStartPt(), n.getEndPt()) : t.push(n), o   == =  e.length - 1) {

            const e = t[0],
            o = t[t.length - 1];
            e.isLine2d()  &&  o.isLine2d()  &&  o.getDirection().isSameDirection(e.getDirection())  &&  (t.pop(), t[0] = new i.Line2d(o.getStartPt(), e.getEndPt()))
        }
}
return t
}
static isValidConvexPoly(e) {

    return n.RoofSDK.isValidConvexPoly(e)
}
static getLoopType(e) {

    return 4   == =  e.length  &&  e.every((e => e.isLine2d()))  &&  e.every(((t, o) => i.MathUtil.isNearlyEqual(t.getEndTangent().angleTo(e[(o + 1) % e.length].getStartTangent()), Math.PI / 2))) ? m.RECT : e.some((e => !e.isLine2d())) ? m.INCLUDE_ARC : this.isValidConvexPoly(e) ? m.CONVEX_POLY : m.NORMAL
}
static getOvergroundLayerByIndex(e) {

    return this.getOvergroundLayers()[e - 1]
}
static getOuterLoop(e) {

    if (e.parameters.roomLoop) {

        const t = e.parameters.roomLoop.clone().scale(.001).getAllCurves();
        if (t  &&  t.length > 0) return new i.Loop(t)
    }
}
static getOuterLoops(e) {

    const t = Object.values(e.children).filter((e => "NCustomizedParametricRoof"   == =  e.getClassName())),
    o = [];
    return t.forEach((e => {

        const t = y.getOuterLoop(e);
        t  &&  o.push(t)
    })),
o
}
static getOuterLoopInfos(e, t = !1) {

    const o = [];
    e.forEachRoof((e => {

        (t  ||  e.generatedType   == =  d.ParametricRoofGeneratedTypeEnum.AUTO)  &&  o.push(e)
    }));
const i = [];
return o.forEach((e => {

    const t = y.getOuterLoop(e);
    t  &&  i.push({

        loop: t,
        roof: e
    })
})),
i
}
static getRoofParamNodes(e) {

    const t = e.parameters.propertytree,
    o = [],
    i = e => {

        if (!e) return;
        const t = e;
        t.type  &&  o.push(t),
        e.children  &&  e.children.forEach((e => i(e)))
    };
return i(t),
o
}
static getInitialCurves(e) {

    return n.RoofSDK.getInitialCurves(e)
}
static calcLoop(e) {

    if (e instanceof HSCore.Model.Face2d) {

        const t = e.outerLoop.curves;
        let o = [];
        for (const e of t)
        if (e instanceof r.Line2d) {

            const t = new i.Vector2(e.start),
            n = new i.Vector2(e.end),
            r = new i.Line2d(t, n).clone().scale(p);
            o.push(r)
        } else if (e instanceof a.CircleArc2d) {

        const t = new i.Vector2(e.center),
        n = new i.Vector2(e.start),
        r = new i.Vector2(e.end),
        a = i.Arc2d.makeArcByStartEndPoints(t, n, r, !e.clockwise).clone().scale(p);
        o.push(a)
    } else if (e instanceof s.Circle2d) {

    const t = new i.Vector2(e.center),
    n = e.radius,
    r = i.Arc2d.makeArcByStartEndAngles(t, n, 0, 2 * Math.PI, !0).clone().scale(p);
    o.push(r)
}
o = this._resortCurves(o);
const n = new i.Loop(o);
this._judgeClockWise(o)  &&  n.reverse();
const l = e.parent.parent.getSketchTransformMatrix(),
c = (new i.Matrix4).fromArray(e.parent.parent.getLocalToWorldMatrix().toArray()),
d = new i.Plane(l.getBasicVec(3), l.getBasicVec(0), l.getBasicVec(1)),
h = n.getAllCurves().map((e => d.getCurve3d(e).transform(c))),
u = i.Plane.XOY(),
g = h.map((e => u.getCurve2d(e)));
return new i.Loop(g)
}
if (e instanceof i.Loop) return e.clone().scale(p);
{

    let t;
    if (e[0] instanceof i.Curve2d) t = new i.Loop(e).scale(p);
    else {

        const o = e.map((e => ({

            x: e.x * p,
            y: e.y * p
        })));
    t = new i.Loop(o)
}
return this._judgeClockWise(t.getAllCurves())  &&  t.reverse(),
t
}
}
static _judgeClockWise(e) {

    const t = e.map((e => e.getStartPt().clone())).sort(((e, t) => t.x - e.x));
    let o,
    n;
    for (const i of e) i.getStartPt().equals(t[0])  &&  (n = i.clone()),
    i.getEndPt().equals(t[0])  &&  (o = i.clone());
    const r = new i.Vector2(o.getEndPt().clone().subtract(o.getStartPt().clone())),
    a = new i.Vector2(n.getEndPt().clone().subtract(n.getStartPt().clone()));
    return !(r.cross(a) > 0)
}
static _resortCurves(e) {

    if (e.length < 2) return e;
    const t = [];
    t.push(e[0].clone());
    for (let o = 1; o < e.length; o++) {

        let o;
        const n = t[t.length - 1];
        for (let t = 0; t < e.length; t++)(e[t] instanceof i.Line2d  &&  n.getEndPt().equals(e[t].getStartPt())  &&  !n.getStartPt().equals(e[t].getEndPt())  ||  e[t] instanceof i.Arc2d  &&  n.getEndPt().equals(e[t].getStartPt()))  &&  (o = e[t].clone());
        if (void 0   == =  o)
        for (let t = 0; t < e.length; t++)(e[t] instanceof i.Line2d  &&  n.getEndPt().equals(e[t].getEndPt())  &&  !n.getStartPt().equals(e[t].getStartPt())  ||  e[t] instanceof i.Arc2d  &&  n.getEndPt().equals(e[t].getEndPt()))  &&  (o = e[t].clone().reverse());
        o  &&  t.push(o),
        t.push(o)
    }
return t
}
static _getGlobalPaths(e) {

    return e.slabBuilder.getGlobalPathInfos().map((e => ({

        path: e.path.outer,
        linkWallIds: e.linkWallIds
    })))
}
static _sortLoopByType(e, t) {

    if (t   == =  m.RECT) {

        const t = e.getAllCurves(),
        o = t[0],
        n = t[1];
        return o.getLength() > n.getLength()  &&  t.splice(1, 3).reverse().forEach((e => t.unshift(e))),
        new i.Loop(t)
    }
const o = e.getAllCurves();
let n = o.findIndex((e => e.isLine2d()));
const r = n > -1;
let a = r ? o[n].getLength() : 0;
for (let e = n + 1; e < o.length; e++) {

    const t = o[e];
    if (r  &&  t.isLine2d()  ||  !r) {

        const o = t.getLength();
        o > a  &&  (a = o, n = e)
    }
}
return n > 0 ? (o.splice(n, o.length - n).reverse().forEach((e => o.unshift(e))), new i.Loop(o)) : e
}
static _getClipLoops(e, t) {

    const o = [];
    if (!t) return e.forEach((e => {

        const {

            path: t,
            linkWallIds: n
        } = e, r = this.mergeCurves(t), a = this.getLoopType(r), s = new i.Loop(r);
    s.isValid()  &&  s.calcArea() > .01  &&  o.push({

        loop: s,
        linkWallIds: n,
        type: a
    })
})),
o;
const n = [];
e.forEach(((e, t) => {

    const {

        path: o
    } = e;
o.forEach(((e, o) => {

    n.push({

        curve: e.clone(),
        lregion: `a_${
            t
        }`,
    id: `a_${
        t
    }_${
    o
}`
})
}))
})),
t.forEach(((e, t) => {

    const {

        path: o
    } = e;
o.forEach(((e, o) => {

    n.push({

        curve: e.clone(),
        lregion: `b_${
            t
        }`,
    id: `b_${
        t
    }_${
    o
}`
})
}))
}));
const {

    root: r,
    list: a
} = l.TgWallUtil.PTInstance().exbool(n, 1e-6, {

clean: 1,
scaleFix: 0
});
return a.forEach((t => {

    if (t  ! ==   r  &&  t.oldId  &&  1   == =  t.oldId.length  &&  (t.oldId[0] + "").startsWith("a")) {

        const n = this.mergeCurves(t.outer.map((e => {

            const {

                isRev: t,
                edge: o
            } = e, {

            curve: i
        } = o;
    return t  &&  i.reverse(), i
}))),
r = this.getLoopType(n),
a = new i.Loop(n);
if (a.isValid()  &&  a.calcArea() > .01) {

    const i = parseInt((t.oldId[0] + "").split("_")[1]),
    n = e[i];
    n  &&  o.push({

        loop: this._sortLoopByType(a, r),
        linkWallIds: n.linkWallIds,
        type: r
    })
}
}
})),
o
}
static getPyramidalCorrespondingFaceByFaceTag(e, t) {

    if (!e  ||  !t) return;
    if (!e.getFaceByTag(t)) return;
    const o = e.getPartFaceIds(),
    {

        top: n,
        side: r,
        bottom: a
    } = o,
s = e.getMeshKeyByFaceTag(t);
if (r.includes(s)) return;
const l = (t, o) => {

    const n = e.getFaceByTag(t),
    r = e.getFaceByTag(o);
    if (!n  ||  !r) return;
    const a = n.getVertexes().map((e => e.getPoint())).map((e => new i.Vector2(e.x, e.y))),
    s = r.getVertexes().map((e => e.getPoint())).map((e => new i.Vector2(e.x, e.y)));
    return a.length   == =  s.length  &&  a.every((e => s.some((t => e.equals(t, 1e-4))))) ? r : void 0
},
c = (o, i) => {

    const n = i[o.indexOf(s)],
    r = e.getFaceTagByMeshKey(n);
    if (r) {

        const e = l(t, r);
        if (e) return e
    }
for (let o = 0; o < i.length; o++) {

    const n = i[o];
    if (n  ! ==   r) {

        const o = e.getFaceTagByMeshKey(n);
        if (o) {

            const e = l(t, o);
            if (e) return e
        }
}
}
};
return n.includes(s) ? c(n, a) : a.includes(s) ? c(a, n) : void 0
}
}
t.RoofUtil = y
}
