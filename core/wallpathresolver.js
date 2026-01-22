/**
 * Module: WallPathResolver
 * Original ID: 2024
 * Exports: WallPathResolver
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallPathResolver = void 0;
const i = o(76233);
class n {

    constructor(e, t, o, n, r, a) {

        this._firstWalls = e ? i.WallUtil.getUniqueWalls(e) : [],
        this._lastWalls = t ? i.WallUtil.getUniqueWalls(t) : [],
        this._path = o,
        this._width = n,
        this.excludeWalls = r,
        this.layer = a
    }
execute(e) {

    this._refineStartEndPoints();
    const t = this._preprocessPaths(),
    o = [];
    return t.forEach((e => {

        const t = this._resolvePath(e);
        t  &&  o.push(t)
    }), this),
o
}
_refineStartEndPoints() {

    const e = this._path.map((function (e) {

        const t = GeLib.VectorUtils.toTHREEVector3(e);
        return t.arcInfo = e.arcInfo, t
    })),
t = this._createFirstAndLastCurves(e),
o = t.firstCurve,
i = t.lastCurve,
r = n._getNearestIntersectInfo(o, this._firstWalls, !1);
if (r.nearestCurve) {

    const e = r.nearestCurve.intersectInfo.intersect;
    e.arcInfo = this._path[0].arcInfo,
    this._path[0] = e
}
const a = n._getNearestIntersectInfo(i, this._lastWalls, !0);
if (a.nearestCurve) {

    const e = a.nearestCurve.intersectInfo.intersect;
    e.arcInfo = this._path[this._path.length - 1].arcInfo,
    this._path[this._path.length - 1] = e
}
}
_createFirstAndLastCurves(e) {

    const t = e[0],
    o = e[1],
    i = e[0].arcInfo,
    n = e[e.length - 1],
    r = e[e.length - 2];
    let a;
    return e[e.length - 2].arcInfo  &&  (a = Object.assign({
    }, e[e.length - 2].arcInfo), a.clockwise = !a.clockwise),
{

    firstCurve: this._createCurve(t, o, i),
    lastCurve: this._createCurve(n, r, a)
}
}
_resolvePath(e) {

    const t = [];
    t.push(e[0]);
    for (let o = 1; o < e.length; o++) GeLib.VectorUtils.isPointEqual(t[t.length - 1].intersect, e[o].intersect)  ||  t.push(e[o]);
    if (t.length < 2) return;
    const o = t.map((function (e) {

        return e.intersect.arcInfo = e.arcInfo, e.intersect
    })),
i = this._createFirstAndLastCurves(o),
r = i.firstCurve,
a = i.lastCurve,
s = o.slice(),
l = n._solveIntersectPoint(t[0].walls, r, this._width, this.excludeWalls, !0),
c = n._solveIntersectPoint(t[e.length - 1].walls, a, this._width, this.excludeWalls, !1);
return GeLib.VectorUtils.isPointEqual(l.thisIntersect, c.thisIntersect) ? void 0 : {

    path: s,
    firstSegWidth: n._updatePath(s, l, !0),
    lastSegWidth: n._updatePath(s, c, !1),
    firstConnectWall: l.connectWall,
    lastConnectWall: c.connectWall
}
}
_preprocessPaths() {

    const e = [];
    this.layer.forEachWall((t => {

        this.excludeWalls.includes(t)  ||  e.push(t)
    }));
const t = i.WallUtil.getUniqueWalls(e),
o = new Set;
t.forEach((function (e) {

    o.add(e.from), o.add(e.to)
}));
const n = Array.from(o),
r = this._getWallCurves(t),
a = r.wallLines,
s = r.wallArcs,
l = new GeLib.NearestLineSearcher;
l.build(a);
const c = [],
d = this._path.map((function (e) {

    return GeLib.VectorUtils.toTHREEVector3(e)
})),
h = this._path.length;
let u = 0,
g = [];
for (; u < h - 1;) {

    const e = d[u],
    t = d[u + 1],
    o = this._path[u].arcInfo,
    i = this._createCurve(e, t, o),
    r = this._breakPathSegment(i, l, s, n, o);
    this._refineBreakInfos(r),
    r.length  <=  0 ? (r.push({

        param: 0,
        intersect: e,
        walls: 0  ==  u ? this._firstWalls : [],
        arcInfo: o
    }), r.push({

    param: 1,
    intersect: t,
    walls: u  ==  h - 2 ? this._lastWalls : []
})) : (0  ==  u ? this._mergeBreakInfosAtStart(r, e, o) : GeLib.MathUtils.isZero(r[0].param, .001)  ||  r.splice(0, 0, {

param: 0,
intersect: e,
walls: [],
arcInfo: o
}), u  ==  h - 2 ? this._mergeBreakInfosAtEnd(r, t) : GeLib.MathUtils.nearlyEqual(r[r.length - 1].param, 1, .001)  ||  r.push({

param: 1,
intersect: t,
walls: []
}));
for (let e = 0, t = r.length; e < t; e++) {

    const o = r[e];
    o.breakWithPrev ? (g.length > 1  &&  c.push(g.slice()), g = [o]) : (g.push(o), (o.walls.length > 0  ||  e  ==  t - 1  &&  u  ==  h - 2)  &&  g.length > 1  &&  (c.push(g.slice()), g = [o]))
}
u++
}
return c
}
_refineBreakInfos(e) {

    if (!e  ||  e.length  <=  0) return;
    const t = e[0].walls.slice();
    let o = 0;
    for (let i = 0, n = e.length; i < n; i++) {

        if (e[i].breakWithNext) {

            o = i - 1;
            break
        }
    const n = e[i].walls;
    if (!n.some((function (e) {

        return t.includes(e)
    }))) break;
o = i,
n.forEach((function (e) {

    t.includes(e)  ||  t.push(e)
}))
}
if (o > 0  &&  (e.splice(0, o), e[0].walls = t), e.length  <=  1) return;
const i = e.length,
n = e[i - 1].walls.slice();
let r = i - 1;
for (let t = i - 1; t  >=  0; t--) {

    if (e[t].breakWithPrev) {

        r = t + 1;
        break
    }
const o = e[t].walls;
if (!o.some((function (e) {

    return n.includes(e)
}))) break;
r = t,
o.forEach((function (e) {

    n.includes(e)  ||  n.push(e)
}))
}
r < i - 1  &&  (e.splice(r + 1, i - r), e[r].walls = n)
}
_mergeBreakInfosAtStart(e, t, o) {

    if (this._firstWalls.length  <=  0) {

        const i = t.distanceTo(e[0].intersect);
        let n = this._width / 2;
        return e[0].walls.length > 0  &&  (n = Number.MAX_VALUE, e[0].walls.forEach((function (e) {

            const t = e.width / 2;
            t < n  &&  (n = t)
        }))),
    void (GeLib.MathUtils.larger(i, n, .001)  &&  e.splice(0, 0, {

        param: 0,
        intersect: t,
        walls: [],
        arcInfo: o
    }))
}
let i = e.length - 1;
for (; i  >=  0;) {

    const t = e[i];
    if (t.walls.some((e => this._firstWalls.includes(e)), this)  &&  !t.breakWithPrev) break;
    i--
}
if (i  >=  0) {

    const t = [];
    for (let o = 0; o  <=  i; o++) {

        const i = e[o];
        for (let e = 0, o = i.walls.length; e < o; e++) t.includes(i.walls[e])  ||  t.push(i.walls[e])
    }
const o = e[i].breakWithNext;
e.splice(0, i),
e[0].walls = t,
e[0].breakWithNext = o
} else {

const i = e[0].intersect.distanceTo(t);
GeLib.MathUtils.smaller(i, this._width / 2) ? this._firstWalls.forEach((function (t) {

    e[0].walls.includes(t)  ||  e[0].walls.push(t)
})) : e.splice(0, 0, {

param: 0,
intersect: t,
walls: this._firstWalls,
arcInfo: o
})
}
}
_mergeBreakInfosAtEnd(e, t) {

    const o = e.length;
    if (this._lastWalls.length  <=  0) {

        const i = t.distanceTo(e[o - 1].intersect);
        let n = this._width / 2;
        return e[o - 1].walls.length > 0  &&  (n = Number.MAX_VALUE, e[o - 1].walls.forEach((function (e) {

            const t = e.width / 2;
            t < n  &&  (n = t)
        }))),
    void (GeLib.MathUtils.larger(i, n, .001)  &&  e.push({

        param: 1,
        intersect: t,
        walls: []
    }))
}
let i = 0;
for (; i < o;) {

    const t = e[i];
    if (t.walls.some((e => this._lastWalls.includes(e)))  &&  !t.breakWithNext) break;
    i++
}
if (i < o) {

    const t = [];
    for (let n = i; n < o; n++) {

        const o = e[n];
        for (let e = 0, i = o.walls.length; e < i; e++) t.includes(o.walls[e])  ||  t.push(o.walls[e])
    }
const n = e[i].breakWithPrev;
e.splice(i, o - i - 1),
e[i].walls = t,
e[i].breakWithPrev = n
} else {

const i = e[o - 1],
n = i.intersect.distanceTo(t);
GeLib.MathUtils.smaller(n, this._width / 2) ? this._lastWalls.forEach((function (e) {

    i.walls.includes(e)  ||  i.walls.push(e)
})) : e.push({

param: 1,
intersect: t,
walls: this._lastWalls
})
}
}
_getWallCurves(e) {

    const t = [],
    o = [];
    return e.forEach((function (e) {

        if (HSCore.Util.Wall.isArcWall(e)) {

            const t = i.WallUtil.toArcCurve(e);
            t.wall = e, o.push(t)
        } else t.push({

        start: e.from,
        end: e.to,
        wall: e
    })
})),
{

    wallLines: t,
    wallArcs: o
}
}
_breakPathSegment(e, t, o, i, n) {

    const r = this._getIntersectedPointInfos(e, i, n);
    let a = [];
    r.forEach((function (e) {

        a = a.concat(e.walls)
    }));
const s = this._getIntersectedLineWallInfos(e, t, a, n),
l = this._getIntersectedArcWallInfos(e, o, a, n);
let c = [];
c = c.concat(r),
c = c.concat(s),
c = c.concat(l),
c.sort((function (e, t) {

    return e.param - t.param
}));
const d = [];
let h = 0;
const u = c.length;
for (; h < u;) {

    const e = c[h];
    d.push(e);
    let t = h + 1;
    if (e.breakWithNext) {

        let e = h + 1;
        for (; e < u;) {

            if (c[e].breakWithPrev) {

                t = e;
                break
            }
        e++
    }
}
h = t
}
return d
}
_getIntersectedPointInfos(e, t, o) {

    const i = this._width,
    n = [];
    return t.forEach((function (t) {

        const r = GeLib.VectorUtils.toTHREEVector3(t);
        let a;
        a = e instanceof THREE.Line3 ? function (e, t) {

            const o = e.closestPointToPoint(t);
            if (!o) return;
            const n = o.distanceTo(t);
            if (GeLib.MathUtils.larger(n, i / 2)) return;
            const r = e.closestPointToPointParameter(o);
            return GeLib.MathUtils.isInRange(r, 0, 1) ? {

                param: r,
                intersect: o
            } : void 0
    }(e, r) : function (e, t) {

    const n = GeLib.ArcUtils.getClosestPointToPoint(t, e);
    if (!n) return;
    const r = n.distanceTo(t);
    if (GeLib.MathUtils.larger(r, i / 2)) return;
    const a = GeLib.ArcUtils.getParameter(e, n);
    return GeLib.MathUtils.isInRange(a, 0, 1) ? {

        param: a,
        intersect: n,
        arcInfo: o
    } : void 0
}(e, r), a  &&  n.push({

param: a.param,
point: t,
intersect: a.intersect,
arcInfo: a.arcInfo
})
})),
this._refineNearPointInfos(n)
}
_refineNearPointInfos(e) {

    const t = this.excludeWalls;
    e.forEach((function (e) {

        const o = HSCore.Util.Point.getParentWalls(e.point).filter((e => !t.includes(e)));
        e.walls = o
    })),
e.sort((function (e, t) {

    return e.param - t.param
}));
let o = 0;
const i = e.length;
for (; o < i;) {

    const t = e[o],
    n = t.walls;
    let r = o + 1;
    for (let o = r; o < i; o++) {

        const i = e[o],
        a = i.walls;
        if (n.some((function (e) {

            return a.includes(e)  &&  t.point  ! ==   i.point
        }))) {

        t.breakWithNext = !0,
        i.breakWithPrev = !0,
        r = o;
        break
    }
}
o = r
}
const n = [];
for (let t = 0, o = e.length; t < o; t++) {

    if (0  ==  t  ||  t  ==  o - 1) {

        n.push(e[t]);
        continue
    }
const i = e[t],
r = e[t + 1];
i.breakWithPrev  &&  r.breakWithPrev  ||  n.push(i)
}
return n.forEach((e => {

    e.walls.some((e => this._firstWalls.includes(e)), this)  &&  !e.breakWithPrev  &&  (e.param = 0, e.intersect = GeLib.VectorUtils.toTHREEVector3(this._path[0])), e.walls.some((e => this._lastWalls.includes(e)), this)  &&  !e.breakWithNext  &&  (e.param = 1, e.intersect = GeLib.VectorUtils.toTHREEVector3(this._path[this._path.length - 1]))
}), this),
n
}
_getIntersectedLineWallInfos(e, t, o, i) {

    const r = this._getWallCurveRange(e, this._width),
    a = t.searchInRange(r).map((function (e) {

        const t = new THREE.Line3(GeLib.VectorUtils.toTHREEVector3(e.start), GeLib.VectorUtils.toTHREEVector3(e.end));
        return t.wall = e.wall, t
    })).map((function (t) {

    const o = n._getIntersectionInfo(e, t);
    return o  &&  (o.wall = t.wall), o
}));
return this._filterIntersectionInfos(a, o, i)
}
_getIntersectedArcWallInfos(e, t, o, i) {

    const r = t.map((function (t) {

        const o = n._getIntersectionInfo(e, t);
        return o  &&  (o.wall = t.wall), o
    }));
return this._filterIntersectionInfos(r, o, i)
}
_filterIntersectionInfos(e, t, o) {

    const i = [];
    return e.forEach((function (e) {

        if (e)
        for (let n = 0, r = e.thisParams.length; n < r; n++) {

            const r = e.thisParams[n],
            a = e.thatParams[n];
            GeLib.MathUtils.isInRange(r, 0, 1)  &&  GeLib.MathUtils.isInRange(a, 0, 1)  &&  !t.includes(e.wall)  &&  i.push({

                param: r,
                walls: [e.wall],
                intersect: e.intersects[n],
                arcInfo: o
            })
    }
})),
i
}
_getWallCurveRange(e, t) {

    let o,
    i,
    n,
    r;
    if (e instanceof THREE.Line3) o = Math.min(e.start.x, e.end.x),
    i = Math.max(e.start.x, e.end.x),
    n = Math.min(e.start.y, e.end.y),
    r = Math.max(e.start.y, e.end.y);
    else {

        const t = e.ax,
        a = e.ay,
        s = e.xRadius;
        o = t - s,
        i = t + s,
        n = a - s,
        r = a + s
    }
const a = t / 2;
return o  -=  a,
i  +=  a,
n  -=  a,
r  +=  a,
{

    minX: o,
    maxX: i,
    minY: n,
    maxY: r
}
}
_createCurve(e, t, o) {

    let i;
    return i = o ? GeLib.ArcUtils.createArcFromPoints(e, t, o.center, o.radius, o.clockwise) : new THREE.Line3(e, t),
    i
}
_offsetCurve(e, t) {

    return e instanceof THREE.Line3 ? this._offsetLine(e, t) : this._offsetArc(e, t)
}
_offsetLine(e, t) {

    const o = e.end.clone().sub(e.start),
    i = GeLib.VectorUtils.getPerpendicularVector(o).multiplyScalar(t / 2),
    n = e.start.clone().add(i),
    r = e.end.clone().add(i),
    a = new THREE.Line3(n, r);
    i.negate();
    const s = e.start.clone().add(i),
    l = e.start.clone().add(i);
    return [a,
        new THREE.Line3(s, l)]
}
_offsetArc(e, t) {

    return [new THREE.ArcCurve(e.aX, e.aY, e.xRadius - t / 2, e.aStartAngle, e.aEndAngle, e.aClockwise),
        new THREE.ArcCurve(e.aX, e.aY, e.xRadius + t / 2, e.aStartAngle, e.aEndAngle, e.aClockwise)]
}
static _getIntersectionInfo(e, t) {

    let o;
    if (e instanceof THREE.Line3)
    if (t instanceof THREE.Line3)
    if (o = GeLib.LineUtils.getIntersectionInfo2(e, t), o) o = {

        intersects: [o.intersect],
        thisParams: [o.param1],
        thatParams: [o.param2]
    };
else {

    let n;
    if (i.WallUtil.getWallWrapInfo(t.wall).isWrapped  &&  (n = .01), GeLib.LineUtils.isSameLines(e, t, n)) {

        const i = e.closestPointToPointParameter(t.start),
        n = e.closestPointToPointParameter(t.end);
        o = {

            intersects: [t.start,
                t.end],
            thisParams: [i,
                n],
            thatParams: [0,
                1]
        }
}
}
else o = GeLib.ArcUtils.getArcLineIntersectionInfo(t, e),
o  &&  (o = {

    intersects: o.intersects,
    thisParams: o.lineParams,
    thatParams: o.arcParams
});
else t instanceof THREE.Line3 ? (o = GeLib.ArcUtils.getArcLineIntersectionInfo(e, t), o  &&  (o = {

    intersects: o.intersects,
    thisParams: o.arcParams,
    thatParams: o.lineParams
})) : (o = GeLib.ArcUtils.getArcArcIntersectionInfo(e, t), o  &&  (o = {

intersects: o.intersects,
thisParams: o.arc1Params,
thatParams: o.arc2Params
}));
return o
}
static _refineIntersectionInfo(e) {

    if (!e) return;
    let t;
    if (1   == =  e.intersects.length) t = {

        intersect: e.intersects[0],
        thisParam: e.thisParams[0],
        thatParam: e.thatParams[0]
    };
else {

    e.intersects.forEach((function (t, o) {

        t.thisParam = e.thisParams[o], t.thatParam = e.thatParams[o]
    }));
const o = e.intersects.filter((function (e) {

    return !0
}));
if (o.sort((function (e, t) {

    return Math.abs(e.thisParam) - Math.abs(t.thisParam)
})), o.length > 0) {

const e = o[0];
t = {

    intersect: e,
    thisParam: e.thisParam,
    thatParam: e.thatParam
}
}
}
return t
}
static _getNearestIntersectInfo(e, t, o) {

    const r = t.map((function (e) {

        let t;
        if (HSCore.Util.Wall.isArcWall(e)) t = i.WallUtil.toArcCurve(e);
        else {

            const o = GeLib.VectorUtils.toTHREEVector3(e.from),
            i = GeLib.VectorUtils.toTHREEVector3(e.to);
            t = new THREE.Line3(o, i)
        }
    return t.wall = e, t
}));
r.forEach((function (t) {

    let o = n._getIntersectionInfo(e, t);
    o = n._refineIntersectionInfo(o), t.intersectInfo = o
}));
let a = r.filter((function (e) {

    const t = e.intersectInfo;
    return e instanceof THREE.Line3  &&  t
}));
const s = r.filter((function (e) {

    const t = e.intersectInfo;
    return e instanceof THREE.ArcCurve  &&  t
})),
l = o ? 0 : 1,
c = (e, t) => {

    const o = e.intersectInfo.thisParam,
    i = t.intersectInfo.thisParam;
    return Math.abs(o - l) - Math.abs(i - l)
},
d = a.filter((e => !GeLib.MathUtils.smaller(e.intersectInfo.thatParam, 0)  &&  !GeLib.MathUtils.larger(e.intersectInfo.thatParam, 1)));
d.length > 0  &&  (a = d),
a.sort(c),
s.sort(c);
const h = a.length > 0 ? a[0] : void 0,
u = s.length > 0 ? s[0] : void 0;
let g;
return g = h  &&  u ? GeLib.MathUtils.isInRange(u.intersectInfo.thatParam, 0, 1) ? h.intersectInfo.thisParam > u.intersectInfo.thisParam ? h : u : h : h  ||  u,
{

    wallCurves: r,
    nearestCurve: g
}
}
static _solveIntersectPoint(e, t, o, r, a) {

    function s(e) {

        let t = HSCore.Util.Point.getParentWalls(e);
        return r  &&  (t = t.filter((function (e) {

            return !r.includes(e)
        }))),
    t
}
let l,
c,
d,
h,
u = !1;
const g = n._getNearestIntersectInfo(t, e, a);
let p = g.nearestCurve;
const f = g.wallCurves;
if (p) {

    const n = 1e-5;
    l = p.wall,
    c = p.intersectInfo.intersect,
    h = p.intersectInfo.intersect;
    const r = GeLib.VectorUtils.toTHREEVector3(l.from),
    a = GeLib.VectorUtils.toTHREEVector3(l.to);
    if (GeLib.MathUtils.isInRange(p.intersectInfo.thatParam, 0, 1)  ||  GeLib.VectorUtils.isPointEqual(c, r, n)  ||  GeLib.VectorUtils.isPointEqual(c, a, n)) {

        if (d = void 0, GeLib.VectorUtils.isPointEqual(c, r, n)) c = h = r;
        else if (GeLib.VectorUtils.isPointEqual(c, a, n)) c = h = a;
        else if (1   == =  e.length) {

            const e = i.WallUtil.unshelveredWallGeometry(l);
            if (e)
            for (let i = 0; i < 4; i++) {

                let n;
                n = t instanceof THREE.Line3 ? t.closestPointToPoint(e[i]) : GeLib.ArcUtils.getClosestPointToPoint(e[i], t);
                const r = n.distanceTo(e[i]);
                if (GeLib.MathUtils.smallerOrEqual(r, o / 2)) {

                    const e = 0   == =  i  ||  3   == =  i ? l.from : l.to;
                    if (1  ==  s(e).length) {

                        d = e,
                        u = !0;
                        break
                    }
            }
    }
}
} else {

const e = p.intersectInfo.thatParam;
d = GeLib.MathUtils.larger(e, 1) ? p.wall.to : p.wall.from,
1  ==  s(d).length  &&  (u = !0)
}
} else {

const e = f.filter((function (e) {

    return void 0   == =  e.intersectInfo
})).filter((function (e) {

return e instanceof THREE.Line3
}));
let o;
if (o = t instanceof THREE.ArcCurve ? GeLib.VectorUtils.toTHREEVector3(t.getPoint(0)) : t.start, o  &&  e.sort((function (e, t) {

    const i = e.closestPointToPoint(o),
    n = t.closestPointToPoint(o),
    r = o.distanceToSquared(i),
    a = o.distanceToSquared(n);
    return GeLib.MathUtils.smallerOrEqual(r, a) ? -1 : 1
})), p = e.length > 0 ? e[0] : void 0, p) {

l = p.wall;
let e = p.closestPointToPoint(o);
const i = e.distanceTo(p.start),
n = e.distanceTo(p.end);
GeLib.MathUtils.smallerOrEqual(i, n) ? (d = l.from, GeLib.MathUtils.smallerOrEqual(i, l.width)  &&  t instanceof THREE.Line3 ? e = p.start : 1  ==  s(l.from).length  &&  (u = !0)) : (d = l.to, GeLib.MathUtils.smallerOrEqual(n, l.width)  &&  t instanceof THREE.Line3 ? e = p.end : 1  ==  s(l.to).length  &&  (u = !0)),
h = t instanceof THREE.ArcCurve ? o : t.closestPointToPoint(e)
}
}
return {

    connectWall: l,
    wallIntersect: c,
    wallPoint: d,
    moveWallPoint: u,
    thisIntersect: h
}
}
static _updatePath(e, t, o) {

    if (!t) return;
    const i = t.thisIntersect,
    n = t.wallIntersect,
    r = t.wallPoint,
    a = t.moveWallPoint,
    s = t.connectWall;
    let l;
    if (i  &&  (o ? (i.arcInfo = e[0].arcInfo, e.splice(0, 1, i)) : (i.arcInfo = e[e.length - 1].arcInfo, e.splice(e.length - 1, 1, i))), n  &&  !GeLib.VectorUtils.isPointEqual(i, n)  &&  (o ? e.splice(0, 0, n) : e.push(n)), r)
    if (a) r.x = n.x,
    r.y = n.y;
    else {

        const t = GeLib.VectorUtils.toTHREEVector3(r);
        GeLib.VectorUtils.isPointEqual(t, n)  ||  (o ? e.splice(0, 0, r) : e.push(r), l = s.width)
    }
return l
}
}
t.WallPathResolver = n
}
