/**
 * Module: WallIntersectResolver
 * Original ID: 23114
 * Exports: WallIntersectResolver
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallIntersectResolver = void 0;
const i = o(76233);
class n {

    constructor(e, t, o, i, n, r) {

        this.sourceWall = e,
        this.sourceLeft = t,
        this.sourcePoint = o,
        this.targetWall = i,
        this.targetLeft = n,
        this.connectPoints = r,
        this.sourceGeom = void 0,
        this.targetGeom = void 0,
        this.sourceNeighbor = void 0,
        this.targetPoint = this.sourcePoint,
        this.connectPoints.length > 0  &&  (this.targetPoint = this.connectPoints[this.connectPoints.length - 1]),
        this.sourceParam = this.sourcePoint   == =  this.sourceWall.from ? 0 : 1,
        this.targetParam = this.targetPoint   == =  this.targetWall.from ? 0 : 1
    }
_getInnerConnectVertices(e) {

    if (!this.connectPoints  ||  this.connectPoints.length  <=  0) return [];
    const t = this.connectPoints[this.connectPoints.length - 1];
    if (t   == =  this.sourcePoint) return [];
    const o = GeLib.VectorUtils.toTHREEVector3(this.sourcePoint),
    i = GeLib.VectorUtils.toTHREEVector3(t),
    n = e.distanceToSquared(o),
    r = e.distanceToSquared(i);
    if (GeLib.MathUtils.smaller(n, r)  ||  GeLib.MathUtils.nearlyEqual(n, r)  &&  this.sourcePoint.ID < t.ID) return [];
    const a = [];
    for (let e = this.connectPoints.length - 1; e  >=  0; e--) {

        const t = this.connectPoints[e];
        t  ! ==   this.sourcePoint  &&  a.push(GeLib.VectorUtils.toTHREEVector3(t))
    }
return a
}
_calcBisectorIntersection() {

    if (this.sourceGeom  ||  (this.sourceGeom = i.WallUtil.unshelveredWallGeometry(this.sourceWall)), this.targetGeom  ||  (this.targetGeom = i.WallUtil.unshelveredWallGeometry(this.targetWall)), !this.sourceGeom  ||  !this.targetGeom) return {
    };
const e = this.sourceGeom[3].clone().sub(this.sourceGeom[0]).length(),
t = this.targetGeom[3].clone().sub(this.targetGeom[0]).length();
let o;
(HSCore.Util.Wall.isArcWall(this.sourceWall)  ||  HSCore.Util.Wall.isArcWall(this.targetWall))  &&  (GeLib.MathUtils.larger(e, t) ? o = this.sourceWall : GeLib.MathUtils.smaller(e, t)  &&  (o = this.targetWall));
const r = n.calcBisectorIntersection(this.sourceWall, this.sourcePoint, this.sourceGeom, this.sourceLeft, this.targetWall, this.targetPoint, this.targetGeom, this.targetLeft, o),
a = r.innerPoint,
s = r.sourceIntersect,
l = r.targetIntersect,
c = [],
d = [];
if (a   == =  this.targetPoint)
for (let e = this.connectPoints.length - 1; e  >=  0; e--) {

    const t = this.connectPoints[e];
    t  ! ==   this.sourcePoint  &&  c.push(GeLib.VectorUtils.toTHREEVector3(t))
} else
for (let e = 0, t = this.connectPoints.length; e < t; e++) {

    const t = this.connectPoints[e];
    t  ! ==   this.targetPoint  &&  d.push(GeLib.VectorUtils.toTHREEVector3(t))
}
return {

    intersect: s,
    inners: c,
    targetIntersect: l,
    targetInners: d
}
}
_calcOverlapIntersection() {

    if (this.sourceGeom  ||  (this.sourceGeom = i.WallUtil.unshelveredWallGeometry(this.sourceWall)), this.targetGeom  ||  (this.targetGeom = i.WallUtil.unshelveredWallGeometry(this.targetWall)), !this.sourceGeom  ||  !this.targetGeom) return {
    };
let e,
t;
return e = this.sourcePoint   == =  this.sourceWall.from ? this.sourceLeft ? this.sourceGeom[0] : this.sourceGeom[3] : this.sourceLeft ? this.sourceGeom[1] : this.sourceGeom[2],
t = this.targetPoint   == =  this.targetWall.from ? this.targetLeft ? this.targetGeom[0] : this.targetGeom[3] : this.targetLeft ? this.targetGeom[1] : this.targetGeom[2],
{

    intersect: e,
    inners: [],
    targetIntersect: t,
    targetInners: []
}
}
static _getArcNearestIntersectInfo(e, t) {

    let o,
    i;
    const n = e.arcParams  ||  e.arc1Params;
    if (1   == =  e.intersects.length) o = e.intersects[0],
    i = n[0];
    else if (e.intersects.length > 1) {

        let r = Number.MAX_VALUE;
        for (let a = 0, s = e.intersects.length; a < s; a++) {

            const s = Math.abs(n[a] - t);
            GeLib.MathUtils.smaller(s, r)  &&  (o = e.intersects[a], i = n[a], r = s)
        }
}
return {

    intersect: o,
    param: i
}
}
static _calcSideIntersection(e, t, o, r, a, s, l, c) {

    let d,
    h,
    u,
    g,
    p,
    f,
    m;
    if (r  ||  (r = i.WallUtil.unshelveredWallGeometry(e)), c  ||  (c = i.WallUtil.unshelveredWallGeometry(a)), r[0].arcInfo  ||  r[2].arcInfo) {

        const e = t ? r[0] : r[3],
        o = t ? r[1] : r[2],
        i = e.arcInfo  ||  o.arcInfo;
        h = GeLib.ArcUtils.createArcFromPoints(e, o, i.center, i.radius, e   == =  r[0] ? i.clockwise : !i.clockwise)
    } else d = t ? new THREE.Line3(r[0], r[1]) : new THREE.Line3(r[2], r[3]);
if (c  &&  !(c.length < 4)) {

    if (c[0].arcInfo  ||  c[2].arcInfo) {

        const e = s ? c[0] : c[3],
        t = s ? c[1] : c[2],
        o = e.arcInfo  ||  t.arcInfo;
        g = GeLib.ArcUtils.createArcFromPoints(e, t, o.center, o.radius, e   == =  c[0] ? o.clockwise : !o.clockwise)
    } else u = s ? new THREE.Line3(c[0], c[1]) : new THREE.Line3(c[2], c[3]);
if (d  &&  u) p = GeLib.LineUtils.getIntersection(d, u),
p  &&  (f = d.closestPointToPointParameter(p), m = u.closestPointToPointParameter(p));
else if (d  &&  g) {

    const e = GeLib.ArcUtils.getArcLineIntersectionInfo(g, d),
    t = l ? 0 : 1,
    o = n._getArcNearestIntersectInfo(e, t);
    p = o.intersect,
    m = o.param,
    p  &&  (f = d.closestPointToPointParameter(p))
} else if (h  &&  u) {

const e = GeLib.ArcUtils.getArcLineIntersectionInfo(h, u),
t = o ? 0 : 1,
i = n._getArcNearestIntersectInfo(e, t);
p = i.intersect,
f = i.param,
p  &&  (m = u.closestPointToPointParameter(p))
} else {

const e = GeLib.ArcUtils.getArcArcIntersectionInfo(h, g),
t = o ? 0 : 1,
i = n._getArcNearestIntersectInfo(e, t);
p = i.intersect,
f = i.param,
p  &&  (m = GeLib.ArcUtils.getParameter(g, p))
}
return {

    intersect: p,
    sourceParam: f,
    targetParam: m
}
}
}
_calcCrossIntersection() {

    if (this.sourceNeighbor  ||  (this.sourceNeighbor = i.WallUtil.getClassifiedNeighborWalls(this.sourceWall, !0)), this.sourceGeom  ||  (this.sourceGeom = i.WallUtil.unshelveredWallGeometry(this.sourceWall)), this.targetGeom  ||  (this.targetGeom = i.WallUtil.unshelveredWallGeometry(this.targetWall)), !this.sourceGeom  ||  !this.targetGeom) return {
    };
const e = this.sourcePoint   == =  this.sourceWall.from,
t = this.targetPoint   == =  this.targetWall.from,
o = n._calcSideIntersection(this.sourceWall, this.sourceLeft, e, this.sourceGeom, this.targetWall, this.targetLeft, t, this.targetGeom);
if (!o  ||  !o.intersect) return this._calcBisectorIntersection();
const r = o.intersect,
a = o.sourceParam,
s = o.targetParam;
if (!i.WallUtil.isArcWall(this.sourceWall)  &&  !n._isLineIntersectionValid(this.sourceWall, this.sourceLeft, e, this.sourceGeom, this.sourceNeighbor, a)) return this._calcBisectorIntersection();
if (!i.WallUtil.isArcWall(this.targetWall)) {

    const e = i.WallUtil.getClassifiedNeighborWalls(this.targetWall, !0);
    if (!n._isLineIntersectionValid(this.targetWall, this.targetLeft, t, this.targetGeom, e, s)) return this._calcBisectorIntersection()
}
const l = this._getInnerConnectVertices(r),
c = [];
if (0   == =  l.length  &&  this.connectPoints.length > 0)
for (let e = 0, t = this.connectPoints.length; e < t; e++) {

    const t = this.connectPoints[e];
    t  ! ==   this.targetPoint  &&  c.push(GeLib.VectorUtils.toTHREEVector3(t))
}
return {

    intersect: r,
    inners: l,
    targetIntersect: r.clone(),
    targetInners: c
}
}
static _isLineIntersectionValid(e, t, o, r, a, s) {

    const l = i.WallUtil.getNextNoneTrivialWall(e, t, !o, a, !0, !0);
    let c = !0;
    if (l  &&  l.replaceWall  &&  !i.WallUtil.isArcWall(l.replaceWall)) {

        const a = l.replaceWall,
        d = l.connectPoints,
        h = d[d.length - 1],
        u = h   == =  a.from,
        g = l.checkLeftSide,
        p = i.WallUtil.unshelveredWallGeometry(a),
        f = n.calcWallAngle(e, o ? e.to : e.from, a, h),
        m = this.overlapAngle;
        let y;
        if (GeLib.MathUtils.smallerOrEqual(f, m)) y = o ? t ? 1 : 0 : t ? 0 : 1;
        else if (GeLib.MathUtils.largerOrEqual(f, Math.PI - m)) {

            const i = n.calcBisectorIntersection(e, o ? e.to : e.from, r, t, a, h, p, g);
            y = (t ? new THREE.Line3(r[0], r[1]) : new THREE.Line3(r[2], r[3])).closestPointToPointParameter(i.sourceIntersect)
        } else {

        const i = n._calcSideIntersection(e, t, !o, r, a, g, u, p);
        y = i ? i.sourceParam : void 0
    }
if (!y) return c;
o ? (t  &&  GeLib.MathUtils.largerOrEqual(s, y)  ||  !t  &&  GeLib.MathUtils.smallerOrEqual(s, y))  &&  (c = !1) : (t  &&  GeLib.MathUtils.smallerOrEqual(s, y)  ||  !t  &&  GeLib.MathUtils.largerOrEqual(s, y))  &&  (c = !1)
} else o ? (t  &&  GeLib.MathUtils.largerOrEqual(s, 1)  ||  !t  &&  GeLib.MathUtils.smallerOrEqual(s, 0))  &&  (c = !1) : (t  &&  GeLib.MathUtils.smallerOrEqual(s, 0)  ||  !t  &&  GeLib.MathUtils.largerOrEqual(s, 1))  &&  (c = !1);
return c
}
calcIntersection() {

    const e = n.calcWallAngle(this.sourceWall, this.sourcePoint, this.targetWall, this.targetPoint),
    t = n.overlapAngle;
    return GeLib.MathUtils.smallerOrEqual(e, t) ? this._calcOverlapIntersection() : i.WallUtil.isArcWall(this.sourceWall)  ||  i.WallUtil.isArcWall(this.targetWall) ? this._calcCrossIntersection() : GeLib.MathUtils.largerOrEqual(e, Math.PI - t) ? this._calcBisectorIntersection() : this._calcCrossIntersection()
}
static calcWallAngle(e, t, o, n) {

    const r = t   == =  e.from ? 0 : 1,
    a = n   == =  o.from ? 0 : 1,
    s = i.WallUtil.getWallDirection(e, r),
    l = i.WallUtil.getWallDirection(o, a),
    c = s.clone();
    t  ! ==   e.from  &&  c.negate();
    const d = l.clone();
    return n  ! ==   o.from  &&  d.negate(),
    c.angleTo(d)
}
static calcBisectorIntersection(e, t, o, r, a, s, l, c, d) {

    const h = t   == =  e.from ? 0 : 1,
    u = s   == =  a.from ? 0 : 1,
    g = i.WallUtil.getWallDirection(e, h),
    p = i.WallUtil.getWallDirection(a, u),
    f = g.clone(),
    m = p.clone();
    t  ! ==   e.from  &&  f.negate(),
    s  ! ==   a.from  &&  m.negate();
    const y = GeLib.VectorUtils.getPerpendicularVector(g),
    _ = GeLib.VectorUtils.getPerpendicularVector(p);
    let C;
    C = d ? d   == =  e ? y : _ : f.clone().add(m);
    const S = C.lengthSq();
    GeLib.MathUtils.isZero(S)  &&  (C = y.clone()),
    C.normalize();
    let P = t;
    (GeLib.MathUtils.larger(e.width, a.width)  ||  GeLib.MathUtils.nearlyEqual(e.width, a.width)  &&  (GeLib.MathUtils.larger(a.length, e.length)  ||  GeLib.MathUtils.nearlyEqual(e.length, a.length)  &&  a.ID < e.ID))  &&  (P = s);
    const E = GeLib.VectorUtils.toTHREEVector3(P);

    function M(e, t, o, i) {

        let r,
        a;
        if (o[0].arcInfo  ||  o[2].arcInfo) {

            const e = i ? o[0] : o[3],
            t = i ? o[1] : o[2],
            n = e.arcInfo  ||  t.arcInfo;
            a = GeLib.ArcUtils.createArcFromPoints(e, t, n.center, n.radius, e   == =  o[0] ? n.clockwise : !n.clockwise)
        } else r = i ? new THREE.Line3(o[0], o[1]) : new THREE.Line3(o[2], o[3]);
    const s = new THREE.Line3(E, E.clone().add(C));
    let l;
    if (r) l = GeLib.LineUtils.getIntersection(r, s);
    else {

        let e = GeLib.ArcUtils.getArcLineIntersectionInfo(a, s);
        e = n._getArcNearestIntersectInfo(e, t),
        l = e.intersect
    }
return l
}
return {

    innerPoint: P,
    sourceIntersect: M(0, h, o, r),
    targetIntersect: M(0, u, l, c)
}
}
}
t.WallIntersectResolver = n,
n.overlapAngle = 15 * Math.PI / 180
}
