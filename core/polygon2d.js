/**
 * Module: Polygon2d
 * Original ID: 47816
 * Exports: Polygon2d
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.isPolygon2dDumpDataArray = t.isPolygon2dDumpData = t.Polygon2d = void 0;
const i = o(99123),
n = o(48234);
class r {

    constructor() {

        this.outer = new i.PolyCurve2d,
        this.holes = []
    }
static create(e) {

    const t = new r;
    return t.load(e),
    t
}
assign(e) {

    this.outer.assign(e.outer),
    (0, n.resizeArray)(this.holes, e.holes.length, (() => new i.PolyCurve2d));
    for (let t = 0; t < this.holes.length; t++) this.holes[t].assign(e.holes[t])
}
load(e) {

    this.outer.load(e.outer),
    (0, n.resizeArray)(this.holes, e.holes.length, (() => new i.PolyCurve2d));
    for (let t = 0; t < this.holes.length; t++) this.holes[t].load(e.holes[t])
}
dump() {

    return {

        outer: this.outer.dump(),
        holes: this.holes.map((e => e.dump()))
    }
}
clone() {

    const e = new r;
    return e.load(this.dump()),
    e
}
setFromDiscretePolygon(e) {

    this.outer.setFromPoints(e.outer),
    (0, n.resizeArray)(this.holes, e.holes.length, (() => new i.PolyCurve2d));
    for (let t = 0; t < this.holes.length; t++) this.holes[t].setFromPoints(e.holes[t])
}
toDiscretePolygon(e = {
}) {

return {

    outer: this.outer.getDiscretePoints(e),
    holes: this.holes.map((t => t.getDiscretePoints(e)))
}
}
isPointInside(e, t = !0, o = HSConstants.Constants.TOLERANCE) {

    if (t  &&  this.isPointOnOutline(e, o)) return !0;
    const i = [];
    for (const t of [this.outer, ...this.holes])
    for (const o of t.curves) {

        const t = o.hLineIntersections(e.y);
        i.xPushCollection(t)
    }
let n = !1;
for (const t of i) t.x > e.x  &&  (n = !n);
return n
}
isPointOnOutline(e, t = HSConstants.Constants.TOLERANCE) {

    for (const o of [this.outer, ...this.holes])
    for (const i of o.curves)
    if (i.isPointOnCurve(e, t)) return !0;
    return !1
}
isSamePolygon2d(e, t = HSConstants.Constants.TOLERANCE) {

    return this   == =  e  ||  !!this.outer.isSamePolyCurve(e.outer, t)  &&  (0, n.isSameArray)(this.holes, e.holes, !1, ((e, o) => e.isSamePolyCurve(o, t)))
}
static assignArray(e, t) {

    (0, n.resizeArray)(e, t.length, (() => new r));
    for (let o = 0; o < e.length; o++) e[o].assign(t[o])
}
static loadArray(e, t) {

    (0, n.resizeArray)(e, t.length, (() => new r));
    for (let o = 0; o < e.length; o++) e[o].load(t[o])
}
}

function a(e) {

    if (!e) return !1;
    if (!(0, i.isPolyCurve2dDumpData)(e.outer)) return !1;
    if (!Array.isArray(e.holes)) return !1;
    for (const t of e.holes)
    if (!(0, i.isPolyCurve2dDumpData)(t)) return !1;
    return !0
}
t.Polygon2d = r,
t.isPolygon2dDumpData = a,
t.isPolygon2dDumpDataArray = function (e) {

    if (!Array.isArray(e)) return !1;
    for (const t of e)
    if (!a(t)) return !1;
    return !0
}
}
