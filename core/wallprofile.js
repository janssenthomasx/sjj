/**
 * Module: WallProfile
 * Original ID: 10726
 * Exports: WallProfile
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallProfile = void 0;
const i = o(33037),
n = o(93099),
r = o(48753),
a = o(12220),
s = o(20926);
o(61537),
o(46612),
o(46385),
o(17808),
o(70190),
o(74007),
o(18059),
o(93413),
o(41881),
o(62636),
o(34877),
o(7747);
const l = o(44029),
c = o(41861);
t.WallProfile = class {

    constructor(e, t) {

        this.entity = e,
        this._dirty = !0,
        this.database = t.database,
        this.entity = e,
        this.partialWalls = {
        },
    this.clearCachedData()
}
get geometry() {

    return this._dirty  &&  this.compute(),
    this._profile
}
get indices() {

    return this._dirty  &&  this.compute(),
    this._indices
}
get borderGeometry() {

    return void 0   == =  this._borderGeometry  &&  (this._borderGeometry = this._calBorderGeometry()),
    this._borderGeometry
}
_calBorderGeometry() {

    const e = this.geometry,
    t = this.indices;
    if (!e  ||  !t) return null;
    if (((e, t) => e[t[0]].arcInfo  ||  e[t[1]].arcInfo  ||  e[t[2]].arcInfo  ||  e[t[3]].arcInfo)(e, t)) {

        const o = ((e, t) => {

            function o(e, t, o) {

                let i = e.getPoint(t);
                return i = new THREE.Vector3(i.x, i.y, 0), i.arcInfo = o, i.param = t, i
            }
        const i = e[t[0]],
        n = e[t[1]],
        r = e[t[2]],
        a = e[t[3]],
        s = i.arcInfo  ||  n.arcInfo,
        l = r.arcInfo  ||  a.arcInfo;
        if (!s  ||  !l) return;
        let c = l,
        d = s;
        GeLib.MathUtils.smaller(c.radius, s.radius)  &&  (c = s, d = l);
        const h = GeLib.ArcUtils.createArcFromPoints(c   == =  l ? r : i, c   == =  l ? a : n, c.center, c.radius, c.clockwise),
        u = GeLib.ArcUtils.createArcFromPoints(d   == =  s ? i : r, d   == =  s ? n : a, d.center, d.radius, d.clockwise),
        g = new THREE.Line3(GeLib.VectorUtils.toTHREEVector3(c.center), GeLib.VectorUtils.toTHREEVector3(c   == =  l ? i : r)),
        p = new THREE.Line3(GeLib.VectorUtils.toTHREEVector3(c.center), GeLib.VectorUtils.toTHREEVector3(c   == =  l ? n : a));

        function f(e) {

            const t = [];
            return e.intersects.forEach((function (o, i) {

                const n = e.arcParams[i],
                r = e.lineParams[i];
                GeLib.MathUtils.isInRange(n, .1, .9, !0, !0)  &&  GeLib.MathUtils.larger(r, 0)  &&  (o.param = n, o.arcInfo = c, t.push(o))
            })), t
    }
const m = f(GeLib.ArcUtils.getArcLineIntersectionInfo(h, g)),
y = f(GeLib.ArcUtils.getArcLineIntersectionInfo(h, p)).concat(m);
y.push(o(h, .1, c)), y.push(o(h, .25, c)), y.push(o(h, .5, c)), y.push(o(h, .75, c)), y.push(o(h, .9, c)), y.sort((function (e, t) {

    return GeLib.MathUtils.smaller(e.param, t.param) ? -1 : 1
}));
const _ = [];
for (let t = 0, i = e.length; t < i; t++) {

    const n = e[t],
    r = e[(t + 1) % i];
    _.push(n), n.arcInfo  &&  r.arcInfo  &&  (GeLib.MathUtils.nearlyEqual(n.arcInfo.radius, c.radius)  &&  GeLib.MathUtils.nearlyEqual(r.arcInfo.radius, c.radius) ? y.forEach((function (e) {

        _.push(e)
    })) : GeLib.MathUtils.nearlyEqual(n.arcInfo.radius, d.radius)  &&  GeLib.MathUtils.nearlyEqual(r.arcInfo.radius, d.radius)  &&  (_.push(o(u, .1, d)), _.push(o(u, .25, d)), _.push(o(u, .5, d)), _.push(o(u, .75, d)), _.push(o(u, .9, d))))
}
return _
})(e, t),
i = {

    miterLimit: 25,
    arcTolerance: 25
},
n = HSCore.Util.Collision.OffsetPolygon([o], 1e-5, i),
r = n  &&  n.length > 0 ? n[0] : e;
return r.arcGeom = o,
r
} {

const t = {

    miterLimit: 25,
    arcTolerance: 25
},
o = HSCore.Util.Collision.OffsetPolygon([e], 1e-5, t);
return o  &&  o.length > 0 ? o[0] : e
}
}
setPartialWalls(e) {

    this.partialWalls = e
}
clear() {

    this.clearCachedData()
}
clearCachedData() {

    assert(this.entity, "WallProfile.clearCachedData: unknown wall!", "HSCore.Verify.Error"),
    this.entity  &&  this.entity.from  &&  this.entity.to ? (this.database.delete(this.entity.from.id), this.database.delete(this.entity.to.id), this._profile = void 0, this._indices = void 0, this._borderGeometry = void 0, this._dirty = !0) : this._dirty = !0
}
_computeProfile() {

    if (!this.entity  ||  !this.entity.validate()) return void c.Logger.console.assert(!1, `invalid ${
        this.entity ? this.entity.tag : "Wall"
    }.`);
const e = n.WallUtil.unshelveredWallGeometry(this.entity);
this._profile = e,
this._indices = [0,
    1,
    2,
    3];
const t = this.entity.from,
o = this.entity.to,
i = this._getOrComputeWallGeomsAtEndPoint(t, this.partialWalls[t.id]),
r = this._getOrComputeWallGeomsAtEndPoint(o, this.partialWalls[o.id]),
a = i ? i[this.entity.id] : void 0,
s = r ? r[this.entity.id] : void 0;
if (a  &&  a.length > 0  &&  s  &&  s.length > 0  &&  e) {

    const t = this._combineGeometry(a, s, e, this.entity);
    t  &&  (this._profile = t.geometry, this._indices = t.indices)
} else this._profile = void 0,
this._indices = void 0
}
compute() {

    this._dirty  &&  (this._computeProfile(), this._dirty = !1)
}
_combineGeometry(e, t, o, i) {

    const n = o[0],
    r = o[1],
    a = o[2],
    s = o[3],
    l = r.clone().sub(n),
    c = s.clone().sub(a);
    let d,
    h;
    n.arcInfo  ||  (d = new THREE.Line3(n, r)),
    a.arcInfo  ||  (h = new THREE.Line3(a, s));
    const u = function (e) {

        return void 0  ! ==   e[0]  &&  void 0  ! ==   e[1]  &&  void 0  ! ==   e[2]  &&  void 0  ! ==   e[3]
    },
g = function (e) {

    const t = [];
    for (let o = 0; o < e.length; o++) {

        const i = (o + 1) % e.length,
        r = e[o],
        s = e[i],
        u = s.clone().sub(r),
        g = u.lengthSq();
        d  ||  h ? GeLib.VectorUtils.isSameDirection(l, u) ? GeLib.LineUtils.isPointOnLine(r, d)  &&  (t[0] = o, t[1] = i) : GeLib.VectorUtils.isSameDirection(c, u) ? GeLib.LineUtils.isPointOnLine(r, h)  &&  (t[2] = o, t[3] = i) : GeLib.MathUtils.isZero(g)  &&  (GeLib.LineUtils.isPointOnLine(r, d) ? (t[0] = o, t[1] = i) : GeLib.LineUtils.isPointOnLine(r, h)  &&  (t[2] = o, t[3] = i)) : r.arcInfo  &&  s.arcInfo  &&  (GeLib.MathUtils.nearlyEqual(r.arcInfo.radius, n.arcInfo.radius)  &&  GeLib.MathUtils.nearlyEqual(s.arcInfo.radius, n.arcInfo.radius) ? (t[0] = o, t[1] = i) : GeLib.MathUtils.nearlyEqual(r.arcInfo.radius, a.arcInfo.radius)  &&  GeLib.MathUtils.nearlyEqual(s.arcInfo.radius, a.arcInfo.radius)  &&  (t[2] = o, t[3] = i))
    }
return t
},
p = g(e),
f = g(t);
if (!u(p)  ||  !u(f)) return {

    geometry: void 0,
    indices: void 0
};
const m = [],
y = [];
let _ = p[3],
C = p[0],
S = _;
for (y[3] = 0; S  ! ==   C;) m.push(e[S]),
S++,
S %= e.length;
for (m.push(e[C]), y[0] = m.length - 1, _ = f[1], C = f[2], S = _, y[1] = y[0] + 1; S  ! ==   C;) m.push(t[S]),
S++,
S %= t.length;
return m.push(t[C]),
y[2] = m.length - 1,
{

    geometry: m,
    indices: y
}
}
_getOrComputeWallGeomsAtEndPoint(e, t) {

    if (this.database.has(e.id)) return this.database.get(e.id);
    const o = this._computeWallGeomsAtEndPoint(e, t);
    return this.database.set(e.id, o),
    o
}
_computeWallGeomsAtEndPoint(e, t) {

    const o = {
    },
a = i.PointUtil.getParentWalls(e);
let c = s.AssociationManager.instance().getEntityByTarget(e);
c  &&  c instanceof l.Wall ? a.push(c) : c = void 0,
t = t  ||  [];
const d = [],
h = [],
u = [],
g = {
},
p = function (e, t) {

    t.includes(e)  ||  (t.push(e), g[e.id] = n.WallUtil.unshelveredWallGeometry(e))
};
if (a.forEach((function (e) {

    GeLib.MathUtils.isZero(e.length)  ||  (p(e, u), e.isFlagOn(HSCore.Model.WallFlagEnum.heightEditable)  ||  t.includes(e)  ||  c  &&  e  ! ==   c ? p(e, d) : p(e, h))
})), 0   == =  u.length) return;
if (1   == =  u.length) {

    const e = u[0],
    t = g[e.id];
    return t  &&  (o[e.id] = t),
    o
}
const f = new Map,
m = [],
y = this,
_ = function (t, o, i) {

    const r = n.WallUtil.getClassifiedNeighborWalls(t, i),
    a = n.WallUtil.getWallWrapInfo(t, r);
    return y._computeWallGeomAtEndPoint(t, e, r, a, o, i, m)
},
C = function (e) {

    e.forEach((function (e) {

        const t = _(e, f, !0);
        t  &&  (o[e.id] = t)
    }), y)
};
let S = [];
if (d.forEach((function (e) {

    p(e, S)
})), C(h), 0   == =  S.length) return o;
S = S.sort((function (e, t) {

    return t.height3d - e.height3d
}));
let P,
E = [],
M = [];
if (function () {

    M.push(S[0]), P = S[0].height3d;
    for (let e = 1; e < S.length; e++) {

        const t = S[e];
        GeLib.MathUtils.nearlyEqual(t.height3d, P, .001) ? M.push(t) : M.length > 0  &&  (E.push(M), M = [t]), P = t.height3d
    }
M.length > 0  &&  E.push(M)
}(), 0   == =  h.length) {

const t = E[0];
if (t.length > 1) C(t),
t.forEach((function (e) {

    S.xRemove(e)
}));
else {

    const i = E[1],
    n = t[0],
    a = i ? i[0] : void 0;
    if (a) {

        const t = new r.WallTrimResolver(n, e, g[n.id], a, e, g[a.id]);
        t.execute(),
        o[n.id] = t.sourceGeomNew,
        S.xRemove(n),
        1  ==  i.length  &&  (o[a.id] = t.targetGeomNew, S.xRemove(a))
    } else assert(!1, "Invalid wall counts on connection point.", "HSCore.Verify.Error")
}
} else if (1   == =  h.length  &&  void 0  ! ==   o[h[0].id]) {

const t = h[0],
i = function (t, o) {

    const i = o[0],
    r = [];
    if (o.forEach((function (e) {

        Math.abs(e.height3d - i.height3d) < .001  &&  r.push(e)
    })), 1   == =  r.length) return i;
const a = n.WallUtil.findNeighborWalls(t, e, r),
s = a.left ? a.leftAngle : 0,
l = a.right ? a.rightAngle : 0;
let c = i;
return c = Math.abs(s) < Math.abs(l) ? a.left  ||  c : a.right  ||  c,
c
}(t, S);
let a,
s = HSCore.Util.Math.lineLineAngleCCW(e, t.from   == =  e ? t.to : t.from, e, i.from   == =  e ? i.to : i.from);
if (s < -180  &&  (s  +=  360), s > 180  &&  (s  -=  360), Math.abs(s) < 135  &&  !n.WallUtil.isArcWall(t)  &&  !n.WallUtil.isArcWall(i)) {

    const n = new r.WallTrimResolver(t, e, g[t.id], i, e, g[i.id]);
    n.execute(),
    o[t.id] = n.sourceGeomNew,
    1   == =  S.length  &&  (o[i.id] = n.targetGeomNew, S.xRemove(i))
} else {

const e = new Map;
if (a = _(t, e, !1), a  &&  (o[t.id] = a), 1   == =  S.length) {

    const t = _(i, e, !1);
    o[i.id] = t,
    S.xRemove(i)
}
}
}
let v = o;
const b = function (t, o, i, r) {

    const a = n.WallUtil.getNextNoneTrivialWall(t, o, i, r, !0, !1);
    if (a  &&  a.replaceWall) {

        let t = e;
        const o = a.connectPoints;
        o  &&  o.length > 0  &&  (t = o[o.length - 1]),
        m.some((function (e) {

            return e.wall   == =  a.replaceWall
        }))  ||  m.push({

        wall: a.replaceWall,
        point: t
    })
}
};
if (Object.keys(o).length  <=  0  &&  S.forEach((function (t, o, i) {

    const r = n.WallUtil.getClassifiedNeighborWalls(t, !1),
    a = t.from   == =  e;
    i.forEach((function (e) {

        n.WallUtil.removeWallFromNeighbor(r, e, a)
    })), b(t, !0, a, r), b(t, !1, a, r)
})), m.length > 0) {

v = Object.assign({
}, o);
const e = this;
m.forEach((function (t) {

    const o = n.WallUtil.getClassifiedNeighborWalls(t.wall, !0),
    i = n.WallUtil.getWallWrapInfo(t.wall, o),
    r = e._computeWallGeomAtEndPoint(t.wall, t.point, o, i, f, !0, []);
    r  &&  (v[t.wall.id] = r)
}), this)
}
const T = this._computePartialWallGeomsAtEndPoint(S, e, v, g);
for (const e in T) o[e] = T[e];
return o
}
_computeWallGeomAtEndPoint(e, t, o, i, r, s, l) {

    const c = function (e, t, o) {

        const i = t ? "l" : "r",
        n = o ? "f" : "t";
        return e.id + i + n
    },
d = function (e, t, o, i, n) {

    const a = c(e, t, o);
    r.set(a, {

        intersect: i,
        inners: n
    })
},
h = function (e, t, o) {

    const i = c(e, t, o);
    return r.get(i)
},
u = n.WallUtil.unshelveredWallGeometry(e);
if (!u) return;
if (i.isWrapped) return;
let g,
p = [];
const f = GeLib.VectorUtils.toTHREEVector3(t);
let m,
y = [];
const _ = t   == =  e.from,
C = h(e, !0, _);
if (C) g = C.intersect,
p = C.inners;
else if (!i.isLeftWrapped) {

    const i = _ ? n.WallUtil.getNextNoneTrivialWall(e, !0, !0, o, !0, s) : n.WallUtil.getNextNoneTrivialWall(e, !0, !1, o, !0, s);
    if (i  &&  i.replaceWall) {

        const r = new a.WallIntersectResolver(e, !0, t, i.replaceWall, i.checkLeftSide, i.connectPoints);
        r.sourceGeom = n.WallUtil.unshelveredWallGeometry(e),
        r.targetGeom = n.WallUtil.unshelveredWallGeometry(i.replaceWall),
        r.sourceNeighbor = o;
        const s = r.calcIntersection();
        g = s.intersect,
        s.inners  &&  (p = s.inners),
        d(e, !0, _, s.intersect, s.inners);
        let c = t;
        const h = i.connectPoints;
        h  &&  h.length > 0  &&  (c = h[h.length - 1]);
        const u = c   == =  i.replaceWall.from;
        d(i.replaceWall, i.checkLeftSide, u, s.targetIntersect, s.targetInners),
        c   == =  t  ||  l.includes(i.replaceWall)  ||  l.push({

            wall: i.replaceWall,
            point: c
        })
} else g = t   == =  e.from ? u[0] : u[1],
d(e, !0, _, g, [])
}
const S = h(e, !1, _);
if (S) m = S.intersect,
y = S.inners.slice(),
y.reverse();
else if (!i.isRightWrapped) {

    const i = _ ? n.WallUtil.getNextNoneTrivialWall(e, !1, !0, o, !0, s) : n.WallUtil.getNextNoneTrivialWall(e, !1, !1, o, !0, s);
    if (i  &&  i.replaceWall) {

        const r = new a.WallIntersectResolver(e, !1, t, i.replaceWall, i.checkLeftSide, i.connectPoints);
        r.sourceGeom = n.WallUtil.unshelveredWallGeometry(e),
        r.targetGeom = n.WallUtil.unshelveredWallGeometry(i.replaceWall),
        r.sourceNeighbor = o;
        const s = r.calcIntersection();
        m = s.intersect,
        s.inners  &&  (y = s.inners, y.reverse()),
        d(e, !1, _, s.intersect, s.inners);
        let c = t;
        const h = i.connectPoints;
        h  &&  h.length > 0  &&  (c = h[h.length - 1]);
        const u = c   == =  i.replaceWall.from;
        d(i.replaceWall, i.checkLeftSide, u, s.targetIntersect, s.targetInners),
        c   == =  t  ||  l.includes(i.replaceWall)  ||  l.push({

            wall: i.replaceWall,
            point: c
        })
} else m = t   == =  e.from ? u[3] : u[2],
d(e, !1, _, m, [])
}
const P = [];
if (g ? u[0].arcInfo  &&  (g.arcInfo = u[0].arcInfo) : g = t   == =  e.from ? u[0] : u[1], P.push(g), p.forEach((function (e) {

    P.push(e)
})), P.push(f), y.forEach((function (e) {

P.push(e)
})), m ? u[2].arcInfo  &&  (m.arcInfo = u[2].arcInfo) : m = t   == =  e.from ? u[3] : u[2], P.push(m), m) {

const o = t   == =  e.from ? u[2] : u[3];
if (o.arcInfo = u[2].arcInfo, n.WallUtil.isArcWall(e)) P.push(o);
else {

    const i = new THREE.Line3(u[2], u[3]).closestPointToPointParameter(m);
    t   == =  e.from  &&  i  <=  0  ||  t  ! ==   e.from  &&  i  >=  1 ? P.push(m) : P.push(o)
}
} else {

const o = GeLib.VectorUtils.toTHREEVector3(t   == =  e.from ? e.to : e.from);
P.push(o)
}
if (g) {

    const o = t   == =  e.from ? u[1] : u[0];
    if (o.arcInfo = u[0].arcInfo, n.WallUtil.isArcWall(e)) P.push(o);
    else {

        const i = new THREE.Line3(u[0], u[1]).closestPointToPointParameter(g);
        t   == =  e.from  &&  i  >=  1  ||  t  ! ==   e.from  &&  i  <=  0 ? P.push(g) : P.push(o)
    }
} else {

const o = GeLib.VectorUtils.toTHREEVector3(t   == =  e.from ? e.to : e.from);
P.push(o)
}
return P.length  <=  0 ? void 0 : (t   == =  e.from  &&  P.reverse(), P)
}
_wallTrimedGeometry(e, t, o, i, n) {

    const a = new r.WallTrimResolver(e, o, i, t, o, n);
    return a.execute(),
    a.sourceGeomNew
}
_computePartialWallGeomsAtEndPoint(e, t, o, i) {

    const n = function (e) {

        const t = [];
        for (const o in e) e[o]  &&  e.hasOwnProperty(o)  &&  t.push(e[o]);
        if (t.length  <=  0) return [];
        if (1   == =  t.length) return t[0];
        const o = {

            operation: HSCore.Util.Collision.ClipType.union
        },
    i = HSCore.Util.Collision.ClipPolygon([t[0]], t.slice(1), o);
    return 0   == =  i.length ? t[0] : i[0].map((function (e) {

        return new THREE.Vector3(e.x, e.y, 0)
    }))
}(o),
r = [];
for (let e = 0, t = n.length; e < t; e++) {

    const o = n[e],
    i = n[(e + 1) % t];
    if (GeLib.VectorUtils.isPointEqual(o, i)) continue;
    const a = new THREE.Line3(o, i);
    r.push(a)
}
const a = {
},
s = this;
return e.forEach((function (e, o, n) {

    const l = s._computePartialWallGeomAtEndPoint(e, t, r, i, n);
    l  &&  (a[e.id] = l)
}), this),
a
}
_computePartialWallGeomAtEndPoint(e, t, o, i, n) {

    const r = function (e, t, o) {

        let i;
        const n = t ? e[0].arcInfo : e[2].arcInfo;
        return i = o ? t ? n ? GeLib.ArcUtils.createArcFromPoints(e[0], e[1], n.center, n.radius, n.clockwise) : new THREE.Line3(e[0], e[1]) : n ? GeLib.ArcUtils.createArcFromPoints(e[3], e[2], n.center, n.radius, !n.clockwise) : new THREE.Line3(e[3], e[2]) : t ? n ? GeLib.ArcUtils.createArcFromPoints(e[1], e[0], n.center, n.radius, !n.clockwise) : new THREE.Line3(e[1], e[0]) : n ? GeLib.ArcUtils.createArcFromPoints(e[2], e[3], n.center, n.radius, n.clockwise) : new THREE.Line3(e[2], e[3]),
        i
    },
a = function (e, o, i) {

    const n = [];
    o.forEach((function (t) {

        if (e instanceof THREE.ArcCurve) {

            const o = GeLib.ArcUtils.getArcLineIntersectionInfo(e, t);
            o  &&  o.intersects  &&  o.intersects.filter((function (e, i) {

                return !!GeLib.MathUtils.isInRange(o.lineParams[i], 0, 1)  &&  (e.param = o.arcParams[i], e.curve = t, !0)
            })).forEach((function (e) {

            n.push(e)
        }))
} else {

const o = GeLib.LineUtils.getIntersectionInfo2(e, t, !1);
o  &&  o.intersect  &&  GeLib.MathUtils.isInRange(o.param2, 0, 1)  &&  (o.intersect.param = o.param1, o.intersect.curve = t, n.push(o.intersect))
}
})),
n.sort((function (e, t) {

    return e.param > t.param ? -1 : 1
}));
let r = n.length > 0 ? n[0] : void 0,
a = !1;
if (!r) {

    const n = GeLib.VectorUtils.toTHREEVector3(t),
    s = new THREE.Line3(i, n);
    r = i,
    r.curve = e;
    const l = [];
    for (let e = 0, t = o.length; e < t; e++) {

        const t = o[e],
        i = GeLib.LineUtils.getIntersectionInfo2(s, t, !1);
        i  &&  i.intersect  &&  GeLib.MathUtils.isInRange(i.param1, 0, 1)  &&  GeLib.MathUtils.isInRange(i.param2, 0, 1)  &&  (i.intersect.param = i.param1, i.intersect.curve = t, l.push(i.intersect))
    }
l.sort((function (e, t) {

    return e.param > t.param ? -1 : 1
})),
l.length > 0  &&  (r = l[0], a = !0)
}
return {

    point: r,
    curve: r.curve,
    includeUnshelvered: a
}
},
s = function (e, t, o, i) {

    let n = !1;
    for (let r = 0, a = e.length; r < a; r++) {

        const a = e[r];
        if (n  ||  !GeLib.LineUtils.isPointOnLineSegment(t, a)) {

            if (n  &&  i.push(a.start), n  &&  GeLib.LineUtils.isPointOnLineSegment(o, a)) {

                n = !1;
                break
            }
    } else n = !0
}
},
l = i[e.id];
if (!l) return;
const c = r(l, !0, t   == =  e.from),
d = r(l, !1, t   == =  e.from),
h = a(c, o, t   == =  e.from ? l[0] : l[1]),
u = a(d, o, t   == =  e.from ? l[3] : l[2]);
if (!h  ||  !u) return;
h.includeUnshelvered  ||  (h.point.arcInfo = l[0].arcInfo),
u.includeUnshelvered  ||  (u.point.arcInfo = l[2].arcInfo);
const g = [h.point];
return t   == =  e.from ? (h.includeUnshelvered  &&  g.push(l[0]), g.push(l[1]), g.push(l[2]), u.includeUnshelvered  &&  g.push(l[3])) : h.curve  ! ==   u.curve  &&  s(o, h.point, u.point, g),
g.push(u.point),
t   == =  e.from ? h.curve  ! ==   u.curve  &&  s(o, u.point, h.point, g) : (u.includeUnshelvered  &&  g.push(l[2]), g.push(l[3]), g.push(l[0]), h.includeUnshelvered  &&  g.push(l[1])),
g
}
}
}
