/**
 * Module: WallUtil
 * Original ID: 76233
 * Exports: WallFaceSplitter, WallUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallFaceSplitter = t.WallUtil = void 0;
const i = o(41464),
n = o(386),
r = o(82625),
a = o(62412),
s = o(23114),
l = o(59145),
c = o(96843),
d = o(85492),
h = o(59130),
u = o(41861);
t.WallUtil = {

    unshelveredWallGeometry: e => t.WallUtil.isArcWall(e) ? t.WallUtil._unshelveredArcWallGeometry(e) : t.WallUtil._unshelveredLineWallGeometry(e),
    _unshelveredLineWallGeometry(e) {

        const t = e.width;
        if (GeLib.MathUtils.smallerOrEqual(t, 0)) return;
        const o = e.direction;
        if (!o) return void assert(!1, "We got unwanted wall, please check!!", "HSCore.Util");
        if (assert(!isNaN(o.x), "unshelveredGeom", "HSCore.Util"), isNaN(o.x)) return;
        const i = GeLib.VectorUtils.toTHREEVector3(e.from),
        n = GeLib.VectorUtils.toTHREEVector3(e.to);
        if (GeLib.VectorUtils.isPointEqual(i, n)) return;
        const r = this.getWallDirection(e, 0),
        a = GeLib.VectorUtils.getPerpendicularVector(r);
        a.multiplyScalar(t / 2);
        const s = i.clone().add(a),
        l = n.clone().add(a),
        c = i.clone().sub(a);
        return [s,
            l,
            n.clone().sub(a),
            c]
    },
unshelveredWidthLineGeometry(e, t, o) {

    if (GeLib.MathUtils.smallerOrEqual(o, 0)) return null;
    if (HSCore.Util.Math.isSamePoint(e, t)) return null;
    const i = GeLib.VectorUtils.toTHREEVector3(e),
    n = GeLib.VectorUtils.toTHREEVector3(t),
    r = (new THREE.Vector3).subVectors(i, n),
    a = GeLib.VectorUtils.getPerpendicularVector(r);
    a.multiplyScalar(o / 2);
    const s = i.clone().add(a),
    l = n.clone().add(a),
    c = i.clone().sub(a);
    return [s,
        l,
        n.clone().sub(a),
        c]
},
_unshelveredArcWallGeometry(e) {

    const t = e.width;
    if (GeLib.MathUtils.smallerOrEqual(t, 0)) return;
    const o = GeLib.VectorUtils.toTHREEVector3(e.from),
    i = GeLib.VectorUtils.toTHREEVector3(e.to);
    if (GeLib.VectorUtils.isPointEqual(o, i)) return;
    const n = this.toArcCurve(e);
    if (!n) return;
    let r = n.getTangent(0);
    r = new THREE.Vector3(r.x, r.y, 0);
    let a = n.getTangent(1);
    a = new THREE.Vector3(a.x, a.y, 0);
    const s = GeLib.VectorUtils.getPerpendicularVector(r),
    l = GeLib.VectorUtils.getPerpendicularVector(a);
    s.multiplyScalar(t / 2),
    l.multiplyScalar(t / 2);
    const c = o.clone().add(s),
    d = i.clone().add(l),
    h = i.clone().sub(l),
    u = o.clone().sub(s);
    return c.arcInfo = {

        center: e.center.clone(),
        radius: this.getArcWallSideRadius(e, !0),
        clockwise: e.clockwise
    },
d.arcInfo = c.arcInfo,
h.arcInfo = {

    center: e.center.clone(),
    radius: this.getArcWallSideRadius(e, !1),
    clockwise: !e.clockwise
},
u.arcInfo = h.arcInfo,
[c,
    d,
    h,
    u]
},
getArcWallSideRadius: (e, t) => t ? e.clockwise ? e.radius + e.width / 2 : e.radius - e.width / 2 : e.clockwise ? e.radius - e.width / 2 : e.radius + e.width / 2,
findNeighborWalls(e, t, o) {

    const i = {

        left: void 0,
        right: void 0,
        leftAngle: void 0,
        rightAngle: void 0
    };
if (o  ||  (o = [], c.PointUtil.getParentWalls(t).forEach((e => {

    o.includes(e)  ||  o.push(e)
}))), 0   == =  o.length) return i;
const n = [];
if (1   == =  o.length) n.push({

    wall: o[0],
    angle: 0
});
else {

    const i = [],
    r = e.from   == =  t ? e.to : e.from,
    a = HSCore.Util.Math.getAngleHorizontaleCCW(r, t);
    o.forEach((e => {

        const o = e.from   == =  t ? e.to : e.from;
        let n = HSCore.Util.Math.getAngleHorizontaleCCW(o, t) - a;
        n < 0  &&  (n  +=  360), i.push({

            wall: e,
            angle: n
        })
})),
i.sort(((e, t) => e.angle - t.angle));
const s = i.length;
assert(s > 1, "findNeighborWalls", "HSCore.Util"),
n.push(i[0], i[s - 1])
}
const r = n[0],
a = n[1];
return r  &&  (i.left = r.wall, i.leftAngle = r.angle),
a  &&  (i.right = a.wall, i.rightAngle = a.angle),
i
},
getFloorWallFaceIn(e) {

    if (!e) return;
    const t = HSCore.Doc.getDocManager().geometryManager.getFaceRoomInfo(e);
    return t ? t.floor : HSCore.Util.Face.getFloorWallFaceIn(e)
},
isValidWall(e, t) {

    if (!(e instanceof HSCore.Model.Wall)) return !1;
    const o = function (e, t, o) {

        return e  >=  t  &&  e  <=  o
    },
i = e;
t = t  ||  HSCore.Util.Math.defaultTolerance;
const n = l.Vec2.difference(i.to, i.from);
let r,
a;
return n.normalize(),
i.prev  &&  (r = l.Vec2.difference(i.prev.to, i.prev.from), r.normalize()),
i.next  &&  (a = l.Vec2.difference(i.next.to, i.next.from), a.normalize()),
i.length > t  &&  (!i.prev  ||  i.length  >=  i.prev.width / 2  ||  !o(l.Vec2.dot(n, r), 0 - t, 1 + t))  &&  (!i.next  ||  i.length  >=  i.next.width / 2  ||  !o(l.Vec2.dot(n, a), 0 - t, 1 + t))
},
isZeroLengthCowall(e) {

    const t = HSCore.Geometry.Util.getWallGeometryInfo(e);
    if (!t  ||  t.geometry.length  <=  0) return !0;
    const o = HSCore.Util.Math.getDistance(t.innerFrom, t.innerTo);
    return HSCore.Util.Math.isZero(o)
},
getClassifiedNeighborWalls: (e, o) => ({

    from: t.WallUtil._classifyNeighborWallsAtPoint(e, !0, void 0, void 0, o),
    to: t.WallUtil._classifyNeighborWallsAtPoint(e, !1, void 0, void 0, o)
}),
removeWallFromNeighbor(e, t, o) {

    const i = o ? e.from : e.to;
    if (!i) return;
    let n = i.left.walls.indexOf(t);
    n  >=  0 ? i.left.walls.splice(n, 1) : (n = i.inline.walls.indexOf(t), n  >=  0 ? i.inline.walls.splice(n, 1) : (n = i.right.walls.indexOf(t), n  >=  0  &&  i.right.walls.splice(n, 1)))
},
getNextNoneTrivalWall: (e, o, i, n, r, a) => (u.Logger.console.error("use getNextNoneTrivialWall instead."), t.WallUtil.getNextNoneTrivialWall(e, o, i, n, r, a)),
getNextNoneTrivialWall: (e, t, o, i, n, r) => new g(e, i, {

    left: t,
    from: o,
    onlyVisible: n,
    sameHeight: r
}).execute(),
_classifyNeighborWallsAtPoint(e, t, o, i, n) {

    const r = t ? e.from : e.to;
    let a = void 0  ! ==   o ? o.slice() : void 0;
    a  ||  (a = c.PointUtil.getParentWalls(r)),
    a = a.filter((function (t) {

        return !(t   == =  e  ||  GeLib.MathUtils.isZero(t.length)  ||  n  &&  !GeLib.MathUtils.nearlyEqual(t.height3d, e.height3d))
    }));
const s = e => {

    let t = [];
    i  &&  (t = i.get(e)  ||  []);
    const o = t.length > 0 ? t[t.length - 1] : r,
    n = o   == =  e.from ? 0 : 1,
    a = this.getWallDirection(e, n);
    return e.from  ! ==   o  &&  a.negate(),
    a.wall = e,
    a.nextPoint = e.from  ! ==   o ? e.from : e.to,
    a
},
l = a.map((e => s(e))),
d = t ? 0 : 1,
h = this.getWallDirection(e, d),
u = [],
g = [],
p = [];
l.forEach((function (e) {

    GeLib.VectorUtils.isNormalParallel(e, h) ? p.push(e) : GeLib.VectorUtils.isOnLeft(e, h) ? u.push(e) : g.push(e)
}));
const f = GeLib.VectorUtils.sortLeftToRight(u, h),
m = GeLib.VectorUtils.sortLeftToRight(g, h),
y = GeLib.VectorUtils.sortLeftToRight(p, h);
let _ = new Map;
const C = {

    walls: f.map((e => (_.set(e.wall, e.nextPoint), e.wall))),
    nextPoints: _
};
_ = new Map;
const S = {

    walls: m.map((e => (_.set(e.wall, e.nextPoint), e.wall))),
    nextPoints: _
};
return _ = new Map,
{

    left: C,
    right: S,
    inline: {

        walls: y.map((function (e) {

            return _.set(e.wall, e.nextPoint), e.wall
        })),
    nextPoints: _
}
}
},
getWallWrapInfo(e, o) {

    const i = (t, o, i, n) => {

        if (HSCore.Util.Wall.isArcWall(t)  ||  HSCore.Util.Wall.isArcWall(o)) return !1;
        const r = GeLib.VectorUtils.toTHREEVector3(o.from),
        a = GeLib.VectorUtils.toTHREEVector3(o.to),
        s = new THREE.Line3(r, a),
        l = n ? t.from : t.to,
        c = GeLib.VectorUtils.toTHREEVector3(l);
        if (!GeLib.LineUtils.isPointOnLine(c, s)) return !1;
        const d = this.getWallDirection(e, void 0),
        h = this.getWallDirection(o, void 0),
        u = Math.abs(d.dot(h));
        if (GeLib.MathUtils.isZero(u)) return !1;
        const g = e.width / u;
        if (GeLib.MathUtils.larger(g, o.width)) return !1;
        if (GeLib.MathUtils.nearlyEqual(e.width, o.width)) {

            if (GeLib.MathUtils.smaller(o.length, e.length)) return !1;
            if (GeLib.MathUtils.nearlyEqual(o.length, e.length)  &&  o.ID < e.ID) return !1
        }
    return !0
},
n = (e, t, o, n) => {

    if (t) {

        if (o  &&  n.from.left.walls.length > 0  ||  !o  &&  n.to.left.walls.length > 0) return !1
    } else if (o  &&  n.from.right.walls.length > 0  ||  !o  &&  n.to.right.walls.length > 0) return !1;
const r = o ? n.from : n.to,
a = r.left.walls,
s = r.inline.walls,
l = r.right.walls;
let c = [];
if (s.length > 0 ? c = s : t  &&  l.length > 0 ? c = [o ? l[l.length - 1] : l[0]] : !t  &&  a.length > 0  &&  (c = [o ? a[0] : a[a.length - 1]]), c.length  <=  0) return !1;
if (GeLib.MathUtils.smallerOrEqual(e.length, .01)) return !0;
let d = !1;
for (let t = 0; t < c.length  &&  (d = i(e, c[t], 0, o), !d); t++);
return d
};
o  ||  (o = t.WallUtil.getClassifiedNeighborWalls(e, !0));
let r = t.WallUtil._isWallSideWrappedBasic(e, o, !0, o.connectPointsMap),
a = t.WallUtil._isWallSideWrappedBasic(e, o, !1, o.connectPointsMap);
return r  &&  a  ||  (!r  &&  a ? (r = n(e, !0, !0, o), r  ||  (r = n(e, !0, !1, o))) : !a  &&  r ? (a = n(e, !1, !0, o), a  ||  (a = n(e, !1, !1, o))) : GeLib.MathUtils.smallerOrEqual(e.length, .01)  &&  (r = n(e, !0, !0, o), r  ||  (r = n(e, !0, !1, o)), a = n(e, !1, !0, o), a  ||  (a = n(e, !1, !1, o)))),
{

    isWrapped: r  &&  a,
    isLeftWrapped: r,
    isRightWrapped: a
}
},
_isWallSideWrappedBasic(e, o, i, n) {

    if (GeLib.MathUtils.smallerOrEqual(e.width, 0)) return !0;
    const r = t.WallUtil._getClosestCrossWalls(e, o, i),
    a = r.from,
    s = r.to;
    return this.isWallSideWrappedByClosestWalls(e, a, s, n)
},
isWallSideWrappedByClosestWalls(e, t, o, i) {

    const n = this.getWallLineDirection(e),
    r = (e, t, o) => {

        const i = this.unshelveredWallGeometry(e),
        r = n.clone();
        o  ||  r.negate();
        const a = this.getArcWallDirection(e, t   == =  e.from ? 0 : 1);
        t  ! ==   e.from  &&  a.negate();
        const s = a.dot(r);
        if (GeLib.MathUtils.smaller(s, 0)) return .5 * e.width * Math.abs(s);
        const l = e.center,
        c = GeLib.VectorUtils.toTHREEVector3(t),
        d = l.clone().sub(c).normalize().dot(r),
        h = c.clone().add(r.clone().multiplyScalar(e.width / 2)),
        u = new THREE.Line3(c, h);
        let g,
        p;
        GeLib.MathUtils.largerOrEqual(d, 0) ? e.clockwise ? (g = i[2], p = i[3]) : (g = i[0], p = i[1]) : e.clockwise ? (g = i[0], p = i[1]) : (g = i[2], p = i[3]);
        const f = g.arcInfo,
        m = GeLib.ArcUtils.createArcFromPoints(g, p, f.center, f.radius, f.clockwise),
        y = GeLib.ArcUtils.getArcLineIntersectionInfo(m, u);
        if (y.intersects.length  <=  0) return 0;
        let _;
        y.intersects.forEach((function (e, t) {

            e.lineParam = y.lineParams[t]
        })),
    y.intersects.sort((function (e, t) {

        return e.lineParam - t.lineParam
    }));
for (let e = 0, t = y.intersects.length; e < t; e++)
if (GeLib.MathUtils.largerOrEqual(y.intersects[e].lineParam, 0)) {

    _ = y.intersects[e];
    break
}
return _ ? _.distanceTo(c) : 0
},
a = (e, t, o) => {

    if (GeLib.MathUtils.isZero(e.length)) return 0;
    const i = t   == =  e.from ? 0 : 1,
    a = this.getWallDirection(e, i),
    l = GeLib.VectorUtils.getPerpendicularVector(a),
    c = Math.abs(l.dot(n));
    if (HSCore.Util.Wall.isArcWall(e)) return r(e, t, o);
    {

        const t = s.WallIntersectResolver.overlapAngle,
        o = Math.PI / 2 - t;
        return GeLib.MathUtils.smallerOrEqual(c, Math.cos(o)) ? 0 : .5 * e.width * Math.abs(c)
    }
},
l = (e, t) => {

    const o = GeLib.VectorUtils.toTHREEVector3(e),
    i = GeLib.VectorUtils.toTHREEVector3(t).clone().sub(o);
    return Math.abs(i.dot(n))
};
let c = 0,
d = e.length,
h = e.from,
u = e.to;
if (t  &&  i) {

    const o = i.get(t);
    o  &&  o.length > 1  &&  (h = o[o.length - 1], d  +=  l(e.from, h))
}
if (o  &&  i) {

    const t = i.get(o);
    t  &&  t.length > 1  &&  (u = t[t.length - 1], d  +=  l(e.to, u))
}
return c  +=  void 0  ! ==   t ? a(t, h, !0) : 0,
c  +=  void 0  ! ==   o ? a(o, u, !1) : 0,
GeLib.MathUtils.largerOrEqual(c, d)
},
_getClosestCrossWalls(e, t, o) {

    const i = o ? t.from.left.walls : t.from.right.walls,
    n = o ? t.to.left.walls : t.to.right.walls;
    let r,
    a;
    return i.length > 0  &&  (r = o ? i[i.length - 1] : i[0]),
    n.length > 0  &&  (a = o ? n[0] : n[n.length - 1]),
    {

        from: r,
        to: a
    }
},
getUniqueWalls: e => Array.from(new Set(e)),
getWallDirection(e, t) {

    return HSCore.Util.Wall.isArcWall(e) ? this.getArcWallDirection(e, t) : this.getWallLineDirection(e)
},
getWallLineDirection(e) {

    const t = GeLib.VectorUtils.toTHREEVector3(e.from),
    o = GeLib.VectorUtils.toTHREEVector3(e.to).clone().sub(t);
    return o.normalize(),
    o
},
getArcWallDirection(e, t) {

    const o = this.toArcCurve(e).getTangent(t);
    return new THREE.Vector3(o.x, o.y, 0)
},
toArcCurve(e) {

    if (HSCore.Util.Wall.isArcWall(e)) return this.toTHREECurve(e)
},
dirtyConnectedWalls(e, t) {

    const o = c.PointUtil.getParentWalls(e.from),
    i = c.PointUtil.getParentWalls(e.to);
    t  ||  (t = [e]);
    const n = [],
    r = e => {

        if (t.indexOf(e) < 0) {

            e.dirtyGeometry();
            const o = this.getClassifiedNeighborWalls(e, !0);
            this.getWallWrapInfo(e, o).isWrapped  &&  n.push(e),
            t.push(e)
        }
};
o.forEach((function (e) {

    r(e)
})),
i.forEach((function (e) {

    r(e)
})),
n.forEach((e => {

    this.dirtyConnectedWalls(e, t)
}))
},
getConnectedWalls(e) {

    const t = [],
    o = function (o) {

        c.PointUtil.getParentWalls(o).forEach((function (o) {

            o.id   == =  e.id  ||  t.includes(o)  ||  t.push(o)
        }))
};
return o(e.from),
o(e.to),
t
},
findConnectedWalls(e, o = !0) {

    const i = new Set;
    return this.getWallsPoints(e).forEach((e => {

        c.PointUtil.getParentWalls(e).forEach((e => {

            i.add(e)
        }))
})),
o  &&  (t.WallUtil.getWallsAssociatedToWalls(e).forEach((e => {

    i.add(e)
})), t.WallUtil.getWallsAssociatedByWalls(e).forEach((e => {

i.add(e)
}))),
Array.from(i)
},
isWallConnected: (e, t) => [e.from,
    e.to].some((e => e   == =  t.from  ||  e   == =  t.to)),
cleanUpInvalidWalls(e) {

},
updatePointsAssociationOnWalls(e, t) {

    const o = HSCore.Doc.getDocManager().associationManager;
    for (const i of e) {

        const e = t.filter((e => e.from  ! ==   i  &&  e.to  ! ==   i  &&  HSCore.Util.Wall.isPointOnWall(e, i))),
        n = e.length > 0 ? e[0] : void 0,
        r = o.getEntityByTarget(i, !1);
        n  ! ==   r  &&  (r  &&  o.removeAssociation(r.ID, i), n  &&  o.addAssociation(n, i, HSConstants.ModelClass.PointOnLineAssociation))
    }
},
cleanUpAssociations(e, o) {

    const i = t.WallUtil.getWallsPoints(e);
    i.length < 1  ||  t.WallUtil.updatePointsAssociationOnWalls(i, o)
},
_removeZeroLengthWalls(e) {

    const t = [];
    return e.forEach((e => {

        const o = GeLib.VectorUtils.toTHREEVector3(e.from),
        i = GeLib.VectorUtils.toTHREEVector3(e.to);
        GeLib.VectorUtils.isPointEqual(o, i)  &&  t.push(e)
    })),
t.forEach((e => {

    this.removeWall(e)
})),
t.length > 0
},
getAllWallsPoints(e) {

    const t = new Set;
    for (const o of e) t.add(o.from),
    t.add(o.to);
    return Array.from(t)
},
getPointAssociateWall(e) {

    const t = HSCore.Doc.getDocManager().associationManager.getEntityByTarget(e);
    if (t instanceof HSCore.Model.Wall) return t
},
splitCrossedWalls(e, t) {

    const o = this.getAllWallsPoints(t.concat(e));

    function i(e) {

        for (const t of o)
        if (l.isSamePoint(e, t, .001)) return t
    }
const r = new Map;
for (const o of e) {

    const e = [],
    i = this.toTHREECurve(o);
    for (const n of t) {

        if (o   == =  n) continue;
        if (o.from   == =  n.from  ||  o.to   == =  n.from) continue;
        if (o.from   == =  n.to  ||  o.to   == =  n.to) continue;
        const t = GeLib.VectorUtils.toTHREEVector3(n.from),
        r = GeLib.VectorUtils.toTHREEVector3(n.to),
        a = this.toTHREECurve(n);
        l.isPointOnCurve(t, i, o.width / 2)  &&  e.push(t),
        l.isPointOnCurve(r, i, o.width / 2)  &&  e.push(r);
        const s = GeLib.CurveUtils.getIntersectionInfo(i, a),
        c = s ? s.intersects.length : 0;
        for (let t = 0; t < c; t++) {

            const o = s.thisParams[t],
            i = s.thatParams[t];
            o > 0  &&  o < 1  &&  i > 0  &&  i < 1  &&  e.push(s.intersects[t])
        }
}
e.length > 0  &&  r.set(o, e)
}
let a = [];
for (const [e, t] of r) {

    const o = t.map((e => i(e)  ||  n.Vertex.create(e.x, e.y)));
    a = a.concat(e.splitByPoints(o, !1))
}
return a
},
removeWall(e) {

    const t = e.getUniqueParent();
    u.Logger.console.assert(t, "wall does not have unique parent"),
    t  &&  t.removeChild(e)
},
toTHREECurve(e) {

    let t;
    if (HSCore.Util.Wall.isArcWall(e)) {

        const o = e.center,
        i = GeLib.VectorUtils.toTHREEVector3(e.from),
        n = GeLib.VectorUtils.toTHREEVector3(e.to);
        t = GeLib.ArcUtils.createArcFromPoints(i, n, o, e.radius, e.clockwise)
    } else {

    const o = GeLib.VectorUtils.toTHREEVector3(e.from),
    i = GeLib.VectorUtils.toTHREEVector3(e.to);
    t = new THREE.Line3(o, i)
}
return t
},
isPointOnWall(e, t, o = !0) {

    const i = GeLib.VectorUtils.toTHREEVector3(t);
    o  &&  (i.z = e.from.z);
    const n = this.toTHREECurve(e);
    return l.isPointOnCurve(i, n)
},
getWallsPoints(e) {

    const t = new Set;
    for (const o of e) t.add(o.from),
    t.add(o.to);
    return Array.from(t)
},
getLayerIntersectingWalls(e) {

    if (!e) return new Set;
    const t = this.isWallConnected,
    o = l.isPolygonOverlapped,
    i = HSCore.Doc.getDocManager().geometryManager,
    n = new Map,
    r = (e, t) => {

        let o = n.get(e);
        o  ||  (o = new Set, n.set(e, o)),
        o.add(t)
    },
a = Object.values(e.walls).map((e => {

    if (e.isArcWall()) return;
    if (!e.from  ||  !e.to) return void u.Logger.console.assert(!1, `${
        e.tag
    }: invalid data!`);
const t = i.getGeometry(e),
o = t  &&  t.geometry;
if (!o  ||  o.length < 1) return;
let n = HSCore.Util.BrepBound.createFromPoints(o);
return n = n.expandMargin(l.defaultTolerance, l.defaultTolerance), {

    wall: e,
    poly: o,
    bound: n
}
})).filter((e => !!e));
for (let e = 0, i = a.length, n = i - 1; e < n; e++) {

    const n = a[e];
    for (let s = e + 1; s < i; s++) {

        const e = a[s];
        t(n.wall, e.wall)  ||  n.bound.intersects(e.bound)  &&  o(n.poly, e.poly)  &&  r(n.wall, e.wall)
    }
}
return n
},
getEdgeAssociatedWalls: (e, t) => t.filter((t => HSCore.Util.Math.isSegmentsOverlapped(t.from, t.to, e.from, e.to))),
getLoopsOverlapWalls(e, o) {

    const i = [];
    return e.forEach((e => {

        e.forEachCoEdge((e => {

            o.forEach((o => {

                if (HSCore.Util.Math.isSameLineSegment(o.from, o.to, e.from, e.to)) {

                    const e = HSCore.Geometry.Util.getWallGeometryInfoExt(o);
                    return void (e  &&  e.path  &&  e.path.length > 2  &&  i.push(e.path))
                }
            const n = HSCore.Util.Math.getOverlappedSegment(o.from, o.to, e.from, e.to);
            if (n) {

                const e = t.WallUtil.unshelveredWidthLineGeometry(n.start, n.end, o.width);
                e  &&  e.length > 2  &&  i.push(e)
            }
    }))
}))
})),
i
},
getFaceAssociatedWalls(e, t) {

    const o = e.outerLoop;
    let i = [];
    return o.forEachCoEdge((e => {

        const o = this.getEdgeAssociatedWalls(e, t);
        i = i.concat(o)
    })),
i
},
getWallsAssociatedByWalls(e) {

    if (!e  ||  !e.length) return [];
    const t = HSCore.Doc.getDocManager().associationManager,
    o = new Set;
    return e.forEach((e => {

        this._getWallsAssociatedByWall(t, e, o)
    })),
Array.from(o)
},
_getWallsAssociatedByWall(e, t, o) {

    if (o  ||  (o = new Set), !e  ||  !t) return o;
    let n = e.getEntityByTarget(t.from, !1);
    return n instanceof i.Wall  &&  o.add(n),
    n = e.getEntityByTarget(t.to, !1),
    n instanceof i.Wall  &&  o.add(n),
    o
},
getWallsAssociatedToWalls(e) {

    const t = HSCore.Doc.getDocManager().associationManager,
    o = new Set;
    for (const i of e) {

        const e = t.getAssociationEntities(i.id);
        for (const t of e) t instanceof n.Vertex  &&  c.PointUtil.getParentWalls(t).forEach((e => o.add(e)))
    }
return Array.from(o)
},
updateWallsFaces(e) {

    let t;
    for (const o of e) t = o.getUniqueParent();
    t  &&  t.roomBuilder.build()
},
_getSlabPolygon(e, t = 0) {

    if (!e.baseProfile) return [];
    const o = HSCore.Util.Slab.getUnclosedPath(e.baseProfile.toPolygon());
    if (!o) return [];
    const i = o.map((e => ({

        x: e.x,
        y: e.y
    })));
if (i.length < 3) return [];
let n = [i];
return l.isZero(t)  ||  (n = HSCore.Util.Collision.OffsetPolygon(n, t), n = n  &&  n.filter((e => e.length > 2))),
!n  ||  n.length < 1 ? [] : n.map((e => ({

    outer: e,
    holes: []
})))
},
isLeftSide(e, t) {

    if (!(e  &&  t  &&  e.from  &&  e.to)) return assert(!1, "invalid args!", "HSCore.Util"),
    !1;
    const o = GeLib.VectorUtils.toTHREEVector3(e.from),
    i = GeLib.VectorUtils.toTHREEVector3(e.to),
    n = new THREE.Vector3(t.x, t.y, 0),
    r = i.clone().sub(o),
    a = n.sub(o);
    return (new THREE.Vector3).crossVectors(r, a).z > 0
},
isValidHostForBayWindow: e => HSCore.Util.Wall.isValidWall(e),
isValidHostForCornerWindow(e) {

    if (!(e instanceof i.Wall)) return !1;
    const t = HSCore.Doc.getDocManager().geometryManager.getWallInfo(e);
    if (!t) return !1;
    const o = t.next;
    if (!o  ||  !e.isValid()  ||  !this.isValidWall(e)  ||  HSCore.Util.Wall.isArcWall(e)  ||  HSCore.Util.Wall.isArcWall(o)) return !1;
    const n = t.outerWallSide   == =  i.WallFaceType.left ? h.JointPointType.from : h.JointPointType.to;
    if (d.TgWallUtil.getPointConnectedWalls(e, n).length  >=  3) return !1;
    let r = -e.rotation;
    r < 0  &&  (r  +=  360);
    let a = -o.rotation;
    return a < 0  &&  (a  +=  360),
    0  !=  a - r
},
isArcWall: e => e instanceof HSCore.Model.Wall  &&  e.isArcWall(),
isWallWrapped(e, o = !0, i) {

    const n = t.WallUtil.getWallWrapInfo(e, i);
    return !!(o  &&  n.isLeftWrapped  ||  !o  &&  n.isRightWrapped)
},
calcWallAngle(e, o, i, n) {

    const r = o   == =  e.from ? 0 : 1,
    a = n   == =  i.from ? 0 : 1,
    s = t.WallUtil.getWallDirection(e, r),
    l = t.WallUtil.getWallDirection(i, a),
    c = s.clone();
    o  ! ==   e.from  &&  c.negate();
    const d = l.clone();
    return n  ! ==   i.from  &&  d.negate(),
    c.angleTo(d)
},
isCalculateCrossIntersection(e, o, i) {

    const n = t.WallUtil.calcWallAngle(e, o, i, o),
    r = 15 * Math.PI / 180;
    return !(!GeLib.MathUtils.smallerOrEqual(n, r)  &&  !HSCore.Util.Wall.isArcWall(e)  &&  !HSCore.Util.Wall.isArcWall(i)  &&  GeLib.MathUtils.largerOrEqual(n, Math.PI - r))
},
isOutsideWall(e) {

    if (!(e instanceof HSCore.Model.Wall)) return !1;
    const t = HSCore.Doc.getDocManager().geometryManager.getWallInfo(e);
    return !(!t  ||  !t.outerWallSide)
},
getWallsTransparentOpenings(e) {

    const t = [];
    return e.forEach((e => {

        if (e.isValid()) {

            for (const o in e.openings) {

                const i = e.openings[o];
                i instanceof HSCore.Model.Door ? (i.isOpened  ||  HSCore.Util.Opening.isTransparentDoor(i))  &&  (t.includes(i)  ||  t.push(i)) : t.includes(i)  ||  t.push(i)
            }
        e.parametricOpenings.forEach((e => {

            t.includes(e)  ||  t.push(e)
        }))
}
})),
t
},
getOtherLayerOverlapWalls(e) {

    const t = new Set,
    o = e.getUniqueParent();
    return o ? (o.getUniqueParent().forEachLayer((i => {

        i  ! ==   o  &&  i.forEachWall((o => {

            l.isSegmentsOverlapped(o.from, o.to, e.from, e.to)  &&  t.add(o)
        }))
})), t) : t
},
getWallHeightRange(e) {

    const t = e.getUniqueParent(),
    o = HSCore.Util.Layer.getAltitude(t);
    return {

        base: o,
        top: o + e.height3d
    }
},
getOpeningsOnWall(e) {

    const o = e => e.filter((e => e.isFlagOff(HSCore.Model.EntityFlagEnum.removed))),
    i = [];
    if (e  &&  e.openings)
    for (const t of o(Object.values(e.openings))) i.push(t);
    const n = t.WallUtil.getWallHeightRange(e),
    r = t.WallUtil.getOtherLayerOverlapWalls(e);
    for (const e of r)
    if (e  &&  e.openings)
    for (const t of o(Object.values(e.openings))) {

        const e = HSCore.Util.Opening.getOpeningHeightRange(t);
        l.getOverlappedRange(n.base, n.top, e.base, e.top)  &&  i.push(t)
    }
return i
},
isInteriorWall(e) {

    var t;
    return !!(null   == =  (t = e.wallInfo)  ||  void 0   == =  t ? void 0 : t.isInteriorWall)
}
};
class g {

    constructor(e, t, o) {

        this.wall = e,
        this.neighborInfo = t,
        this.option = o  ||  {
        },
    o.left = void 0   == =  o.left  ||  o.left,
    o.from = void 0   == =  o.from  ||  o.from,
    o.onlyVisible = void 0   == =  o.onlyVisible  ||  o.onlyVisible,
    o.sameHeight = void 0   == =  o.sameHeight  ||  o.sameHeight
}
_isNeighborAtPointEmpty(e) {

    return e.left.walls.length  <=  0  &&  e.inline.walls.length  <=  0  &&  e.right.walls.length  <=  0
}
_wallsInNeighborAtPoint(e) {

    const t = [];
    return t.xPushCollection(e.left.walls),
    t.xPushCollection(e.inline.walls),
    t.xPushCollection(e.right.walls),
    t
}
_getNextClosestWall(e, t, o) {

    const i = (e, t) => {

        let o = t ? e.left.walls : e.right.walls;
        return o.length  <=  0  &&  (o = e.inline.walls),
        o.length  <=  0  &&  (o = t ? e.right.walls : e.left.walls),
        o
    };
let n;
return n = e ? t ? (e => {

    const t = i(e, !0);
    return t.length > 0 ? t[t.length - 1] : void 0
})(o.from) : (e => {

const t = i(e, !0);
return t.length > 0 ? t[0] : void 0
})(o.to) : t ? (e => {

const t = i(e, !1);
return t.length > 0 ? t[0] : void 0
})(o.from) : (e => {

const t = i(e, !1);
return t.length > 0 ? t[t.length - 1] : void 0
})(o.to),
n
}
execute() {

    const e = new Set,
    t = {

        current_wall: this.wall,
        current_left: this.option.left,
        current_from: this.option.from,
        current_neighbor: this.neighborInfo
    };
return this._recursivelyImpl(t, [], e)
}
_searchNextClosestWall(e, t) {

    const o = e.current_wall,
    i = e.current_from,
    n = e.current_neighbor,
    r = i ? o.from : o.to;
    if (t.has(r)) return;
    let a;
    for (t.add(r); ;) {

        const e = i ? n.from : n.to,
        t = {

            from: this.option.from ? e : void 0,
            to: this.option.from ? void 0 : e
        };
    a = this._getNextClosestWall(this.option.left, this.option.from, t);
    break
}
return a
}
_analyzeNextWall(e, o) {

    const i = o.current_wall,
    n = o.current_left,
    r = o.current_from ? i.from : i.to,
    a = t.WallUtil.getClassifiedNeighborWalls(e, this.option.sameHeight);
    let s;
    s = this.option  &&  this.option.includeTrivialWall ? {

        isLeftWrapped: !1,
        isRightWrapped: !1,
        isWrapped: !1
    } : t.WallUtil.getWallWrapInfo(e, a);
const l = r   == =  i.from  &&  r   == =  e.to  ||  r   == =  i.to  &&  r   == =  e.from,
c = n ? l : !l;
return {

    next_neighborInfo: a,
    next_left: c,
    qualified: c  &&  !s.isLeftWrapped  ||  !c  &&  !s.isRightWrapped
}
}
_recursivelyImpl(e, o, i) {

    const n = this._searchNextClosestWall(e, i);
    if (!n) return;
    let r = e.origin_wall;
    e.current_wall   == =  this.wall  &&  (e.origin_wall = r = n);
    const a = e.current_from,
    s = a ? e.current_wall.from : e.current_wall.to,
    l = e.current_neighbor;
    let c = o.slice();
    const d = this._analyzeNextWall(n, e);
    if (c.push(s), d.qualified) return {

        originWall: r,
        replaceWall: n,
        connectPoints: c,
        checkLeftSide: d.next_left
    };
let h = d.next_neighborInfo;
const u = s  ! ==   n.from,
g = d.next_left,
p = u ? n.from : n.to,
f = u ? h.from : h.to;
let m;
if (this._isNeighborAtPointEmpty(f)) t.WallUtil.removeWallFromNeighbor(l, n, a),
i.delete(s),
c = o,
m = e;
else {

    const e = this._wallsInNeighborAtPoint(h.from),
    o = this._wallsInNeighborAtPoint(h.to),
    i = new Map;
    e.forEach((function (e) {

        i.set(e, [p])
    })),
o.forEach((function (e) {

    i.set(e, [p])
})),
h = {

    from: t.WallUtil._classifyNeighborWallsAtPoint(this.wall, this.option.from, e, i, this.option.sameHeight),
    to: t.WallUtil._classifyNeighborWallsAtPoint(this.wall, this.option.from, o, i, this.option.sameHeight)
},
m = {

    current_wall: n,
    current_left: g,
    current_from: u,
    current_neighbor: h,
    origin_wall: r
}
}
let y = this._recursivelyImpl(m, c, i);
if (y) return y;
for (; ;) {

    t.WallUtil.removeWallFromNeighbor(l, n, a);
    const r = a ? l.from : l.to;
    if (this._isNeighborAtPointEmpty(r)) break;
    if (i.delete(s), y = this._recursivelyImpl(e, o, i), y) break
}
return y
}
static splitWallFace(e, t) {

    return p.splitWallFace(e, t)
}
}
class p {

    static splitWallFace(e, t) {

        const o = p.getIntersectEntitiesAtLayer(e, t);
        p.doSplitFace(e, t, o)
    }
static getUnshelveredWallSidePath(e, t) {

    const o = e.unshelveredWallGeometry();
    if (!o) return;
    const [n,
        r,
        a,
        s] = o;
    let l;
    return t   == =  i.WallFaceType.left ? l = [n,
        r] : t   == =  i.WallFaceType.right  &&  (l = [s, a]),
    l
}
static getUnshelveredWallSideFace(e, t) {

    const o = e.unshelveredWallGeometry();
    if (!o) return;
    const [n,
        r,
        a,
        s] = o,
    c = new THREE.Vector3(n.x, n.y, 0),
    d = new THREE.Vector3(s.x, s.y, 0),
    h = new THREE.Vector3(a.x, a.y, 0),
    u = new THREE.Vector3(r.x, r.y, 0),
    g = new THREE.Vector3(n.x, n.y, e.height3d),
    p = new THREE.Vector3(s.x, s.y, e.height3d),
    f = new THREE.Vector3(a.x, a.y, e.height3d),
    m = new THREE.Vector3(r.x, r.y, e.height3d);
    let y,
    _;
    return t   == =  i.WallFaceType.right ? (y = [d, h, f, p], _ = new l.PlaneProjector((new THREE.Vector3).subVectors(h, d), (new THREE.Vector3).subVectors(p, d), d)) : t   == =  i.WallFaceType.left  &&  (y = [c, g, m, u], _ = new l.PlaneProjector((new THREE.Vector3).subVectors(c, u), (new THREE.Vector3).subVectors(g, c), c)),
    {

        wallFace: y,
        projector: _
    }
}
static getClipCandidateEntities(e, o = !1) {

    const i = [],
    n = HSCore.Doc.getDocManager().activeDocument.scene;
    return n.forEachLayer((e => {

        e.forEachFloorSlab((e => {

            i.push(e)
        }))
})),
t.WallUtil.getWallsAssociatedByWalls([e]).forEach((e => {

    o  ||  i.push(e)
})),
n.forEachLayer((o => {

    o.forEachWall((o => {

        o  ! ==   e  &&  t.WallUtil.getWallsAssociatedByWalls([o]).includes(e)  &&  i.push(o)
    }))
})),
i
}
static getIntersectClipPolygons(e, o, n, r) {

    const a = HSCore.Util.Layer.getEntityBaseHeight(e),
    s = [];
    return n.forEach((e => {

        if (e instanceof HSCore.Model.Slab) {

            const i = e,
            n = HSCore.Util.Layer.getEntityBaseHeight(i) - a,
            c = n - i.thickness,
            d = t.WallUtil._getSlabPolygon(i),
            h = HSCore.Util.Collision.ClipFaces([{

                    outer: o,
                    holes: []
                }], d, {

            closed: !1,
            operation: HSCore.Util.Collision.ClipType.inter
        })  ||  [],
    u = [];
    h.forEach((e => {

        const t = e.outer;
        if (2  ! ==   t.length) return;
        const o = t[0],
        i = t[1];
        if (l.isSamePoint(o, i)) return;
        const a = [{

                x: o.x,
                y: o.y,
                z: n
            }, {

            x: i.x,
            y: i.y,
            z: n
        }, {

        x: i.x,
        y: i.y,
        z: c
    }, {

    x: o.x,
    y: o.y,
    z: c
}].map((e => r.to2D(e)));
u.push(a)
}));
const g = [];
Object.values(i.openings).filter((e => e.isFlagOff(HSCore.Model.EntityFlagEnum.hidden))).forEach((e => {

    let t = c;
    HSCore.Util.Content.isNiche(e)  &&  e.thickness < i.thickness  &&  (t = n - e.thickness);
    const a = ((e, t = 0) => {

        let o = e.baseProfile.toPolygon().map((t => {

            const o = e.XScale,
            i = e.YScale;
            return t.x  *=  o, t.y  *=  i, {

                x: t.x + e.x,
                y: t.y + e.y
            }
    }));
if (t) {

    const e = HSCore.Util.Collision.OffsetPolygon([o], t);
    e  &&  e.length > 0  &&  (o = e[0])
}
return o
})(e, .001),
s = {

    outer: a,
    holes: []
};
(HSCore.Util.Collision.ClipFaces([{

        outer: o,
        holes: []
    }], [s], {

closed: !1,
operation: HSCore.Util.Collision.ClipType.inter
})  ||  []).forEach((e => {

const o = e.outer;
if (2  ! ==   o.length) return;
const i = o[0],
a = o[1];
if (l.isSamePoint(i, a)) return;
const s = [{

        x: i.x,
        y: i.y,
        z: n
    }, {

    x: a.x,
    y: a.y,
    z: n
}, {

x: a.x,
y: a.y,
z: t
}, {

x: i.x,
y: i.y,
z: t
}].map((e => r.to2D(e)));
g.push(s)
}))
})), (HSCore.Util.Collision.ClipPolygon(u, g, {

operation: HSCore.Util.Collision.ClipType.diff
})  ||  []).forEach((t => {

s.push({

    entity: e,
    clipPolygon: t
})
}))
} else if (e instanceof i.Wall) {

const t = e,
i = HSCore.Util.Layer.getEntityBaseHeight(t) - a,
n = i + t.height3d,
l = HSCore.Util.Wall.unshelveredWallGeometry(t);
if (!l) return;
const c = HSCore.Util.Collision.ClipPolygon([o], [l], {

    closed: !1,
    operation: HSCore.Util.Collision.ClipType.inter
});
if (!c  ||  c.length < 1) return;
const d = c[0];
if (2   == =  d.length) {

    const t = d[0],
    o = d[1],
    a = [{

            x: t.x,
            y: t.y,
            z: n
        }, {

        x: o.x,
        y: o.y,
        z: n
    }, {

    x: o.x,
    y: o.y,
    z: i
}, {

x: t.x,
y: t.y,
z: i
}].map((e => r.to2D(e)));
s.push({

    entity: e,
    clipPolygon: a
})
}
}
})),
s
}
static getIntersectEntitiesAtLayer(e, o) {

    const i = e.getUniqueParent();
    if (!i) return [];
    const n = p.getUnshelveredWallSidePath(e, o);
    if (!n) return [];
    const r = [];
    return Object.values(i.floorSlabs).forEach((e => {

        const o = t.WallUtil._getSlabPolygon(e, .001);
        if (!o) return;
        const i = -e.thickness,
        a = HSCore.Util.Collision.ClipPolygon([n], [o], {

            closed: !1,
            operation: HSCore.Util.Collision.ClipType.inter
        });
    a  &&  a.forEach((t => {

        if (2   == =  t.length) {

            const o = t[0],
            n = t[1],
            a = {

                x: o.x,
                y: o.y,
                z: 0
            },
        s = {

            x: n.x,
            y: n.y,
            z: 0
        },
    l = {

        x: o.x,
        y: o.y,
        z: i
    },
c = {

    x: n.x,
    y: n.y,
    z: i
};
r.push({

    entity: e,
    clipPolygon: [a, s, c, l],
    splitPath: [a, s]
})
}
}))
})),
t.WallUtil.getWallsAssociatedToWalls([e]).forEach((e => {

    const t = HSCore.Util.Wall.unshelveredWallGeometry(e);
    if (!t) return;
    const o = e.height3d,
    i = HSCore.Util.Collision.ClipPolygon([n], [t], {

        closed: !1,
        operation: HSCore.Util.Collision.ClipType.inter
    });
if (i  &&  i.length > 0) {

    const t = i[0];
    if (2   == =  t.length) {

        const i = t[0],
        n = t[1],
        a = {

            x: (i.x + n.x) / 2,
            y: (i.y + n.y) / 2
        };
    r.push({

        entity: e,
        splitPath: [{

                x: a.x,
                y: a.y,
                z: 0
            }, {

            x: a.x,
            y: a.y,
            z: o
        }]
})
}
}
})),
r
}
static doSplitFace(e, t, o) {

    if (!e.getFaces(t)) return;
    const n = p.getUnshelveredWallSideFace(e, t);
    if (!n) return;
    const {

        wallFace: s,
        projector: l
    } = n;
if (!s  ||  !l) return;
const c = s.map((e => l.to2D(e))),
d = [];
o.forEach((e => {

    const t = e.splitPath.map((e => l.to2D(e)));
    let o, n = 0;
    e.entity instanceof i.Wall ? (o = e.entity, n = e.entity.width, d.push({

        entity: o,
        path: t,
        width: n
    })) : e.entity instanceof HSCore.Model.Slab  &&  (o = e.entity, n = e.entity.thickness)
}));
const h = new a.LoopUtil.Arrangement;
h.insertPath(c, !0, void 0),
d.forEach((e => {

    h.insertPath(e.path, !1, {

        relateEnt: e.entity
    })
}));
const g = Object.values(e.getFaces(t)),
f = h.getRegions();
u.Logger.console.assert(f.length > 0, "get no regions");
const m = new Map;

function y(e, t) {

    const o = e ? e.getLoopVertices() : void 0;
    if (o  &&  o.length   == =  t.length) {

        for (let e = 0; e < o.length; e++) {

            const i = t[e];
            o[e].set(i.x, i.y, i.z)
        }
    return e
}
return a.LoopUtil.createModelLoop(t)
}

function _(e, t) {

    const o = t.outer.map((e => l.to3D(e)));
    e.outerLoop = y(e.outerLoop, o);
    const i = {
    };
t.holes.map(((t, o) => {

    const n = t.map((e => l.to3D(e))),
    r = y(e.innerLoops[o], n);
    i[r.id] = r
})),
e.innerLoops = i
}

function C(e) {

    const t = e.outer.map((e => l.to3D(e))),
    o = a.LoopUtil.createModelLoop(t),
    i = e.holes.map((e => {

        const t = e.map((e => l.to3D(e)));
        return a.LoopUtil.createModelLoop(t)
    }));
return r.Face.create(i, o, HSConstants.Constants.DEFAULT_WALL_INNER_MATERIAL)
}
f.forEach((e => {

    const t = function (e, t) {

        if (t.length > 0) return t[0]
    }(0, g);
if (t) {

    const e = g.indexOf(t);
    e  >=  0  &&  g.splice(e, 1)
}
m.set(e, t)
}));
const S = [];
for (let [e, t] of m) t ? _(t, e) : t = C(e),
S.push(t);
u.Logger.console.assert(S.length > 0, "no wall face created"),
e.setFaces(t, S)
}
}
t.WallFaceSplitter = p
}
