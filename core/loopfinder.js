/**
 * Module: LoopFinder
 * Original ID: 62697
 * Exports: LoopUtil, LoopFinder
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LoopUtil = t.LoopFinder = void 0;
const i = o(59145),
n = o(43874),
r = o(44029),
a = o(17135),
s = o(20927),
l = o(93099),
c = o(20926),
d = o(41861);
class h {

    constructor() {

        this.halfEdges = [],
        this.dirty = !0,
        this.parent = void 0,
        this.children = new Set,
        this._loopEdges = [],
        this._boundEdgeIds = [],
        this._area = 0
    }
get area() {

    return this.update(),
    this._area
}
get boundEdgeIds() {

    return this.update(),
    this._boundEdgeIds
}
get loopEdges() {

    return this.update(),
    this._loopEdges
}
get loopPoints() {

    return this.loopEdges.map((e => e.from))
}
get loopPath() {

    return this.loopEdges.map((e => e.from)).map(GeLib.VectorUtils.toTHREEVector3)
}
addHalfEdge(e) {

    this.halfEdges.push(e),
    this.dirty = !0
}
setParent(e) {

    this.parent  &&  this.parent._removeChild(this),
    this.parent = e,
    this.parent  &&  this.parent._addChild(this)
}
_removeChild(e) {

    this.children.delete(e)
}
_addChild(e) {

    e  &&  this.children.add(e)
}
isInSideLoop(e) {

    const t = this.loopDiscretePoints,
    o = e.loopDiscretePoints;
    return !t.some((e => !HSCore.Util.Math.isPointInPolygon(e, o)))
}
isShareSomeEdge(e) {

    const t = this.halfEdges.map((e => e.edge)),
    o = e.halfEdges.map((e => e.edge));
    return t.some((e => o.includes(e)))
}
isBoundLoop() {

    return this.area < 0
}
isCCW() {

    return this.area > 0
}
isCW() {

    return this.area < 0
}
update() {

    function e(e, t) {

        return e.partner   == =  t  &&  t.partner   == =  e
    }
this.dirty  &&  (this.dirty = !1, this._loopEdges = function (t) {

    let o = [];
    for (const i of t) o.length > 0  &&  e(o[o.length - 1], i) ? o.pop() : o.push(i);
    return o.length > 1  &&  e(o[0], o[o.length - 1])  &&  (o = o.slice(1, -1)), o
}(this.halfEdges), this._boundEdgeIds = function (e) {

const o = [];
return e.forEach((e => {

    void 0  ! ==   e.edgeID  &&  o.push(e.edgeID)
})), t.LoopUtil.cleanupLoopArray(o)
}(this._loopEdges), !0   == =  this.hasDiscretePoints ? this._area = GeLib.PolygonUtils.getArea(this.loopDiscretePoints) : this._area = GeLib.PolygonUtils.getArea(this.loopPoints))
}
get loopDiscretePoints() {

    const e = this._loopEdges.slice();
    e.push(e[0]);
    const t = [];
    for (const e of this._loopEdges) e.discretePts  &&  e.discretePts.length > 0  &&  t.xPushCollection(e.discretePts.slice()),
    e.to  &&  t.push(e.to);
    return t
}
get hasDiscretePoints() {

    for (const e of this._loopEdges)
    if (!e.discretePts) return !1;
    return !0
}
}
class u {

    constructor(e, t) {

        this.edges = e,
        this.selfLoopEdges = t  ||  [],
        this.outHalfEdgesMap = new Map;
        for (const t of e) this._addHalfEdge(t.halfEdge1),
        this._addHalfEdge(t.halfEdge2);
        this.loops = this.search()
    }
_addHalfEdge(e) {

    const t = e.from.id;
    let o;
    this.outHalfEdgesMap.has(t) ? o = this.outHalfEdgesMap.get(t) : (o = [], this.outHalfEdgesMap.set(t, o)),
    o.push(e)
}
getRootLoops() {

    const e = [];
    for (const t of this.loops) t.isCW()  &&  !t.parent  &&  e.push(t);
    return e
}
getInnerEdges() {

    return this.edges.filter((e => {

        const t = e.halfEdge1.loop,
        o = e.halfEdge2.loop;
        return t  &&  t.isCCW()  &&  o  &&  o.isCCW()
    }))
}
getOuterEdges() {

    return this.edges.filter((e => {

        const t = e.halfEdge1.loop,
        o = e.halfEdge2.loop;
        return !(!t  ||  !o)  &&  t.isCCW()  ! ==   o.isCCW()
    }))
}
getIsolateEdges() {

    return this.edges.filter((e => {

        const t = e.halfEdge1.loop,
        o = e.halfEdge2.loop;
        return !(!t  ||  !o  ||  t.isCCW()  ||  o.isCCW())
    }))
}
getHalfEdgeLoop(e, t) {

    for (const o of this.edges) {

        if (o.halfEdge1.from   == =  e  &&  o.halfEdge1.to   == =  t) return o.halfEdge1.loop;
        if (o.halfEdge2.from   == =  e  &&  o.halfEdge2.to   == =  t) return o.halfEdge2.loop
    }
}
getCCWLoops() {

    return this.loops.filter((e => e.isCCW()))
}
search() {

    const e = this.edges,
    t = new Set;
    for (let o = 0, i = e.length; o < i; o++) {

        const i = e[o];
        let n = this._search(i.halfEdge1);
        n  &&  n.loopEdges.length > 1  &&  t.add(n),
        n = this._search(i.halfEdge2),
        n  &&  n.loopEdges.length > 1  &&  t.add(n)
    }
for (const e of this.selfLoopEdges) {

    let o = new h;
    o.addHalfEdge(e.halfEdge1),
    e.halfEdge1.loop = o,
    t.add(o),
    o = new h,
    o.addHalfEdge(e.halfEdge2),
    e.halfEdge2.loop = o,
    t.add(o)
}
return this._updateLoopsParent(t),
Array.from(t)
}
_outHalfEdges(e) {

    return this.outHalfEdgesMap.get(e.id)
}
_search(e) {

    if (e.loop) return null;
    let t = e;
    const o = new h;
    for (; t;) {

        const i = this._outHalfEdges(t.to),
        n = this._findNextOutHalfEdge(t, i);
        if (!n) break;
        if (n   == =  e) break;
        if (d.Logger.console.assert(!n.loop, "Something wrong , we search into another loop?"), n.loop) break;
        o.addHalfEdge(n),
        n.loop = o,
        t = n
    }
return o.addHalfEdge(e),
e.loop = o,
o
}
_findNextOutHalfEdge(e, t) {

    const o = e.directionT  ||  e.direction,
    n = new THREE.Vector3(0, 0, 1),
    r = new THREE.Vector3(-o.x, -o.y, 0),
    a = e.partner,
    s = t.filter((e => e  ! ==   a  &&  !e.loop)).sort(((e, t) => {

        const o = GeLib.VectorUtils.toTHREEVector3(e.directionF  ||  e.direction),
        a = GeLib.VectorUtils.toTHREEVector3(t.directionF  ||  t.direction);
        let s = i.getAngleCW(r, o, n),
        l = i.getAngleCW(r, a, n);
        return 0  ==  s  &&  (s = 2 * Math.PI), 0  ==  l  &&  (l = 2 * Math.PI), s - l
    }));
return s.length > 0 ? s[0] : a
}
_updateLoopsParent(e) {

    const t = [],
    o = [];
    for (const i of e) i.isCCW() ? o.push(i) : t.push(i);
    for (const e of o)
    for (const o of t) o.isShareSomeEdge(e)  &&  e.setParent(o);
    for (const e of t) {

        const t = o.filter((t => e.isInSideLoop(t))).sort(((e, t) => e.area - t.area));
        t.length > 0  &&  e.setParent(t[0])
    }
}
}
t.LoopFinder = u,
t.LoopUtil = {

    cleanupLoopArray(e, t = function (e, t) {

        return e   == =  t
    }) {

    if (!e) return [];
    const o = [];
    for (const i of e) o.length < 1 ? o.push(i) : t(i, o[o.length - 1])  ||  o.push(i);
    return o.length > 1  &&  t(o[0], o[o.length - 1])  &&  o.pop(),
    o
},
getLayerWallLoops(e) {

    if (!e) return new u([], []);
    const t = c.AssociationManager.instance(),
    o = [];

    function i(e, t) {

        for (const i of o) {

            if (i.halfEdge1.from   == =  e  &&  i.halfEdge1.to   == =  t) return !0;
            if (i.halfEdge2.from   == =  e  &&  i.halfEdge2.to   == =  t) return !0
        }
    return !1
}
const n = new Map;

function a(e) {

    let t;
    return n.has(e) ? t = n.get(e) : (t = [], n.set(e, t)),
    t
}

function s(e) {

    const o = t.getEntityByTarget(e, !1);
    if (o instanceof r.Wall  &&  o.verify()) {

        const t = HSCore.Util.Math.getLerpNumber(o.from, o.to, e);
        if (assert(t  >=  0  &&  t  <=  1, `vertex ${
            e.id
        } is not on the wall ${
        o.id
    } but associated with it`, "HSCore.Verify.Error"), t < -1e-6  ||  t > 1.000001) return;
const i = a(o);
i.some((t => t.vertex   == =  e))  ||  i.push({

    vertex: e,
    lerp: t
})
}
}
e.forEachWall((e => {

    const t = {

        vertex: e.from,
        lerp: 0
    },
o = {

    vertex: e.to,
    lerp: 1
};
a(e).push(t, o), s(e.from), s(e.to)
}));
const l = HSCore.Util.Math.isSamePoint,
d = this._getFakeConnectingWalls(e);
for (let e = 0, t = d.length; e < t; e++) {

    const t = d[e],
    o = {

        vertex: t.from,
        lerp: 0
    },
i = {

    vertex: t.to,
    lerp: 1
};
l(o.vertex, i.vertex) ? a(t.toWall).push(o) : (a(t).push(o, i), !t.associatedWall  ||  n.has(t.associatedWall)  &&  n.get(t.associatedWall).some((e => l(e, t.to)))  ||  a(t.associatedWall).push({

    vertex: t.to,
    lerp: t.associatedLerp
}))
}
for (const [e, t] of n) {

    t.sort(((e, t) => e.lerp - t.lerp));
    for (let n = 0; n < t.length - 1; n++) {

        const r = t[n].vertex,
        a = t[n + 1].vertex;
        if (i(r, a)) continue;
        const s = {

            from: r,
            to: a,
            edgeID: e.id,
            direction: e.direction
        },
    l = {

        from: a,
        to: r,
        edgeID: e.id,
        direction: e.direction.clone().negate()
    };
s.partner = l,
l.partner = s,
o.push({

    halfEdge1: s,
    halfEdge2: l,
    wall: e
})
}
}
return new u(o, [])
},
_getFakeConnectingWalls(e) {

    const t = l.WallUtil.getLayerIntersectingWalls(e);
    if (0   == =  t.size) return [];
    const o = GeLib.VectorUtils.toTHREEVector3,
    r = GeLib.MathUtils.smaller,
    a = GeLib.MathUtils.larger,
    s = HSCore.Util.Math.getDistance,
    d = HSCore.Util.Math.nearlyEquals,
    h = HSCore.Util.Math.isSamePoint,
    u = HSCore.Util.Math.isPointInPolygon,
    g = (e, t) => {

        const i = o(e.from),
        l = o(e.to),
        c = o(t.from),
        h = o(t.to),
        g = new THREE.Line3(i, l),
        p = new THREE.Line3(c, h),
        f = [{

                pt: i,
                line: p,
                fromVertex: e.from,
                fromWall: e,
                toWall: t
            },
        {

            pt: l,
            line: p,
            fromVertex: e.to,
            fromWall: e,
            toWall: t
        },
    {

        pt: c,
        line: g,
        fromVertex: t.from,
        fromWall: t,
        toWall: e
    },
{

    pt: h,
    line: g,
    fromVertex: t.to,
    fromWall: t,
    toWall: e
}];
let m;
for (let e = 0, t = f.length; e < t; e++) {

    const t = f[e];
    let o,
    i;
    const l = t.fromWall,
    c = t.toWall,
    h = t.pt,
    g = t.line,
    p = g.closestPointToPointParameter(h);
    let y = !0;
    r(p, 0) ? (y = !1, o = c.from) : a(p, 1) ? (y = !1, o = c.to) : d(p, 0) ? o = c.from : d(p, 1) ? o = c.to : (o = g.at(p), o.id = HSCore.Util.IDGenerator.generate(void 0, HSCore.Util.IDGeneratorType.Entity), i = c);
    const _ = s(h, o);
    if ((!m  ||  _ < m.dist)  &&  !a(_, .7072 * (l.width + c.width))) {

        if (!y) {

            let e = !1;
            const i = (new HSCore.Util.Math.Vec2).lerpVectors(h, o, .5),
            r = {

                operation: HSCore.Util.Collision.ClipType.union
            };
        let a;
        const s = this.getParentWalls(t.fromVertex).concat(this.getParentWalls(o));
        for (let t = 0, o = s.length; t < o; t++) {

            const o = s[t],
            l = n.DocManager.instance().geometries.get(o.id);
            let c = l  &&  l.geometry;
            if (!c) continue;
            if (c = HSCore.Util.Collision.offsetPolygon(c, .001), !c) continue;
            if (!a) {

                a = [c];
                continue
            }
        const d = HSCore.Util.Collision.ClipPolygon(a, [c], r);
        if (d  &&  d.length > 0) {

            if (1   == =  d.length  &&  u(i, d[0])) {

                e = !0;
                break
            }
        a = d
    }
}
if (!e) continue
}
m = {

    from: t.fromVertex,
    to: o,
    fromWall: l,
    toWall: c,
    associatedWall: i,
    lerp: p,
    dist: _
}
}
}
return m
},
p = c.AssociationManager.instance(),
f = (e, t) => {

    const o = [e.from,
        e.to].filter((e => e  ! ==   t.from  &&  e  ! ==   t.to));
    return 0   == =  o.length  ||  0   == =  o.filter((e => !h(e, t.from)  &&  !h(e, t.to))).length
},
m = [];
for (const [e, o] of t) o.forEach((t => {

    const o = g(e, t);
    if (!o) return;
    if (p.getEntityByTarget(o.from, !1)   == =  o.toWall) return;
    if (m.some((e => f(e, o)))) return;
    const i = m.find((e => e.from.hasParent(o.toWall)));
    i ? i.associatedWall  &&  (!o.associatedWall  ||  o.dist < i.dist)  &&  (m.xRemove(i), m.push(o)) : m.push(o)
}));
const y = [];
for (let e = 0, t = m.length; e < t; e++) {

    const t = m[e],
    o = {

        id: HSCore.Util.IDGenerator.generate(void 0, HSCore.Util.IDGeneratorType.Entity),
        from: t.from,
        to: t.to,
        direction: i.Vec2.fromCoordinate(t.to).subtract(t.from),
        fromWall: t.fromWall,
        toWall: t.toWall,
        associatedWall: t.associatedWall,
        associatedLerp: t.lerp
    };
y.push(o)
}
return y
},
getParentWalls(e) {

    const t = [];
    if (!e) return t;
    for (const o in e.parents) {

        const i = e.parents[o];
        i instanceof r.Wall  &&  !t.includes(i)  &&  t.push(i)
    }
return t
},
updateLoopByPoints(e, o) {

    const i = e ? e.getLoopVertices() : [];
    if (o.length   == =  i.length) {

        for (let e = 0; e < o.length; ++e) {

            const t = o[e];
            i[e].set(t.x, t.y, t.z  ||  0)
        }
    return e
}
return t.LoopUtil.createModelLoop(o)
},
createModelLoop(e) {

    const t = e.map((e => a.Vertex.create(e.x, e.y, e.z  ||  0)));
    return s.Loop.createFromPoints(t)
}
}
}
