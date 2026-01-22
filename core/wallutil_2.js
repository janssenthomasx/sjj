/**
 * Module: WallUtil
 * Original ID: 93099
 * Exports: WallFaceSplitter, WallUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallFaceSplitter = t.WallUtil = void 0;
const i = o(44029),
n = o(17135),
r = o(59145),
a = o(33037),
s = o(20926),
l = o(43874),
c = o(16574),
d = o(17683),
h = o(62697),
u = o(46385),
g = o(21770),
p = o(59991),
f = o(41861),
m = 15 * Math.PI / 180;
t.WallUtil = {

    unshelveredWallGeometry: e => t.WallUtil.isArcWall(e) ? t.WallUtil._unshelveredArcWallGeometry(e) : t.WallUtil._unshelveredLineWallGeometry(e),
    _unshelveredLineWallGeometry(e) {

        const t = e.width;
        if (GeLib.MathUtils.smallerOrEqual(t, 0)) return;
        const o = e.direction;
        if (!o) return void assert(!1, "We got unwanted wall, please check!!", "HSCore.Verify.Error");
        if (assert(!isNaN(o.x), `invalid wallDir.x ${
            o.x
        }`, "HSCore.Verify.Error"), isNaN(o.x)) return;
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
if (o  ||  (o = [], a.PointUtil.getParentWalls(t).forEach((e => {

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
assert(s > 1, `invalid len: ${
    s
}`, "HSCore.Verify.Error"),
n.push(i[0], i[s - 1])
}
const r = n[0],
s = n[1];
return r  &&  (i.left = r.wall, i.leftAngle = r.angle),
s  &&  (i.right = s.wall, i.rightAngle = s.angle),
i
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
getNextNoneTrivalWall: (e, o, i, n, r, a) => (f.Logger.console.error("use getNextNoneTrivialWall instead."), t.WallUtil.getNextNoneTrivialWall(e, o, i, n, r, a)),
getNextNoneTrivialWall: (e, t, o, i, n, r) => new y(e, i, {

    left: t,
    from: o,
    onlyVisible: n,
    sameHeight: r
}).execute(),
_classifyNeighborWallsAtPoint(e, t, o, i, n) {

    const r = t ? e.from : e.to;
    let s = void 0  ! ==   o ? o.slice() : void 0;
    s  ||  (s = a.PointUtil.getParentWalls(r)),
    s = s.filter((function (t) {

        return !(t   == =  e  ||  GeLib.MathUtils.isZero(t.length)  ||  n  &&  !GeLib.MathUtils.nearlyEqual(t.height3d, e.height3d))
    }));
const l = e => {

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
c = s.map((e => l(e))),
d = t ? 0 : 1,
h = this.getWallDirection(e, d),
u = [],
g = [],
p = [];
c.forEach((function (e) {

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

    const i = (o, i, n, r) => {

        if (t.WallUtil.isArcWall(o)  ||  t.WallUtil.isArcWall(i)) return !1;
        const a = GeLib.VectorUtils.toTHREEVector3(i.from),
        s = GeLib.VectorUtils.toTHREEVector3(i.to),
        l = new THREE.Line3(a, s),
        c = r ? o.from : o.to,
        d = GeLib.VectorUtils.toTHREEVector3(c);
        if (!GeLib.LineUtils.isPointOnLine(d, l)) return !1;
        const h = this.getWallDirection(e, void 0),
        u = this.getWallDirection(i, void 0),
        g = Math.abs(h.dot(u));
        if (GeLib.MathUtils.isZero(g)) return !1;
        const p = e.width / g;
        if (GeLib.MathUtils.larger(p, i.width)) return !1;
        if (GeLib.MathUtils.nearlyEqual(e.width, i.width)) {

            if (GeLib.MathUtils.smaller(i.length, e.length)) return !1;
            if (GeLib.MathUtils.nearlyEqual(i.length, e.length)  &&  i.ID < e.ID) return !1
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
isWallSideWrappedByClosestWalls(e, o, i, n) {

    const r = this.getWallLineDirection(e),
    a = (e, t, o) => {

        const i = this.unshelveredWallGeometry(e),
        n = r.clone();
        o  ||  n.negate();
        const a = this.getArcWallDirection(e, t   == =  e.from ? 0 : 1);
        t  ! ==   e.from  &&  a.negate();
        const s = a.dot(n);
        if (GeLib.MathUtils.smaller(s, 0)) return .5 * e.width * Math.abs(s);
        const l = e.center,
        c = GeLib.VectorUtils.toTHREEVector3(t),
        d = l.clone().sub(c).normalize().dot(n),
        h = c.clone().add(n.clone().multiplyScalar(e.width / 2)),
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
s = (e, o, i) => {

    if (GeLib.MathUtils.isZero(e.length)) return 0;
    const n = o   == =  e.from ? 0 : 1,
    s = this.getWallDirection(e, n),
    l = GeLib.VectorUtils.getPerpendicularVector(s),
    c = Math.abs(l.dot(r));
    if (t.WallUtil.isArcWall(e)) return a(e, o, i);
    {

        const t = m,
        o = Math.PI / 2 - t;
        return GeLib.MathUtils.smallerOrEqual(c, Math.cos(o)) ? 0 : .5 * e.width * Math.abs(c)
    }
},
l = (e, t) => {

    const o = GeLib.VectorUtils.toTHREEVector3(e),
    i = GeLib.VectorUtils.toTHREEVector3(t).clone().sub(o);
    return Math.abs(i.dot(r))
};
let c = 0,
d = e.length,
h = e.from,
u = e.to;
if (o  &&  n) {

    const t = n.get(o);
    t  &&  t.length > 1  &&  (h = t[t.length - 1], d  +=  l(e.from, h))
}
if (i  &&  n) {

    const t = n.get(i);
    t  &&  t.length > 1  &&  (u = t[t.length - 1], d  +=  l(e.to, u))
}
return c  +=  void 0  ! ==   o ? s(o, h, !0) : 0,
c  +=  void 0  ! ==   i ? s(i, u, !1) : 0,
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
getWallDirection(e, o) {

    return t.WallUtil.isArcWall(e) ? this.getArcWallDirection(e, o) : this.getWallLineDirection(e)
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

    if (t.WallUtil.isArcWall(e)) return this.toTHREECurve(e)
},
dirtyConnectedWalls(e, t) {

    const o = a.PointUtil.getParentWalls(e.from),
    i = a.PointUtil.getParentWalls(e.to);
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
findConnectedWalls(e, o = !0) {

    const i = new Set;
    return this.getWallsPoints(e).forEach((e => {

        a.PointUtil.getParentWalls(e).forEach((e => {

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
getAllWallsPoints(e) {

    const t = new Set;
    for (const o of e) t.add(o.from),
    t.add(o.to);
    return Array.from(t)
},
toTHREECurve(e) {

    let o;
    if (t.WallUtil.isArcWall(e)) {

        const t = e.curve.center,
        i = GeLib.VectorUtils.toTHREEVector3(e.from),
        n = GeLib.VectorUtils.toTHREEVector3(e.to);
        o = GeLib.ArcUtils.createArcFromPoints(i, n, t, e.radius, e.clockwise)
    } else {

    const t = GeLib.VectorUtils.toTHREEVector3(e.from),
    i = GeLib.VectorUtils.toTHREEVector3(e.to);
    o = new THREE.Line3(t, i)
}
return o
},
getWallsPoints(e) {

    const t = new Set;
    for (const o of e) t.add(o.from),
    t.add(o.to);
    return Array.from(t)
},
getEdgeAssociatedWalls: (e, t) => t.filter((t => HSCore.Util.Math.isSegmentsOverlapped(t.from, t.to, e.from, e.to))),
getLoopsOverlapWalls(e, o) {

    const i = [];
    return e.forEach((e => {

        e.forEachCoEdge((e => {

            o.forEach((o => {

                if (HSCore.Util.Math.isSameLineSegment(o.from, o.to, e.from, e.to)) {

                    const e = p.Util.getWallGeometryInfoExt(o);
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
getWallsAssociatedByWalls(e) {

    if (!e  ||  !e.length) return [];
    const t = s.AssociationManager.instance(),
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

    const t = s.AssociationManager.instance(),
    o = new Set;
    for (const i of e) {

        const e = t.getAssociationEntities(i.id);
        for (const t of e) t instanceof n.Vertex  &&  a.PointUtil.getParentWalls(t).forEach((e => o.add(e)))
    }
return Array.from(o)
},
isArcWall: e => e instanceof i.Wall  &&  e.isArcWall(),
_getSlabPolygon(e, t = 0) {

    if (!e.baseProfile) return [];
    const o = d.SlabUtil.getUnclosedPath(e.baseProfile.toPolygon());
    if (!o) return [];
    const i = o.map((e => ({

        x: e.x,
        y: e.y
    })));
if (i.length < 3) return [];
let n = [i];
return r.isZero(t)  ||  (n = HSCore.Util.Collision.OffsetPolygon(n, t), n = n  &&  n.filter((e => e.length > 2))),
!n  ||  n.length < 1 ? [] : n.map((e => ({

    outer: e,
    holes: []
})))
},
getLayerIntersectingWalls(e) {

    if (!e) return new Set;
    const t = this.isWallConnected,
    o = r.isPolygonOverlapped,
    i = new Map,
    n = (e, t) => {

        let o = i.get(e);
        o  ||  (o = new Set, i.set(e, o)),
        o.add(t)
    },
a = Object.values(e.walls).map((e => {

    if (e.isArcWall()) return;
    if (!e.from  ||  !e.to) return void f.Logger.console.assert(!1, `${
        e.tag
    }: invalid data!`);
const t = l.DocManager.instance().geometries.get(e.id),
o = t  &&  t.geometry;
if (!o  ||  o.length < 1) return;
let i = HSCore.Util.BrepBound.createFromPoints(o);
return i = i.expandMargin(r.defaultTolerance, r.defaultTolerance), {

    wall: e,
    poly: o,
    bound: i
}
})).filter((e => !!e));
for (let e = 0, i = a.length, r = i - 1; e < r; e++) {

    const r = a[e];
    for (let s = e + 1; s < i; s++) {

        const e = a[s];
        t(r.wall, e.wall)  ||  r.bound.intersects(e.bound)  &&  o(r.poly, e.poly)  &&  n(r.wall, e.wall)
    }
}
return i
},
getWallInfo(e) {

    const t = e.getUniqueParent(),
    o = h.LoopUtil.getLayerWallLoops(t);
    return this._getWallSideInfo(e, o)
},
_getWallSideInfo(e, t) {

    const o = {

        reversed: !1,
        outerWallSide: void 0,
        isPartialOuterWall: !1
    };
let n,
r;
const a = t.getRootLoops();
for (const t of a) {

    const o = t.loopEdges;
    if (n = o.find((t => e.id   == =  t.edgeID)), n) {

        r = o.filter((t => e.id   == =  t.edgeID));
        break
    }
}
if (!n) return o;
GeLib.VectorUtils.isSameDirection(n.direction, e.direction) ? (o.reversed = !0, o.outerWallSide = i.WallFaceType.left) : o.outerWallSide = i.WallFaceType.right;
const s = HSCore.Util.Math.getDistance,
l = r.reduce(((e, t) => e + s(t.from, t.to)), 0),
c = s(e.from, e.to);
return o.isPartialOuterWall = GeLib.MathUtils.smaller(l, c),
o
},
findNearestWallFaces(e, t, o) {

    if (!(e  &&  e.from  &&  e.to  &&  e.from.verify()  &&  e.to.verify())) return;
    let n = Object.values(e.getFaces(i.WallFaceType.left));
    n = n.concat(Object.values(e.getFaces(i.WallFaceType.right)));
    const a = [];
    return n.forEach((i => {

        const n = function (t) {

            const o = l.DocManager.instance().wallProviderMap.get(e.id);
            let i = null  ==  o ? void 0 : o.getFacePath(t);
            if (i  &&  0  ! ==   i.length  ||  (i = t.getOuterLoopPolygon()), !i) return;
            const n = i[0],
            r = i.find((e => e.x  ! ==   n.x  ||  e.y  ! ==   n.y));
            return r ? new THREE.Line3(GeLib.VectorUtils.toTHREEVector3({

                x: n.x,
                y: n.y,
                z: 0
            }), GeLib.VectorUtils.toTHREEVector3({

            x: r.x,
            y: r.y,
            z: 0
        })) : void 0
}(i);
if (!n) return;
const s = r.getPerpendicularIntersect(t, n.start, n.end);
HSCore.Util.Math.isPointOnLineSegment(s, n.start, n.end)  &&  (o  &&  !HSCore.Util.Math.isPointOnPolygon(s, o)  ||  a.push(i))
})),
a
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
    return !(!GeLib.MathUtils.smallerOrEqual(n, r)  &&  !t.WallUtil.isArcWall(e)  &&  !t.WallUtil.isArcWall(i)  &&  GeLib.MathUtils.largerOrEqual(n, Math.PI - r))
}
};
class y {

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
}
t.WallFaceSplitter = class {

    static getClipCandidateEntities(e, o = !1) {

        const i = [],
        n = l.DocManager.instance();
        return n.scene.forEachLayer((e => {

            e.forEachFloorSlab((e => {

                i.push(e)
            }))
    })),
t.WallUtil.getWallsAssociatedByWalls([e]).forEach((e => {

    o  ||  i.push(e)
})),
n.scene.forEachLayer((o => {

    o.forEachWall((o => {

        o  ! ==   e  &&  t.WallUtil.getWallsAssociatedByWalls([o]).includes(e)  &&  i.push(o)
    }))
})),
i
}
static getIntersectClipPolygons(e, o, n, a) {

    const s = c.LayerUtil.getEntityBaseHeight(e),
    l = [];
    return n.forEach((e => {

        if (e instanceof u.Slab) {

            const i = e,
            n = c.LayerUtil.getEntityBaseHeight(i) - s,
            d = n - i.thickness,
            h = t.WallUtil._getSlabPolygon(i),
            u = HSCore.Util.Collision.ClipFaces([{

                    outer: o,
                    holes: []
                }], h, {

            closed: !1,
            operation: HSCore.Util.Collision.ClipType.inter
        })  ||  [],
    p = [];
    u.forEach((e => {

        const t = e.outer;
        if (2  ! ==   t.length) return;
        const o = t[0],
        i = t[1];
        if (r.isSamePoint(o, i)) return;
        const s = [{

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
        z: d
    }, {

    x: o.x,
    y: o.y,
    z: d
}].map((e => a.to2D(e)));
p.push(s)
}));
const f = [];
Object.values(i.openings).filter((e => e.isFlagOff(HSCore.Model.EntityFlagEnum.hidden))).forEach((e => {

    let t = d;
    g.ContentUtil.isNiche(e)  &&  e.thickness < i.thickness  &&  (t = n - e.thickness);
    const s = ((e, t = 0) => {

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
l = {

    outer: s,
    holes: []
};
(HSCore.Util.Collision.ClipFaces([{

        outer: o,
        holes: []
    }], [l], {

closed: !1,
operation: HSCore.Util.Collision.ClipType.inter
})  ||  []).forEach((e => {

const o = e.outer;
if (2  ! ==   o.length) return;
const i = o[0],
s = o[1];
if (r.isSamePoint(i, s)) return;
const l = [{

        x: i.x,
        y: i.y,
        z: n
    }, {

    x: s.x,
    y: s.y,
    z: n
}, {

x: s.x,
y: s.y,
z: t
}, {

x: i.x,
y: i.y,
z: t
}].map((e => a.to2D(e)));
f.push(l)
}))
})), (HSCore.Util.Collision.ClipPolygon(p, f, {

operation: HSCore.Util.Collision.ClipType.diff
})  ||  []).forEach((t => {

l.push({

    entity: e,
    clipPolygon: t
})
}))
} else if (e instanceof i.Wall) {

const i = e,
n = c.LayerUtil.getEntityBaseHeight(i) - s,
r = n + i.height3d,
d = t.WallUtil.unshelveredWallGeometry(i);
if (!d) return;
const h = HSCore.Util.Collision.ClipPolygon([o], [d], {

    closed: !1,
    operation: HSCore.Util.Collision.ClipType.inter
});
if (!h  ||  h.length < 1) return;
const u = h[0];
if (2   == =  u.length) {

    const t = u[0],
    o = u[1],
    i = [{

            x: t.x,
            y: t.y,
            z: r
        }, {

        x: o.x,
        y: o.y,
        z: r
    }, {

    x: o.x,
    y: o.y,
    z: n
}, {

x: t.x,
y: t.y,
z: n
}].map((e => a.to2D(e)));
l.push({

    entity: e,
    clipPolygon: i
})
}
}
})),
l
}
}
}
