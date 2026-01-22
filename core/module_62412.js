/**
 * Module: module_62412
 * Original ID: 62412
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        Arrangement: () => p,
        LoopFinder: () => d,
        LoopUtil: () => f
    }),
o(68396),
o(4155),
o(60537),
o(33307),
o(53209),
o(37475),
o(58206),
o(89090),
o(37343),
o(61227),
o(77805),
o(86352),
o(4968),
o(2121),
o(10993),
o(53399),
o(36410),
o(91334),
o(61392),
o(62073),
o(12944),
o(43807),
o(52884),
o(83630),
o(38776);
var i = o(59145),
n = o(386),
r = o(11502),
a = o(41464),
s = o(55256),
l = o(41861);
class c {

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

const t = [];
return e.forEach((e => {

    void 0  ! ==   e.edgeID  &&  t.push(e.edgeID)
})), f.cleanupLoopArray(t)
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
class d {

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
        if (t  &&  o) return t.isCCW()  ! ==   o.isCCW()
    }))
}
getIsolateEdges() {

    return this.edges.filter((e => {

        const t = e.halfEdge1.loop,
        o = e.halfEdge2.loop;
        if (t  &&  o) return !t.isCCW()  &&  !o.isCCW()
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

    let o = new c;
    o.addHalfEdge(e.halfEdge1),
    e.halfEdge1.loop = o,
    t.add(o),
    o = new c,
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
    const o = new c;
    for (; t;) {

        const i = this._outHalfEdges(t.to),
        n = this._findNextOutHalfEdge(t, i);
        if (!n) break;
        if (n   == =  e) break;
        if (l.Logger.console.assert(!n.loop, "Something wrong , we search into another loop?"), n.loop) break;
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

function h(e) {

    let t;
    if (HSCore.Util.Wall.isArcWall(e)) t = WallUtil.toArcCurve(e);
    else {

        const o = GeLib.VectorUtils.toTHREEVector3(e.from),
        i = GeLib.VectorUtils.toTHREEVector3(e.to);
        t = new THREE.Line3(o, i)
    }
return t
}

function u(e, t) {

    const o = GeLib.VectorUtils.toTHREEVector3(e);
    if (t instanceof THREE.ArcCurve) {

        if (GeLib.ArcUtils.isPointOnArc(t, o)) return GeLib.ArcUtils.getParameter(t, o)
    } else if (t instanceof THREE.Line3  &&  GeLib.LineUtils.isPointOnLineSegment(o, t)) return t.closestPointToPointParameter(o)
}
class g {

    constructor(e, t, o) {

        this.x = e,
        this.y = t,
        this.id = o
    }
}
class p {

    constructor() {

        this.vertices = [],
        this.sourceEdges = [],
        this.loopFinder = void 0
    }
_createVertex(e) {

    const t = new g(e.x, e.y, this.vertices.length);
    return this.vertices.push(t),
    t
}
_findPointOnVertex(e) {

    let t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : .001;
    for (const o of this.vertices)
    if (HSCore.Util.Math.isSamePoint(o, e, t)) return o
}
_findPointOnEdges(e) {

    function t(e, t) {

        let o = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 1e-6;
        const i = t.verticesOnEdge.reduce(((t, o) => Math.abs(t.lerp - e) < Math.abs(o.lerp - e) ? t : o));
        if (i  &&  Math.abs(i.lerp - e) < o) return i
    }
const o = [];
for (const i of this.sourceEdges) {

    const n = u(e, i.curve);
    if (void 0  ! ==   n  &&  n  >=  0  &&  n  <=  1) {

        const e = t(n, i);
        o.push({

            sourceEdge: i,
            lerp: n,
            vertexOnEdge: e
        })
}
}
return o
}
insertPoint(e, t) {

    let o = this._findPointOnVertex(e);
    if (o) return o;
    const i = this._findPointOnEdges(e),
    n = new Set;
    for (const e of i) e.vertexOnEdge  &&  n.add(e.vertexOnEdge.vertex);
    l.Logger.console.assert(n.size < 2, "warning: more than 2 vertices are close enough but not merged to be one"),
    o = n.size > 0 ? n.values().next() : this._createVertex(e);
    for (const e of i) {

        const t = e.lerp;
        e.vertexOnEdge ? (e.vertexOnEdge.vertex = o, e.vertexOnEdge.lerp = t) : e.sourceEdge.verticesOnEdge.push({

            vertex: o,
            lerp: t
        })
}
return this.loopFinder = void 0,
o.customData = t,
o
}
insertEdge(e, t, o, i) {

    function n(e, t, o) {

        !e.some((e => e.vertex   == =  t))  &&  e.push({

            vertex: t,
            lerp: o
        })
}
const r = [];
r.push({

    vertex: e,
    lerp: 0
}),
r.push({

    vertex: t,
    lerp: 1
});
for (const e of this.sourceEdges) {

    const t = GeLib.CurveUtils.getIntersectionInfo(o, e.curve);
    if (t) {

        const o = t.intersects.length;
        for (let i = 0; i < o; i++) {

            const o = this.insertPoint(t.intersects[i]),
            a = t.thisParams[i],
            s = t.thatParams[i];
            a > 0  &&  a < 1  &&  s > 0  &&  s < 1  &&  (n(r, o, a), n(e.verticesOnEdge, o, s))
        }
}
}
const a = {

    customData: i,
    curve: o,
    verticesOnEdge: r
};
this.sourceEdges.push(a),
this.loopFinder = void 0
}
insertPath(e, t, o) {

    const i = e.map((e => this.insertPoint(e, o)));
    for (let t = 0; t < e.length - 1; t++) {

        const n = h({

            from: e[t],
            to: e[t + 1]
        });
    this.insertEdge(i[t], i[t + 1], n, o)
}
if (e.length > 3  &&  t) {

    const t = h({

        from: e[e.length - 1],
        to: e[0]
    });
this.insertEdge(i[e.length - 1], i[0], t, o)
}
}
getRegions() {

    if (!this.loopFinder) {

        const e = [];
        for (const t of this.sourceEdges) {

            t.verticesOnEdge.sort(((e, t) => e.lerp - t.lerp));
            for (let o = 0; o < t.verticesOnEdge.length - 1; o++) {

                const i = t.verticesOnEdge[o].vertex,
                n = t.verticesOnEdge[o + 1].vertex;
                if (!e.some((e => e.halfEdge1.from   == =  i  &&  e.halfEdge1.to   == =  n  ||  e.halfEdge2.from   == =  i  &&  e.halfEdge2.to   == =  n))) {

                    const o = {

                        from: i,
                        to: n,
                        edgeID: t,
                        direction: {

                            x: n.x - i.x,
                            y: n.y - i.y
                        }
                },
            r = {

                from: n,
                to: i,
                edgeID: t,
                direction: {

                    x: i.x - n.x,
                    y: i.y - n.y
                }
        };
    o.partner = r,
    r.partner = o,
    e.push({

        halfEdge1: o,
        halfEdge2: r
    })
}
}
}
this.loopFinder = new d(e)
}
const e = [];
return this.loopFinder.getCCWLoops().forEach((t => {

    const o = t.loopPoints,
    i = [];
    t.children.forEach((e => {

        i.push(e.loopPoints)
    })), e.push({

    outer: o,
    holes: i
})
})),
e
}
}
const f = {

    getSurfaceByLoop(e) {

        const t = HSCore.Util.TgWall.getWorldToLocal(e.toDiscretePolygon()),
        o = (new s.Matrix4).fromArray(t.toArray()).inversed(),
        i = o.getBasicVec(0),
        n = o.getBasicVec(1),
        r = o.getBasicVec(3);
        return new s.Plane(r, i, n)
    },
cleanupLoopArray(e) {

    let t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : function (e, t) {

        return e   == =  t
    };
if (!e) return;
const o = [];
for (const i of e) o.length < 1 ? o.push(i) : t(i, o[o.length - 1])  ||  o.push(i);
return o.length > 1  &&  t(o[0], o[o.length - 1])  &&  o.pop(),
o
},
isSameLoop(e, t) {

    let o = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : function (e, t) {

        return e   == =  t
    };
const i = e.length;
if (t.length  ! ==   i) return !1;
if (i > 0) {

    let n = -1;
    for (let r = 0; r < i; r++) o(e[0], t[r])  &&  (n = r);
    if (n < 0) return !1;
    for (let r = 1; r < i; r++) {

        const a = (r + n) % i;
        if (!o(e[r], t[a])) return !1
    }
}
return !0
},
createModelLoop(e) {

    let t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : [];
    const o = e.map((e => n.Vertex.create(e.x, e.y, e.z  ||  0)));
    return r.Loop.createFromPoints(o, t)
},
updateLoopPoints(e, t) {

    const o = e.getLoopVertices();
    if (o.length   == =  t.length) {

        const e = function (e, t) {

            for (let o = 0; o < e.length; o++)
            for (let i = 0; i < t.length; i++)
            if (HSCore.Util.Math.isSamePoint(e[o], t[i])) return i - o;
            return 0
        }(o, t),
    i = o.length;
    for (let n = 0; n < i; n++) {

        const r = o[n],
        a = t[(n + e + i) % i];
        r.set(a.x, a.y, a.z  ||  0)
    }
return !0
}
return !1
},
updateLoopByPoints(e, t) {

    const o = e ? e.getLoopVertices() : [];
    if (t.length   == =  o.length) {

        for (let e = 0; e < t.length; ++e) {

            const i = t[e];
            o[e].set(i.x, i.y, i.z  ||  0)
        }
    return e
}
return HSCore.Util.Loop.createModelLoop(t)
},
getLoopFinder(e) {

    const t = HSCore.Doc.getDocManager().associationManager,
    o = [];

    function i(e, t) {

        for (const i of o) {

            if (i.halfEdge1.from   == =  e  &&  i.halfEdge1.to   == =  t) return !0;
            if (i.halfEdge2.from   == =  e  &&  i.halfEdge2.to   == =  t) return !0
        }
    return !1
}
const n = new Map;

function r(e) {

    let t;
    return n.has(e) ? t = n.get(e) : (t = [], n.set(e, t)),
    t
}

function s(e) {

    const o = e.associatedEdge  ||  (e => {

        const o = t.getEntityByTarget(e, !1);
        if (o instanceof a.Wall) return o
    })(e);
if (o) {

    const t = HSCore.Util.Math.getLerpNumber(o.from, o.to, e);
    if (l.Logger.console.assert(t  >=  0  &&  t  <=  1, "vertex is not on the edge but associated with it"), t < -1e-6  ||  t > 1.000001) return;
    const i = r(o);
    i.some((t => t.vertex   == =  e))  ||  i.push({

        vertex: e,
        lerp: t
    })
}
}
for (const t of e) {

    const e = {

        vertex: t.from,
        lerp: 0
    },
o = {

    vertex: t.to,
    lerp: 1
};
r(t).push(e, o),
s(t.from),
s(t.to)
}
for (const [e, t] of n) {

    t.sort(((e, t) => e.lerp - t.lerp));
    for (let n = 0; n < t.length - 1; n++) {

        const r = t[n].vertex,
        a = t[n + 1].vertex,
        s = {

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
i(r, a) ? assert(!1, "duplicate edge", "HSCore.Util") : o.push({

    halfEdge1: s,
    halfEdge2: l,
    edge: e
})
}
}
return new d(o)
},
getLoopPoints(e) {

    const t = [];
    return e.forEachCoEdge((e => {

        const o = e.from,
        i = {

            x: o.x,
            y: o.y,
            z: o.z
        },
    n = e.arcInfo;
    n  &&  (i.arcInfo = n), e.edge  &&  (e.edge.isSplitEdge  ||  e.edge.isInnerEdge)  &&  (i.splitEdgeInfo = {

        isSplitEdge: e.edge.isSplitEdge,
        isInnerEdge: e.edge.isInnerEdge
    }), t.push(i)
})),
t
},
getLayerWallLoops(e) {

    if (!e) return new d([]);
    const t = HSCore.Doc.getDocManager().associationManager,
    o = [];

    function i(e, t) {

        for (const i of o) {

            if (i.halfEdge1.from   == =  e  &&  i.halfEdge1.to   == =  t) return !0;
            if (i.halfEdge2.from   == =  e  &&  i.halfEdge2.to   == =  t) return !0
        }
    return !1
}
const n = new Map;

function r(e) {

    let t;
    return n.has(e) ? t = n.get(e) : (t = [], n.set(e, t)),
    t
}

function s(e) {

    const o = t.getEntityByTarget(e, !1);
    if (o instanceof a.Wall  &&  o.verify()) {

        const t = HSCore.Util.Math.getLerpNumber(o.from, o.to, e);
        if (assert(t  >=  0  &&  t  <=  1, "vertex ".concat(e.id, " is not on the wall ").concat(o.id, " but associated with it"), "HSCore.Util"), t < -1e-6  ||  t > 1.000001) return;
        const i = r(o);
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
r(e).push(t, o), s(e.from), s(e.to)
}));
const l = HSCore.Util.Math.isSamePoint,
c = this._getFakeConnectingWalls(e);
for (let e = 0, t = c.length; e < t; e++) {

    const t = c[e],
    o = {

        vertex: t.from,
        lerp: 0
    },
i = {

    vertex: t.to,
    lerp: 1
};
l(o.vertex, i.vertex) ? r(t.toWall).push(o) : (r(t).push(o, i), !t.associatedWall  ||  n.has(t.associatedWall)  &&  n.get(t.associatedWall).some((e => l(e, t.to)))  ||  r(t.associatedWall).push({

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
return new d(o)
},
_getFakeConnectingWalls: e => [],
cleanupLoop(e) {

    const t = HSCore.Util.Math.isSamePoint,
    o = HSCore.Util.Math.isParallel,
    i = HSCore.Util.Edge,
    n = HSCore.Util.Point,
    r = (e, t) => {

        e  ! ==   t  &&  n.getParentEdges(e).forEach((o => {

            o.from   == =  e ? o.from = t : o.to   == =  e  &&  (o.to = t)
        }))
},
a = e => {

    for (const t in e.parents) {

        const o = e.parents[t];
        if (!o) continue;
        const n = i.getCoEdgeLoop(o);
        n  &&  n.removeCoEdge(o)
    }
},
s = (e, t) => {

    if (e  &&  e  &&  e  ! ==   t) return Array.from(new Set([e.from, e.to, t.from, t.to])).find((o => {

        const i = Object.keys(o.parents);
        return 2   == =  i.length  &&  i.includes(e.id)  &&  i.includes(t.id)
    }))
},
l = (e, t) => {

    if (e.edge.isSplitEdge  ||  t.edge.isSplitEdge) return !1;
    const i = e.edge,
    n = t.edge;
    return !!s(i, n)  &&  o(i.from, i.to, n.from, n.to)
};
let c = e.root,
d = c.prev;
for (; c;) {

    if (t(c.from, c.to)) {

        const e = c.edge;
        let t,
        o;
        c = c.next,
        e.from.id < e.to.id ? (t = e.from, o = e.to) : (t = e.to, o = e.from),
        r(o, t),
        a(e)
    } else if (d  &&  l(d, c)) {

    const e = d.edge,
    t = c.edge;
    let o,
    i;
    e.id < t.id ? (o = t, i = d) : (o = e, i = c),
    c = c.next;
    const n = s(e, t);
    r(n, o.from   == =  n ? o.to : o.from),
    a(o),
    d = i
} else d = c,
c = c.next;
if (c   == =  e.root) break
}
},
isSelfIntersect(e) {

    const t = e.length;
    for (let o = 0; o < t - 2; ++o) {

        const i = e[o],
        n = e[o + 1],
        r = 0  ==  o ? t - 1 : t;
        for (let a = o + 2; a < r; ++a) {

            const o = e[a],
            r = e[(a + 1) % t];
            if (HSCore.Util.Math.segmentSegmentIntersection(i, n, o, r)) return !0
        }
}
return !1
},
getVertexLoops(e) {

    const t = {
    };
return e  &&  e instanceof HSCore.Model.Vertex  &&  Object.values(e.parents).forEach((e => {

    if (!(e instanceof HSCore.Model.Edge)) return;
    const o = e;
    HSCore.Util.Edge.getEdgeLoops(o).forEach((e => {

        t[e.id] = e
    }))
})),
Object.values(t)
},
LoopFinder: d,
Arrangement: p
}
}
