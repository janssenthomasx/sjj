/**
 * Module: EdgeUtil
 * Original ID: 40504
 * Exports: EdgeUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EdgeUtil = void 0;
const i = o(59145),
n = o(61009),
r = o(7764),
a = o(11502),
s = {

    toTHREECurve(e) {

        if (this.isArcEdge(e)) {

            const t = e.curve,
            o = GeLib.VectorUtils.toTHREEVector3(t.getCenter()),
            i = GeLib.VectorUtils.toTHREEVector3(e.from),
            n = GeLib.VectorUtils.toTHREEVector3(e.to);
            return i.z = n.z = o.z = 0,
            GeLib.ArcUtils.createArcFromPoints(i, n, o, e.radius, e.clockwise)
        } {

        const t = GeLib.VectorUtils.toTHREEVector3(e.from),
        o = GeLib.VectorUtils.toTHREEVector3(e.to);
        return new THREE.Line3(t, o)
    }
},
getCoEdgeLoop(e) {

    if (e  &&  e instanceof r.CoEdge) {

        const t = e.getUniqueParent();
        if (t  &&  t instanceof a.Loop) return t
    }
},
getEdgeLoops(e) {

    const t = [];
    let o,
    i = e.coedge;
    return i  &&  (o = this.getCoEdgeLoop(i), o  &&  t.push(o), i = i.partner, i  &&  (o = this.getCoEdgeLoop(i), o  &&  t.push(o))),
    t
},
insertEdgeAtEndPoint(e, t) {

    const o = t ? e.from : e.to,
    i = HSCore.Model.Vertex.create(o.x, o.y, o.z);
    let n;
    const r = [];
    for (const a in e.parents) {

        const s = e.parents[a];
        if (!s) continue;
        const l = s.reversed ? !t : t,
        c = l ? o : i,
        d = l ? i : o,
        h = HSCore.Model.CoEdge.create(c, d);
        n ? assert(n   == =  h.edge, "insertEdgeAtEndPoint", "HSCore.Util") : n = h.edge,
        l ? s.from = h.to : s.to = h.from;
        const u = this.getCoEdgeLoop(s);
        u  &&  (l ? u.appendCoEdge(h, s.prev) : u.appendCoEdge(h, s)),
        r.push(h)
    }
return {

    newVertex: i,
    newEdge: n,
    newCoEdges: r
}
},
insertEdgeAtFromToPoint(e, t) {

    const o = t ? e.from : e.to;
    return this.insertPointOnCoEdge(e, o, t)
},
insertPointOnCoEdge(e, t, o) {

    const i = HSCore.Model.Vertex.create(t.x, t.y, t.z),
    n = o ? e.from : i,
    r = o ? i : e.to,
    a = HSCore.Model.CoEdge.create(n, r);
    o ? e.from = a.to : e.to = a.from;
    const s = this.getCoEdgeLoop(e);
    if (s  &&  (o ? s.appendCoEdge(a, e.prev) : s.appendCoEdge(a, e)), e.partner) {

        const t = this.getCoEdgeLoop(e.partner),
        i = HSCore.Model.CoEdge.create(r, n);
        o ? null  ==  t  ||  t.appendCoEdge(i, e.partner) : null  ==  t  ||  t.appendCoEdge(i, e.partner.prev)
    }
return {

    newVertex: i,
    newCoEdge: a
}
},
insertPointsOnCoEdge(e, t, o) {

    const i = [],
    n = [];
    for (const r of t) {

        const {

            newVertex: t,
            newCoEdge: a
        } = this.insertPointOnCoEdge(e, r, o);
    i.push(a),
    n.push(t),
    o  ||  (e = a)
}
return {

    newVertices: n,
    newCoEdges: i
}
},
isPointOnCoEdge(e, t) {

    return this.isPointOnEdge(e.edge, t)
},
isPointOnEdge(e, t, o = !0) {

    const n = this.toTHREECurve(e),
    r = GeLib.VectorUtils.toTHREEVector3(t);
    return o  &&  (r.z = e.from.z),
    i.isPointOnCurve(r, n)
},
isArcEdge: e => e instanceof n.Edge  &&  e.isArcEdge()
};
t.EdgeUtil = s
}
