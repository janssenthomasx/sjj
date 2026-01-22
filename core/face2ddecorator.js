/**
 * Module: Face2dDecorator
 * Original ID: 93159
 * Exports: Face2dDecorator
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Face2dDecorator = void 0;
const i = o(59145);
t.Face2dDecorator = class {

    constructor(e) {

        this._face2d = e
    }
findCurvesToRemove() {

    const e = this._face2d,
    {

        curves: t
    } = e.outerLoop,
o = [],
n = new Map;
for (const i of t) {

    if (i.isbackground) continue;
    const t = Object.values(i.parents).map((e => e.getUniqueParent())).filter((t => t  !=  e)).filter((e => !0   == =  this.isPolygonOuterWireHasIdenticalCurve(e))),
    r = t.length > 0 ? t[0] : void 0;
    r ? (n.has(r)  ||  n.set(r, []), n.get(r).push(i)) : o.push(i)
}
if (o.length > 0) return o;
const r = [],
a = [];
for (const t of n.keys()) {

    const o = (0, i.getBounds)(t.outerLoop.getDiscretePoints());
    o  &&  (0, i.isPolygonInBound)(e.outerLoop.getDiscretePoints(), o) ? r.push(t) : a.push(t)
}
if (r.length > 0) {

    const e = r.length,
    t = new Array(e).fill(0);
    for (let o = 0; o < e; ++o) {

        const n = (0, i.getBounds)(r[o].outerLoop.getDiscretePoints());
        for (let a = 0; a < e; ++a) o  ! ==   a  &&  n  &&  (0, i.isPolygonInBound)(r[a].outerLoop.getDiscretePoints(), n)  &&  t[o]++
    }
const o = Array.from(new Set(t)).sort();
for (const i of o) {

    const o = [];
    for (let a = 0; a < e; a++) t[a]   == =  i  &&  o.push(...n.get(r[a]));
    if (o.length > 0) return o
}
}
if (a.length > 0) {

    const e = [];
    for (const t of a) e.push(...n.get(t));
    if (e.length > 0) return e
}
return []
}
isPolygonOuterWireHasIdenticalCurve(e) {

    const t = this._face2d;
    for (const o of e.outerLoop.curves)
    for (const e of t.outerLoop.curves)
    if (o.id   == =  e.id) return !0;
    return !1
}
}
}
