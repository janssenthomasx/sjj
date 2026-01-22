/**
 * Module: FloorSkeleton
 * Original ID: 565639
 * Exports: FloorSkeleton, EnFaceCurveType
 */

function(e, t, n) {

    "use strict";
    var o = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.FloorSkeleton = t.EnFaceCurveType = void 0,
t.getConvexHull = p;
const r = n(815362),
a = n(39241),
i = o(n(177384)),
s = n(214604),
c = n(159534),
l = n(635589);
var d,
u,
h;

function f(e, t) {

    return e.some((e => {

        return o = e, (n = t).length   == =  o.length  &&  n.every(((e, t) => e   == =  o[t]));
        var n, o
    }))
}

function g(e, t, n) {

    return (t.x - e.x) * (n.y - e.y) - (t.y - e.y) * (n.x - e.x)
}

function p(e) {

    const t = e.reduce(((e, t) => t.y < e.y  ||  t.y   == =  e.y  &&  t.x < e.x ? t : e)),
    n = e.filter((e => e  ! ==   t)).sort(((e, n) => Math.atan2(e.y - t.y, e.x - t.x) - Math.atan2(n.y - t.y, n.x - t.x))),
    o = [t];
    for (const e of n) {

        for (; o.length  >=  2;) {

            if (g(o[o.length - 2], o[o.length - 1], e) > 0) break;
            o.pop()
        }
    o.push(e)
}
return o
}! function(e) {

e.Point = "point",
e.Line = "line"
}(d  ||  (d = {
})),
function(e) {

    e.Face = "face",
    e.Incision = "incision",
    e.MergedIncision = "mergedIncision"
}(u  ||  (t.EnFaceCurveType = u = {
})),
function(e) {

    e.Colinear = "colinear",
    e.Area = "area",
    e.Joint = "joint"
}(h  ||  (h = {
}));
class y {

    constructor(e) {

        this.points = e
    }
_getMinBoundingRect(e) {

    const t = p(e);
    let n = 1 / 0,
    o = null;
    for (let e = 0; e < t.length; e++) {

        const a = t[e],
        i = t[(e + 1) % t.length],
        s = Math.atan2(i.y - a.y, i.x - a.x),
        c = t.map((e => e.rotated(r.Vector2.O(), -s))),
        l = new r.Box2(c),
        d = l.getCornerPts().map((e => e.rotated(r.Vector2.O(), s))),
        u = l.getSize(),
        h = u.x * u.y;
        h < n  &&  (n = h, o = {

            refPoints: d,
            size: u
        })
}
return o
}
execute() {

    const e = this.points;
    if (!e  ||  e.length < 2) return;
    const t = this._getMinBoundingRect(e);
    if (t  &&  4   == =  t.refPoints.length) {

        const {

            refPoints: e
        } = t;
    return new r.Loop(e)
}
}
}
class m {

    _calcLoopByLine(e) {

        const t = e.getStartPt(),
        n = e.getEndPt(),
        o = new r.Line2d(t, n),
        a = r.MathUtil.isNearlyBigger(t.z, 0),
        i = r.MathUtil.isNearlyBigger(n.z, 0);
        a  &&  o.extend(t.z, !1),
        i  &&  o.extend(n.z, !0);
        const s = o.getStartPt(),
        c = o.getEndPt(),
        l = o.getDirection().rotate(r.Vector2.O(), r.MathUtil.degreeToRadius(90)),
        d = o.getDirection().rotate(r.Vector2.O(), r.MathUtil.degreeToRadius(-90)),
        u = [];
        if (a ? (u.push(s.added(l.multiplied(t.z))), u.push(s.added(d.multiplied(t.z)))) : u.push(s), i ? (u.push(c.added(d.multiplied(n.z))), u.push(c.added(l.multiplied(n.z)))) : u.push(c), u.length > 2) {

            const e = new r.Loop(u);
            return e.calcArea() < 0  &&  e.reverse(),
            new r.Loop(u)
        }
}
_fitEdges(e) {

    const t = [];
    let n = [];
    for (e.forEach((e => {

        const t = n.find((t => e.edge.equals(t.edge)  ||  e.edge.reversed().equals(t.edge)));
        t ? t.type   == =  d.Point  &&  e.type   == =  d.Line  &&  (t.type = d.Line) : n.push({

            edge: e.edge.clone(),
            type: e.type
        })
})); n.length > 0;) {

const e = n[0],
o = [e];
let r = e;
for (n = n.slice(1); r;) {

    const e = n.find((e => e.edge.getStartPt().equals(r.edge.getEndPt())  ||  e.edge.getEndPt().equals(r.edge.getEndPt())));
    e ? (e.edge.getEndPt().equals(r.edge.getEndPt())  &&  e.edge.reverse(), n = n.filter((t => t  ! ==   e)), o.push(e), r = e) : r = void 0
}
for (r = e; r;) {

    const e = n.find((e => e.edge.getStartPt().equals(r.edge.getStartPt())  ||  e.edge.getEndPt().equals(r.edge.getStartPt())));
    e ? (e.edge.getStartPt().equals(r.edge.getStartPt())  &&  e.edge.reverse(), n = n.filter((t => t  ! ==   e)), o.unshift(e), r = e) : r = void 0
}
t.push(o)
}
return t
}
_getFlatEdges(e) {

    const t = [];
    return e.forEach(((n, o) => {

        const a = o   == =  e.length - 1 ? e[0] : e[o + 1];
        r.MathUtil.isNearlyEqual(n.z, 0)  &&  r.MathUtil.isNearlyEqual(a.z, 0)  &&  t.push(new r.Line2d(n, a))
    })),
t
}
_calcEdgesByLine(e) {

    const t = e.getStartPt(),
    n = e.getEndPt(),
    o = [];
    return this.polys.forEach((e => {

        const r = e.map((e => this.vertices[e])),
        a = r.some((e => t.equals(e))),
        i = r.some((e => n.equals(e)));
        a  &&  i ? o.push(...this._getFlatEdges(r).map((e => ({

            edge: e,
            type: d.Line
        })))) : o.push(...this._getFlatEdges(r).map((e => ({

        edge: e,
        type: d.Point
    }))))
})),
this._fitEdges(o)
}
_calcEdgesByPoint(e) {

    const t = [];
    return this.polys.forEach((n => {

        const o = n.map((e => this.vertices[e]));
        o.some((t => e.equals(t)))  &&  t.push(...this._getFlatEdges(o).map((e => ({

            edge: e,
            type: d.Point
        }))))
})),
this._fitEdges(t)
}
_calcLoopByEdges(e) {

    if (1   == =  e.length) {

        const t = e[0],
        n = t[0],
        o = t[t.length - 1];
        if (n.edge.getStartPt().equals(o.edge.getEndPt())) {

            const e = new r.Loop(t.map((e => e.edge)));
            return e.calcArea() < 0  &&  e.reverse(),
            e
        }
}
}
constructor(e, t, n) {

    this.isHub = !1,
    this.isEndpoint = !1;
    const [o,
        a] = e;
    this.vertices = t,
    this.polys = n,
    o   == =  a ? (this.origin = t[o], this.origins = [this.origin], this.edges = this._calcEdgesByPoint(this.origin), this.loop = this._calcLoopByEdges(this.edges)) : (this.origin = new r.Line3d(t[o], t[a]), this.origins = [this.origin], this.loop = this._calcLoopByLine(this.origin), this.edges = this._calcEdgesByLine(this.origin))
}
isValid() {

    return !!this.loop
}
getArea() {

    return this.isValid() ? Math.abs(this.loop.calcArea()) : -1
}
getStartPt() {

    return this.origin instanceof r.Vector3 ? this.origin : this.origin.getStartPt()
}
getEndPt() {

    return this.origin instanceof r.Vector3 ? this.origin : this.origin.getEndPt()
}
isConnective(e) {

    const t = this.getStartPt(),
    n = this.getEndPt(),
    o = e.getStartPt(),
    r = e.getEndPt();
    return t.equals(o)  ||  n.equals(r)  ||  t.equals(r)  ||  n.equals(o)
}
canMerge(e, t) {

    if (this.isConnective(e)  &&  this.origin instanceof r.Line3d  &&  e.origin instanceof r.Line3d) {

        if (t   == =  h.Colinear) return this.origin.isParallelTo(e.origin);
        if (t   == =  h.Area) {

            if (this.loop  &&  e.loop) {

                const t = r.MathAlg.BoolOperate2d.polygonExIntersect([this.loop], [e.loop])[0] ? .getLoops()[0];
                if (t  &&  t.isValid()) {

                    const n = Math.abs(t.calcArea()),
                    o = Math.abs(this.loop.calcArea()),
                    r = Math.abs(e.loop.calcArea());
                    if (n / (o > r ? r : o) > .9) return !0
                }
        }
} else if (t   == =  h.Joint  &&  !this.isHub  &&  !e.isHub  &&  this.isEndpoint  &&  !e.isEndpoint  &&  1   == =  this.edges.length  &&  2   == =  e.edges.length) {

const t = this.loop;
if (e.getNearPoints(!0).every((e => 0  ! ==   r.MathAlg.PositionJudge.ptToLoop(e, t, .6).type))) return !0
}
}
return !1
}
getNearPoints(e = !1) {

    const t = [];
    if (e) {

        const e = this.edges.map((e => e.map((e => e.edge)))).flat();
        this.origins.forEach((n => {

            n instanceof r.Vector3 ? e.forEach((e => {

                const o = e.getClosestPoint(new r.Vector2(n));
                t.some((e => e.equals(o)))  ||  t.push(o)
            })) : [n.getStartPt(), n.getEndPt()].forEach((n => e.forEach((e => {

            const o = e.getClosestPoint(n);
            t.some((e => e.equals(o)))  ||  t.push(o)
        }))))
}))
} else this.loop.getAllPoints().forEach((e => {

t.some((t => t.equals(e)))  ||  t.push(e)
}));
return t
}
merge(e, t) {

    if (this.canMerge(e, t)  &&  this.origin instanceof r.Line3d  &&  e.origin instanceof r.Line3d) {

        const n = [this.origin.getStartPt(),
            this.origin.getEndPt()];
        if ([e.getStartPt(), e.getEndPt()].forEach((e => {

            const t = n.findIndex((t => t.equals(e)));
            t > -1 ? n.splice(t, 1) : n.push(e)
        })), 2   == =  n.length) {

        if (t   == =  h.Colinear) {

            const t = new r.Line3d(n[0], n[1]);
            this.origin = t,
            this.origins = [...this.origins,
                ...e.origins];
            const o = [];
            return [...this.polys,
                ...e.polys].forEach((e => {

                f(o, e)  ||  o.push(e)
            })),
        this.polys = o,
        this.loop = this._calcLoopByLine(this.origin),
        this.edges = this._fitEdges(this.edges.concat(e.edges).flat()),
        this
    } {

    const t = [...this.getNearPoints(),
        ...e.getNearPoints(!0)],
    o = new y(t).execute();
    if (!o) return;
    const a = new r.Line3d(n[0], n[1]);
    this.origin = a,
    this.origins = [...this.origins,
        ...e.origins];
    const i = [];
    return [...this.polys,
        ...e.polys].forEach((e => {

        f(i, e)  ||  i.push(e)
    })),
this.polys = i,
this.loop = o,
this.edges = this._fitEdges(this.edges.concat(e.edges).flat()),
this
}
}
}
}
_getTruncatedLine(e, t, n) {

    const o = t.map((t => e.getClosestPoint(t))),
    a = e.getStartPt(),
    i = e.getEndPt();
    if (o.every((e => e.equals(a)))  ||  o.every((e => e.equals(i)))) return;
    const s = n ? i : a,
    c = o.filter((e => !e.equals(s))).map((e => ({

        p: e,
        dis: e.distanceTo(s)
    }))).sort(((e, t) => t.dis - e.dis))[0] ? .p  ||  (n ? a : i);
return n ? new r.Line2d(c, s) : new r.Line2d(s, c)
}
_getIncisionLines(e, t, n) {

    const o = new r.Line2d(e, t),
    a = o.getDirection(),
    i = n.map((e => ({

        line: e,
        diff: a.angle(e.getDirection())
    }))).sort(((e, t) => e.diff - t.diff))[0] ? .line;
if (!i) return [o];
const s = i.getClosestPoint(e),
c = i.getClosestPoint(t),
l = new r.Line2d(s, c),
d = [];
n.forEach((e => {

    if (i  ! ==   e) {

        const t = r.MathAlg.Intersect.curve2ds(e, o.toInfiniteLine())[0] ? .point;
        t  &&  d.push({

            line: e,
            point: t
        })
}
}));
const u = [];
if (d.length > 0) {

    const e = d.find((e => e.point.equals(o.getStartPt())));
    if (e) {

        const t = new r.Line2d(e.point, e.line.getEndPt());
        t.getLength() > .1  &&  u.push(t)
    }
u.push(l);
const t = d.find((e => e.point.equals(o.getEndPt())));
if (t) {

    const e = new r.Line2d(t.line.getStartPt(), t.point);
    e.getLength() > .1  &&  u.push(e)
}
} else u.push(l);
return u
}
_tryProjectIncisionToFace(e, t, n) {

    let o = e.map((e => {

        let n;
        for (let o = 0; o < t.length; o++) {

            const a = t[o],
            i = r.MathAlg.CalculateOverlap.curve2ds(a, e, new r.Tolerance(.1, .01)).filter((e => e.range2.getLength() > .1));
            if (i.length > 0) {

                const t = i[0],
                o = e.getRange().subtracted(t.range2),
                r = e.clone().setRange(t.range2),
                s = a.clone().setRange(t.range1);
                if (0   == =  o.length) n = [{

                        curve: s,
                        type: u.Face
                    }];
            else if (1   == =  o.length) {

                const t = e.clone().setRange(o[0]);
                n = t.getStartPt().equals(r.getEndPt()) ? [{

                        curve: s,
                        type: u.Face
                    }, {

                    curve: t,
                    type: u.Incision
                }] : [{

                curve: t,
                type: u.Incision
            }, {

            curve: s,
            type: u.Face
        }]
} else o.sort(((e, t) => e.min - t.min)), n = [{

    curve: r.clone().setRange(o[0]),
    type: u.Incision
}, {

curve: s,
type: u.Face
}, {

curve: r.clone().setRange(o[1]),
type: u.Incision
}];
break
}
}
return n  ||  [{

        curve: e,
        type: u.Incision
    }]
})).flat(2);
o = (() => {

    const e = [];
    for (let n = 0; n < o.length; n++) {

        const a = o[n];
        if (a.type   == =  u.Incision) {

            const i = [a];
            let s = n + 1,
            c = o[s];
            for (; c  &&  c.type   == =  u.Incision;) i.push(c), s++, c = o[s];
            const l = new r.Line2d(i[0].curve.getStartPt(), i[i.length - 1].curve.getEndPt()),
            d = t.find((e => e.equals(l)  ||  e.reversed().equals(l)));
            d ? e.push({

                curve: d,
                type: u.Face
            }) : e.push(...i), n = s - 1
    } else e.push(a)
}
return e
})();
return o = (() => {

    const e = [];
    let t = 0,
    n = o[t];
    for (; n;) {

        t++;
        const a = o[t];
        a  &&  n.type   == =  a.type  &&  n.curve instanceof r.Line2d  &&  a.curve instanceof r.Line2d  &&  n.curve.isParallelTo(a.curve)  &&  n.curve.getEndPt().equals(a.curve.getStartPt()) ? n = {

            curve: new r.Line2d(n.curve.getStartPt(), a.curve.getEndPt()),
            type: n.type
        } : (e.push(n), n = a)
}
return e
})(),
o.filter((e => e.curve.getLength() > .1))
}
getRealCurveInfosByOuterCurves(e) {

    if (this.origin instanceof r.Vector3) return this.loop ? .getAllCurves().map((e => ({

        curve: e,
        type: u.Face
    })))  ||  [];
const t = this.edges[0];
if (t) {

    const n = t[0];
    if (n) {

        const o = n.edge,
        a = e.findIndex((e => e.equals(o)));
        if (a > -1) {

            const n = e.slice(a);
            a > 0  &&  n.push(...e.slice(0, a));
            const o = this.edges.slice(1),
            i = [{

                    edges: t,
                    pos: 0
                }];
        o.forEach((e => {

            const t = n.findIndex((t => t.equals(e[0].edge)));
            i.push({

                edges: e,
                pos: t
            })
    })),
i.sort(((e, t) => e.pos - t.pos));
const s = this.loop.getAllPoints(),
c = i.map((e => {

    const t = [];
    if (1   == =  e.edges.length) {

        const n = this._getTruncatedLine(e.edges[0].edge, s, !0),
        o = this._getTruncatedLine(e.edges[0].edge, s, !1);
        if (n  &&  o) {

            const e = new r.Line2d(n.getStartPt(), o.getEndPt());
            e.getDirection().equals(n.getDirection())  ||  e.reverse(), t.push(e)
        }
} else e.edges.forEach(((n, o) => {

if (0   == =  o) {

    const e = this._getTruncatedLine(n.edge, s, !0);
    e  &&  t.push(e)
} else if (o   == =  e.edges.length - 1) {

const e = this._getTruncatedLine(n.edge, s, !1);
e  &&  t.push(e)
} else t.push(n.edge.clone())
}));
return t
})),
l = [];
for (let t = 0; t < c.length; t++) {

    const n = c[t],
    o = t   == =  c.length - 1 ? c[0] : c[t + 1],
    r = n[n.length - 1],
    a = o[0];
    if (n.forEach((e => {

        e.getLength() > .1  &&  l.push({

            curve: e,
            type: u.Face
        })
})), !r.getEndPt().equals(a.getStartPt())) {

const t = e.find((e => e.getStartPt().equals(r.getEndPt())  &&  e.getEndPt().equals(a.getStartPt())));
if (t) t.getLength() > .1  &&  l.push({

    curve: t,
    type: u.Face
});
else {

    const t = this._getIncisionLines(r.getEndPt(), a.getStartPt(), this.loop.getAllCurves()),
    n = this._tryProjectIncisionToFace(t, e, c.flat());
    l.push(...n)
}
}
}
return l
}
}
}
return []
}
}
t.FloorSkeleton = class {

    constructor(e) {

        this.loop = new r.Loop(e)
    }
isValid() {

    return this.loop.getAllCurves().every((e => e.isLine2d()))
}
_devLog(e, t) {

    i.default.canOutput()  &&  (i.default.log(e), r.Log.d(t))
}
_mergeRidges(e) {

    let t = e.concat();
    return (e => {

        for (let n = 0; n < t.length; n++) {

            const o = t[n];
            for (let r = n + 1; r < t.length; r++) {

                const a = t[r];
                if (o.merge(a, e)) {

                    n--, t = t.filter((e => e  ! ==   a));
                    break
                }
        }
}
})(h.Colinear),
(n => {

    const o = (() => {

        const t = new Map;
        for (let n = 0; n < e.length; n++) {

            const o = e[n];
            t.get(o)  ||  t.set(o, []);
            for (let r = n + 1; r < e.length; r++) {

                const n = e[r];
                t.get(n)  ||  t.set(n, []), o.isConnective(n)  &&  (t.get(o).push(n), t.get(n).push(o))
            }
    }
return t
})(),
r = [],
a = [],
i = [];
o.forEach(((e, t) => {

    1   == =  e.length ? r.push(t) : e.length > 2 ? a.push(t) : i.push(t)
})), r.forEach((e => e.isEndpoint = !0)), a.forEach((e => e.isHub = !0)), r.forEach((e => {

let o = i.findIndex((t => e.isConnective(t)));
for (; o > -1;) {

    const r = i[o];
    e.merge(r, n) ? (t = t.filter((e => e  ! ==   r)), i.splice(o, 1), o = i.findIndex((t => e.isConnective(t)))) : o = -1
}
}))
})(h.Joint),
t
}
execute() {

    if (!this.isValid()) return [];
    const e = a.SkeletonUtil.getSkeletonByLoops([this.loop]);
    if (e) {

        const {

            vertices: t,
            polygons: n
        } = e,
    o = t.map((e => new r.Vector3(e))),
    a = [],
    s = [];
    n.forEach((e => {

        e.forEach(((t, n) => {

            const i = o[t],
            c = n   == =  e.length - 1 ? e[0] : e[n + 1],
            l = o[c];
            if (r.MathUtil.isNearlyBigger(i.z, 0)  &&  r.MathUtil.isNearlyBigger(l.z, 0)) {

                const n = new r.Line3d(i, l),
                o = a.find((e => e.line.equals(n)  ||  e.line.reversed().equals(n)));
                o ? o.polys.push(e) : a.push({

                    line: n,
                    origin: [t, c],
                    polys: [e]
                })
        }
    if (r.MathUtil.isNearlyBigger(i.z, 0)) {

        let a = s.find((e => e.point.equals(i)));
        a  ||  (a = {

            origin: t,
            point: i,
            linkPts: [],
            polys: []
        }, s.push(a)), r.MathUtil.isNearlyBigger(l.z, 0)  &&  !a.linkPts.some((e => e.equals(l)))  &&  a.linkPts.push(l);
    const c = 0   == =  n ? e[e.length - 1] : e[n - 1],
    d = o[c];
    r.MathUtil.isNearlyBigger(d.z, 0)  &&  !a.linkPts.some((e => e.equals(d)))  &&  a.linkPts.push(d), a.polys.push(e)
}
}))
})),
a.forEach((e => {

    [e.line.getStartPt(), e.line.getEndPt()].forEach((t => {

        const n = s.find((e => e.point.equals(t)));
        n  &&  n.polys.forEach((t => {

            f(e.polys, t)  ||  e.polys.push(t)
        }))
}))
}));
let c = [];
a.forEach((e => {

    c.push(new m(e.origin, o, e.polys))
})),
s.forEach((e => {

    0   == =  e.linkPts.length  &&  c.push(new m([e.origin, e.origin], o, e.polys))
})),
c = c.filter((e => e.isValid())),
this._devLog("origin room Loop", this.loop),
c = this._mergeRidges(c);
const l = c.map((e => ({

    ridge: e,
    area: e.getArea()
}))).sort(((e, t) => t.area - e.area))[0];
if (l  &&  l.ridge.loop) {

    this._devLog("skeleton line", l.ridge.origin),
    this._devLog("skeleton Loop", l.ridge.loop);
    const e = l.ridge.getRealCurveInfosByOuterCurves(this.loop.getAllCurves());
    return this._devLog("curve infos", e.map((e => e.curve))),
    i.default.log("curve info types", e.map((e => e.type))),
    [{

            path: {

                outer: l.ridge.loop.getAllCurves(),
                holes: []
            },
        curveInfos: e,
        ridgeLines: c.map((e => e.origin))
    }]
}
}
return []
}
getFeatureHostInfos(e, t) {

    const n = [];
    if (t.length < 1) return n;
    for (const o of t) {

        const {

            curve: t,
            type: r
        } = o;
    if (("incision"   == =  r  ||  "mergedIncision"   == =  r)  &&  t.getLength() > .5) {

        const o = (0, c.findLineGroupInCurves)(t, e);
        if (o) {

            const e = o.line,
            a = e.getRange().getLength(),
            i = e.getRange().min,
            s = (e.getParamAt(t.getStartPt()) - i) / a,
            c = (e.getParamAt(t.getEndPt()) - i) / a,
            l = Math.min(s, c),
            d = Math.max(s, c),
            u = (l + d) / 2,
            h = {

                group: o.group,
                hostCurveIndex: o.index,
                openingIndex: -1,
                posParam: {

                    startParam: l,
                    endParam: d,
                    centerParam: u
                },
            type: r,
            openingFloorOverlapCurve: t,
            contentType: "feature",
            categoryId: "feature-category",
            hostCurveLength: e.getLength(),
            linkRoomType: "none",
            zBottom: 0,
            zTop: 2.8,
            openingType: "feature"
        };
    n.push(h)
}
}
}
return s.OpeningsExtractor.sortOpeningHostInfos(n)
}
cutSkeleton(e, t) {

    const n = [e.copyAllCurves()],
    o = t.map((e => e.copyAllCurves())),
    a = l.HSCore.Util.TgWall.PTInstance().different(n, o);
    return a.sort(((e, t) => new r.Loop(t[0]).calcArea() - new r.Loop(e[0]).calcArea())),
    a[0] ? .[0] ? ? []
}
shouldStopCut(e) {

    if (!e.length) return !1;
    const t = new r.Loop(e),
    n = new r.Box2(t.getAllPoints()),
    o = Math.min(n.getSize().x, n.getSize().y);
    return t.calcArea() < 3  ||  o < 1
}
getFeatureHostInfoGroup(e) {

    return {

        bottomProfileGeomCollectionWKT: "",
        centerPtsGeomCollectionWKT: "",
        centerPtsMultiPointWKT: "",
        hostCurveIndexStr: "",
        count: e.length,
        normalizedType: "centroid",
        openingType: "feature",
        hostInfos: e
    }
}
}
}
