/**
 * Module: CopyHelper
 * Original ID: 45950
 * Exports: CopyHelper
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CopyHelper = void 0;
const i = o(55256),
n = o(41861);
class r {

    calcMatchingCoedgePath(e, t, o) {

        const i = [];
        if (e.getFaces().length  ! ==   o.getFaces().length) return [];
        if (e.getEdges().length  ! ==   o.getEdges().length) return [];
        if (e.getVertexs().length  ! ==   o.getVertexs().length) return [];
        const r = this.getBrep2BrepMatrix(e, o);
        for (const a of t) {

            const t = this.getCoedgeByTag(e, a);
            if (!t) return n.Logger.console.assert(!1, "find matched coedge failed"),
            [];
            {

                const e = t.getFace();
                if (!e) return [];
                const a = this.getMatchingFace(e, o, r);
                if (!a) return n.Logger.console.assert(!1, "find matched face failed"),
                [];
                const s = this.getMatchingCoedge(t, a);
                if (!s) return n.Logger.console.assert(!1, "find matching coedge failed"),
                [];
                i.push(s.tag)
            }
    }
return i
}
calcMatchingFace(e, t, o) {

    if (e.getFaces().length  ! ==   o.getFaces().length) return;
    if (e.getEdges().length  ! ==   o.getEdges().length) return;
    if (e.getVertexs().length  ! ==   o.getVertexs().length) return;
    const i = this.getBrep2BrepMatrix(e, o),
    n = this.getFaceByTag(e, t);
    if (n) {

        const e = this.getMatchingFace(n, o, i);
        if (!e) return;
        return e.tag
    }
}
getMatchingFace(e, t, o) {

    const i = t.getFaces();
    for (const t of i)
    if (this.judgeSameFace(e, t, o)) return t
}
getMatchingCoedge(e, t) {

    const o = e.getCurve(),
    n = t.getCoedge3ds();
    for (const e of n) {

        const t = e.getCurve();
        if (o instanceof i.Line3d) {

            if (t instanceof i.Line3d) {

                const i = o.getStartPt(),
                n = o.getEndPt(),
                r = t.getStartPt(),
                a = t.getEndPt();
                if (this.pointInPTS(i, [r, a])  &&  this.pointInPTS(n, [r, a])) return e
            }
    } else if (o instanceof i.Arc3d  &&  t instanceof i.Arc3d) {

    const n = o.getCenter(),
    r = t.getCenter();
    if (n.equals(r)) {

        const n = o.getStartParam(),
        r = o.getEndParam(),
        a = t.getStartParam(),
        s = t.getEndParam(),
        l = new i.Tolerance;
        if (l.areParamEqual(n, a)  &&  l.areParamEqual(r, s)  ||  l.areParamEqual(n, s)  &&  l.areParamEqual(r, a)) return e
    }
}
}
}
judgeSameFace(e, t, o) {

    const i = e.getVertexes().map((e => e.getPoint().clone().transform(o))),
    n = t.getVertexes().map((e => e.getPoint().clone()));
    if (i.length  ! ==   n.length) return !1;
    const r = e.getCenterNorm(),
    a = t.getCenterNorm();
    if (!r.equals(a)) return !1;
    for (const e of i)
    if (!this.pointInPTS(e, n)) return !1;
    return !0
}
pointInPTS(e, t) {

    for (const o of t)
    if (o.equals(e)) return t = t.filter((e => e  ! ==   o)),
    !0;
    return !1
}
getCoedgeByTag(e, t) {

    const o = e.getFaces();
    for (const e of o) {

        const o = e.getCoedge3ds().filter((e => e.tag   == =  t));
        if (1   == =  o.length) return o[0]
    }
}
getFaceByTag(e, t) {

    const o = e.getFaces();
    for (const e of o)
    if (e.tag   == =  t) return e
}
getBrep2BrepMatrix(e, t) {

    const o = e.getBoundingBox(),
    n = t.getBoundingBox(),
    r = o.getCenter(),
    a = n.getCenter(),
    s = a.x - r.x,
    l = a.y - r.y,
    c = a.z - r.z;
    return i.Matrix4.makeTranslate({

        x: s,
        y: l,
        z: c
    })
}
static getInstance() {

    return r._instance  ||  (r._instance = new r),
    r._instance
}
}
t.CopyHelper = r
}
