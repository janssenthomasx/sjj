/**
 * Module: MigrateFacegroup
 * Original ID: 12039
 * Exports: MigrateFacegroup
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MigrateFacegroup = void 0;
const i = o(55256),
n = o(20198),
r = o(29461),
a = o(7513),
s = 1e-6;
t.MigrateFacegroup = class {

    static getBackgroundData(e, t) {

        let o = e.rawPath2d;
        return e instanceof HSCore.Model.Floor ? o = HSCore.Util.FloorMixpaint.getFloorBackgroundWithOpening(e) : e instanceof HSCore.Model.Ceiling  &&  t  &&  (o = HSCore.Util.Face.getFaceRcpBackground(e)),
        o
    }
static _getArcPlanePath(e) {

    const t = e.rawPath.outer;
    if (!t.length) return;
    const o = t[0].getStartPt(),
    n = e.surfaceObj.getNormal(o);
    return new i.Plane(o, n)
}
static _getFaceLocalToWorld(e, t = !1) {

    const o = t ? HSCore.Util.Face.getFaceRcpSurfaceObj(e) : e.surfaceObj;
    if (o.surface instanceof i.Plane) return o.localToWorld;
    if (o.surface instanceof i.Cylinder) {

        const t = this._getArcPlanePath(e);
        if (t) return t.getCoord().getLocalToWorldMatrix()
    }
return new i.Matrix4
}
static _calculateIntersectEdge(e, t) {

    if (!e  ||  !t) return;
    const o = e.path.find((e => t.path.find((t => {

        const o = i.MathAlg.PositionJudge.curveToCurve(e, t, s, s);
        return o   == =  i.MathAlg.CurveCuvePositonType.OVERLAP  ||  o   == =  i.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP
    })))),
n = (e, t) => {

    const o = e,
    n = [];
    if (t.path.forEach((e => {

        const t = i.MathAlg.Intersect.curve3ds(o, e);
        t.length > 0  &&  !t[0].isOverlap  &&  n.push(t[0].param1)
    })), !(n.length < 2)) return n.sort(((e, t) => e - t)),
o.clone().setRange(n[0], n[n.length - 1])
};
if (!o) {

    const o = e.path.map((e => e.getStartPt())),
    r = i.Plane.makePlaneByPoints(o),
    a = t.path.map((e => e.getStartPt())),
    l = i.Plane.makePlaneByPoints(a);
    if (!r  ||  !l) return;
    const c = i.MathAlg.CalculateIntersect.surfaces(r, l);
    if (!c.length  ||  !c[0].curve) return;
    const d = c[0].curve,
    h = n(d, e),
    u = n(d, t);
    if (!h  ||  !u) return;
    const g = i.MathAlg.PositionJudge.curveToCurve(h, u, s, s);
    if (g   == =  i.MathAlg.CurveCuvePositonType.OVERLAP  ||  g   == =  i.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP) return h
}
return o
}
static _getGroupFaceGeomInfo(e, t = !1) {

    const o = HSCore.Util.Layer.getEntityBaseHeight(e),
    n = e instanceof HSCore.Model.Floor;
    let r = this._getFaceLocalToWorld(e);
    const a = i.Matrix4.makeTranslate(i.Vector3.Z(o));
    let s,
    l;
    if (r.preMultiply(a), n) {

        const t = HSCore.Util.FloorMixpaint.getFloorBackgroundWithOpening(e, !1),
        n = i.Plane.XOY(o);
        s = t.outer.map((e => n.getCurve3d(e)))
    } else {

    const t = i.Vector3.Z(o);
    s = e.rawPath.outer.map((e => e.translate(t)))
}
if (e.surfaceObj.surface instanceof i.Cylinder) {

    const t = i.Plane.XOY();
    l = e.rawPath2d.outer.map((e => t.getCurve3d(e).transform(r))),
    e.surfaceObj.sameDirWithSurface  ||  (l = l.map((e => e.reverse())).reverse())
}
let c = e.surfaceObj.sameDirWithSurface;
return HSCore.Paint.MaterialUtil.isRCP(e)  &&  t  &&  (c = !c, r = this._getFaceLocalToWorld(e, !0), r.preMultiply(a)),
{

    path: s,
    planePath: l,
    surface: e.surfaceObj.surface,
    sameDirWithSurface: c,
    localToWorld: r
}
}
static isNeedCustomRCP(e) {

    let t = !1;
    if (e.length > 0) {

        const o = HSCore.Paint.MaterialUtil.isRCP(e[0]);
        t = e.some((e => HSCore.Paint.MaterialUtil.isRCP(e)  ! ==   o))
    }
return t
}
static _canCurveBeConnected(e, t, o) {

    return !(null  ==  e ? void 0 : e.isArc3d())  &&  !!e
}
static getConnectFacesInfo(e) {

    const t = [],
    o = new Map,
    i = this.isNeedCustomRCP(e);
    e.forEach((e => {

        const t = this._getGroupFaceGeomInfo(e, i);
        o.set(e.id, t)
    }));
const n = (e, t) => {

    const i = o.get(e.id),
    n = o.get(t.id);
    if (!i  ||  !n) return !1;
    const r = this._calculateIntersectEdge(i, n);
    return this._canCurveBeConnected(r, e, t)
};
e.forEach(((o, i) => {

    t[i] = [];
    const r = i,
    a = t.findIndex((e => e.some((e => e.pre   == =  i  ||  e.next   == =  i))));
    let s;
    const l = i => (-1   == =  a  ||  t.findIndex((e => e.some((e => e.pre   == =  i  ||  e.next   == =  i))))  ! ==   a)  &&  n(o, e[i]);
    for (let e = i - 1; e  >=  0; e--)
    if (l(e)) {

        s = e;
        break
    }
if (void 0   == =  s)
for (let t = i + 1; t < e.length; t++)
if (l(t)) {

    s = t;
    break
}
if (void 0  ! ==   s) {

    const e = t.findIndex((e => e.some((e => e.pre   == =  s  ||  e.next   == =  s))));
    if (-1  ! ==   a) {

        if (e   == =  a) return; - 1  ! ==   e  &&  (t[a].push(...t[e]), t[e] = []), t[a].push({

            pre: r,
            next: s
        })
} else -1  ! ==   e ? t[e].push({

pre: r,
next: s
}) : t[r].push({

pre: r,
next: s
})
}
}));
const r = t.find((e => e.length > 0));
if (r) return {

    connectedInfo: e.map((e => ({

        entity: e
    }))),
links: r,
geometryMap: o,
needClearRCP: i
}
}
static getNormal(e, t, o = !0) {

    let n = new i.Vector3(0, 0, 1);
    return e instanceof i.Plane ? n = e.getNorm() : e instanceof i.Cylinder  &&  t  &&  (n = e.getNormAtPoint(t)),
    o  ||  n.reverse(),
    n
}
static _getTransformInfo(e, t) {

    const o = e.path,
    n = t.path,
    r = e => i.MathAlg.LoopArea.areaVectorOfCurve3ds(e).normalized(),
    a = this._getOverlapIndex(e, t);
    let s,
    l,
    c = new i.Matrix4;
    const d = null  ==  a ? void 0 : a.baseAxisIdx,
    h = null  ==  a ? void 0 : a.otherAxisIdx;
    if (void 0  ! ==   d  &&  void 0  ! ==   h  &&  (c = ((r, a) => {

        const s = e.planePath  ||  e.path,
        l = o[r].getMidPt(),
        c = s[r].getMidPt(),
        d = t.planePath  ||  t.path,
        h = n[a],
        u = h.getStartParam(),
        g = h.getParamAt(l),
        p = d[a].getStartParam() + (g - u) * (t.surface instanceof i.Cylinder  &&  h instanceof i.Arc3d ? h.getRadius() : 1),
        f = d[a].getPtAt(p),
        m = c.subtracted(f);
        return i.Matrix4.makeTranslate(m)
    })(d, h), s = (e.planePath  ||  e.path)[d], l = e.path[d].getMidPt()), !s  &&  (s = this._calculateIntersectEdge(e, t), !s)) return;
const u = r(e.planePath  ||  e.path);
!e.sameDirWithSurface  &&  u.multiply(-1);
let g = r(t.planePath  ||  t.path);
!t.sameDirWithSurface  &&  g.multiply(-1);
const p = s.getMidPt(),
f = s.getMidTangent();
l = l  ||  p;
let m = c;
if (void 0  ! ==   h  &&  t.planePath) {

    const e = t.path[h],
    o = t.planePath[h];
    if (e.isArc3d()  &&  o.isLine3d()) {

        const e = this.getNormal(t.surface, l, t.sameDirWithSurface),
        o = e.cross(g);
        if (!o.isZero()) {

            const t = g.angleTo(e, o);
            m = i.Matrix4.makeRotate(p, o, t).multiplied(m),
            g = e
        }
}
}
if (void 0  ! ==   d  &&  e.planePath) {

    const t = e.path[d],
    o = e.planePath[d];
    if (t.isArc3d()  &&  o.isLine3d()) {

        const t = this.getNormal(e.surface, l, e.sameDirWithSurface),
        o = t.cross(u);
        if (!o.isZero()) {

            const e = t.angleTo(u, o);
            m = i.Matrix4.makeRotate(p, o, e).multiplied(m)
        }
}
}
const y = g.angleTo(u, f);
return i.Matrix4.makeRotate(p, f, y).multiplied(m)
}
static _adjustLeftBottom(e, t) {

    const o = new i.Box2;
    if (e.map((e => {

        const i = t.get(e.id);
        if (i) {

            const t = r.MigrateMixpaint.transformPath(e.rawPath2d, i),
            a = n.MathService.ins.getBoxFromPath(t);
            a.isValid()  &&  o.union(a)
        }
})), !o.isValid()) return;
const a = i.Matrix3.makeTranslate(o.min.multiplied(-1));
t.forEach((e => e.preMultiply(a)))
}
static convertMatrix4ToMatrix3(e) {

    const t = e.data,
    o = .001;
    if (i.MathUtil.isNearlyEqual(t[0][2], 0, o)  &&  i.MathUtil.isNearlyEqual(t[1][2], 0, o)  &&  i.MathUtil.isNearlyEqual(t[2][0], 0, o)  &&  i.MathUtil.isNearlyEqual(t[2][1], 0, o)) {

        const e = [t[0][0],
            t[0][1],
            t[0][3],
            t[1][0],
            t[1][1],
            t[1][3],
            t[3][0],
            t[3][1],
            t[3][3]];
        return (new i.Matrix3).fromArray(e)
    }
}
static _getOverlapIndex(e, t) {

    const o = e.path,
    n = t.path;
    let r,
    a;
    for (let e = 0; e < o.length; e++) {

        const t = o[e];
        for (let o = 0; o < n.length; o++) {

            const l = n[o],
            c = i.MathAlg.PositionJudge.curveToCurve(t, l, s, s);
            if (c   == =  i.MathAlg.CurveCuvePositonType.OVERLAP  ||  c   == =  i.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP) {

                r = e,
                a = o;
                break
            }
    }
if (void 0  ! ==   r) break
}
if (void 0  ! ==   r  &&  void 0  ! ==   a) {

    if (e.surface instanceof i.Cylinder  ||  t.surface instanceof i.Cylinder) {

        const e = ((e, t) => {

            const r = [];
            r[e] = t;
            const a = o.length;
            let l = e,
            c = e;
            for (let t = e; t < e + a; t++) {

                const e = t  >=  a ? t - a : t,
                l = o[e],
                d = n.findIndex((e => {

                    const t = i.MathAlg.PositionJudge.curveToCurve(l, e, s, s);
                    return t   == =  i.MathAlg.CurveCuvePositonType.OVERLAP  ||  t   == =  i.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP
                }));
            if (-1   == =  d) break;
            r[e] = d, c = t
        }
    for (let t = e; t > e - a; t--) {

        const e = t < 0 ? t + a : t,
        c = o[e],
        d = n.findIndex((e => {

            const t = i.MathAlg.PositionJudge.curveToCurve(c, e, s, s);
            return t   == =  i.MathAlg.CurveCuvePositonType.OVERLAP  ||  t   == =  i.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP
        }));
    if (-1   == =  d) break;
    r[e] = d, l = t
}
const d = Math.floor((l + c) / 2 + a) % a;
return [d, r[d]]
})(r, a);
e[0]  &&  e[1]  &&  (r = e[0], a = e[1])
}
return {

    baseAxisIdx: r,
    otherAxisIdx: a
}
}
}
static _getOffsetBounding(e) {

    const t = e.connectedInfo.map((e => e.entity)),
    o = new Map,
    i = this.isNeedCustomRCP(t),
    n = e.links,
    r = e.geometryMap  ||  new Map,
    a = [];
    for (; a.length  !=  t.length;) {

        let e;
        if (0   == =  a.length) e = n.find((e => 0   == =  e.pre));
        else
        for (let o = 0; o < t.length  &&  (a.includes(o)  ||  (e = n.find((e => e.pre   == =  o  &&  a.includes(e.next)  ||  e.next   == =  o  &&  a.includes(e.pre))), !e)); o++);
        if (!e) break;
        const o = a.includes(e.next),
        s = o ? t[e.next] : t[e.pre],
        l = o ? t[e.pre] : t[e.next],
        c = r.get(s.id)  ||  this._getGroupFaceGeomInfo(s, i),
        d = r.get(l.id)  ||  this._getGroupFaceGeomInfo(l, i);
        !a.includes(e.pre)  &&  a.push(e.pre),
        !a.includes(e.next)  &&  a.push(e.next);
        const h = this._getTransformInfo(c, d);
        h  &&  (c.worldToBaseLocal  ||  (c.worldToBaseLocal = c.localToWorld.inversed()), d.worldToBaseLocal = c.worldToBaseLocal.multiplied(h), !r.has(s.id)  &&  c.worldToBaseLocal  &&  r.set(s.id, c), !r.has(l.id)  &&  d.worldToBaseLocal  &&  r.set(l.id, d))
    }
return r.forEach(((e, t) => {

    if (e.worldToBaseLocal) {

        const i = e.worldToBaseLocal.multiplied(e.localToWorld),
        n = this.convertMatrix4ToMatrix3(i);
        n  &&  o.set(t, n)
    }
})),
this._adjustLeftBottom(t, o),
o
}
static _convertTransformInfoToBoundInfo(e, t) {

    const o = {
    };
return e.forEach(((e, t) => {

    o[t] = {

        left: e.data[2][0],
        top: e.data[2][1],
        width: 0,
        height: 0,
        transform: e
    }
})),
o
}
static initMixPaintForFaceGroup(e, t) {

    var o,
    s;
    const l = e.connectedInfo.map((e => e.entity)),
    c = this._getOffsetBounding(e),
    d = l.map((e => e.id)).join(";
    "),
    h = [];
    if (l.forEach((t => {

        const o = c.get(t.id),
        i = this.getBackgroundData(t, e.needClearRCP);
        o  &&  h.push(r.MigrateMixpaint.transformPath(i, o))
    })), l.length  ! ==   c.size  ||  !l.every((e => c.has(e.id)))  ||  h.length < 1) return;
let u;
if (h.length > 1) {

    const e = n.ServiceManager.getClipperService().clip(h, [], n.ClipMode.Union);
    1   == =  e.length  &&  (u = e[0])
}
if (!u) return;
const g = n.ServiceManager.getMathService().getVectorsFromCurves(u.outer, i.DiscreteParameter.HIGH),
p = null  ! ==   (s = null   == =  (o = u.holes)  ||  void 0   == =  o ? void 0 : o.map((e => n.ServiceManager.getMathService().getVectorsFromCurves(e, i.DiscreteParameter.HIGH))))  &&  void 0  ! ==   s ? s : [],
f = {

    outer: n.ServiceManager.getMathService().getLinesFromVectors(g),
    holes: p.map((e => n.ServiceManager.getMathService().getLinesFromVectors(e)))
},
m = t.clone();
return m.faceGroup.faceGroupId = d,
m.faceGroup.faceGroupBoundMap = this._convertTransformInfoToBoundInfo(c, l),
m.faceGroup.connectMode = t.faceGroup.connectMode   == =  a.FaceGroupConnectModeEnum.Manual ? a.FaceGroupConnectModeEnum.Manual : a.FaceGroupConnectModeEnum.Auto,
m.faceEntity = l[0],
m.updateBackgroundPolygon(f),
m
}
}
}
