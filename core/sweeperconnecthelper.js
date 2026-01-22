/**
 * Module: SweeperConnectHelper
 * Original ID: 73592
 * Exports: SweeperConnectHelper
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SweeperConnectHelper = void 0;
const i = o(41861);
class n {

    findRelatedMoldings(e, t, o) {

        return this.findRelatedSweepers(e, t, o)
    }
findRelatedLightSlots(e, t, o) {

    return this.findRelatedSweepers(e, t, o)
}
findRelatedLightBands(e, t, o) {

    return this.findRelatedSweepers(e, t, o)
}
findRelatedSweepers(e, t, o) {

    const i = {

        connect: [],
        overlaped: [],
        disconnected: []
    };
return i.overlaped = this.findOverlapSweepers(e, o),
0   == =  o.filter((e => !i.overlaped.includes(e))).length  ||  (i.connect = this.findSweepConnectedSweepers(e, t, o)),
i
}
findOverlapSweepers(e, t) {

    const o = [];
    if (0   == =  t.length) return o;
    for (const i of t) i.path.map((e => e.tag)).includes(e)  &&  o.push(i);
    return o
}
findSweepConnectedSweepers(e, t, o) {

    const n = [];
    if (0   == =  o.length) return n;
    const r = this.findCoedgeByTag(e, t);
    if (!r) return i.Logger.console.assert(!1, "specified coedge is not existing, please check!"),
    n;
    const a = this.findConnectedCoedges(r, t),
    s = [];
    for (const e of a) this.judgeContinousSweep(r, e)  &&  s.push(e);
    const l = [],
    c = r.getStartVertex().getPoint(),
    d = r.getEndVertex().getPoint(),
    h = [c,
        d],
    u = this.getInversedCoedge(r);
    for (const e of o) {

        const t = e.path.map((e => e.tag));
        if (!u  ||  t[0]  ! ==   u.tag  &&  t[t.length - 1]  ! ==   u.tag)
        for (const o of s)
        if (t[0]   == =  o.tag  ||  t[t.length - 1]   == =  o.tag) {

            const t = e.getSweepPath3D(),
            o = t[0].getStartPt(),
            i = t[t.length - 1].getEndPt(),
            n = t.map((e => [e.getStartPt(), e.getEndPt()])).flat();
            if (l.forEach((e => {

                e.getSweepPath3D().forEach((e => {

                    n.push(e.getStartPt()), n.push(e.getEndPt())
                }))
        })), n.push(c), n.push(d), !o.equals(i)  &&  (h.some((e => e.equals(o)))  ||  h.some((e => e.equals(i))))) {

        let t = !0;
        n.forEach((e => {

            n.filter((t => e.equals(t))).length > 2  &&  (t = !1)
        })),
    t  &&  l.push(e)
}
}
}
return l
}
judgeContinousSweep(e, t) {

    const o = e.getCurve().clone(),
    i = t.getCurve().clone(),
    n = o.getStartPt(),
    r = o.getEndPt(),
    a = i.getStartPt(),
    s = i.getEndPt();
    n.equals(a) ? o.reverse() : n.equals(s) ? (o.reverse(), i.reverse()) : r.equals(s)  &&  i.reverse();
    const l = o.getEndTangent().normalize(),
    c = i.getStartTangent().normalize(),
    d = e.getFace().getSurface(),
    h = t.getFace().getSurface(),
    u = d.getUVAt(o.getEndPt()),
    g = h.getUVAt(i.getStartPt()),
    p = e.getFace().getNormAt(u).normalize(),
    f = t.getFace().getNormAt(g).normalize();
    if (p.isSameDirection(f)) return !0;
    {

        const e = p.clone().cross(f.clone()),
        t = l.clone().cross(c.clone());
        if (e.equals(t)) return !0
    }
return !1
}
findConnectedCoedges(e, t) {

    let o = [];
    const i = e.getStartVertex().getPoint(),
    n = e.getEndVertex().getPoint();
    return o = o.concat(this.findConnectedCoedgesByPoint(i, t)),
    o = o.concat(this.findConnectedCoedgesByPoint(n, t)),
    o = o.filter((t => {

        var o, i;
        return (null   == =  (o = t.getEdge())  ||  void 0   == =  o ? void 0 : o.tag)  ! ==   (null   == =  (i = e.getEdge())  ||  void 0   == =  i ? void 0 : i.tag)
    })),
o
}
findConnectedCoedgesByPoint(e, t) {

    let o = [];
    if (0   == =  t.length) return o;
    let i = [];
    for (const e of t) i = i.concat(e.getEdges());
    for (const t of i) {

        const i = t.getStartVertex().getPoint(),
        n = t.getEndVertex().getPoint();
        (i.equals(e)  ||  n.equals(e))  &&  (o = o.concat(t.getCoedge3ds()))
    }
return o
}
findCoedgeByTag(e, t) {

    let o;
    return t.forEach((t => {

        t.getEdges().forEach((t => {

            const i = t.getCoedge3ds();
            for (const t of i) t.tag   == =  e  &&  (o = t)
        }))
})),
o
}
getInversedCoedge(e) {

    let t;
    const o = e.getEdge();
    if (!o) return;
    const i = o.getCoedge3ds().filter((t => t.tag  ! ==   e.tag));
    return i.length > 0  &&  (t = i[0]),
    t
}
static getInstance() {

    return this._instance  ||  (this._instance = new n),
    this._instance
}
}
t.SweeperConnectHelper = n
}
