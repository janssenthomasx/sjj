/**
 * Module: ExtraordinaryCircleArc2d
 * Original ID: 88143
 * Exports: ExtraordinaryCircleArc2d
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ExtraordinaryCircleArc2d = void 0;
const i = o(55256),
n = o(35656),
r = o(26749);
class a extends n.ExtraordinaryCurve2d {

    constructor(e, t, o, i) {

        super(),
        this._from = e  ||  new r.ExtraordinaryPoint2d,
        this._to = t  ||  new r.ExtraordinaryPoint2d,
        this._center = o  ||  new r.ExtraordinaryPoint2d,
        this._isCCW = i  ||  !1
    }
static create(e, t, o, i) {

    return new a(e, t, o, i)
}
get from() {

    return this._from
}
setFrom(e) {

    this._from = e
}
get to() {

    return this._to
}
setTo(e) {

    this._to = e
}
get isCCW() {

    return this._isCCW
}
setCCW(e) {

    this._isCCW = e
}
get radius() {

    return new i.Vector2(this._center).distanceTo(this._from)
}
get center() {

    return this._center
}
setCenter(e) {

    this._center = e
}
get sagitta() {

    const e = this.toMathCurve().getArcType(),
    t = .5 * new i.Line2d(this.from, this.to).getLength();
    return this.radius + (e   == =  i.ArcType.SmallArc ? -1 : 1) * Math.sqrt(Math.abs(this.radius * this.radius - t * t))
}
split(e) {

    return {

        curve1: a.create(this._from, e, this._center, this._isCCW),
        curve2: a.create(e, this._to, this._center, this._isCCW)
    }
}
toMathCurve() {

    return i.Arc2d.makeArcByStartEndPoints(this.center, this.from, this.to, this.isCCW)
}
}
t.ExtraordinaryCircleArc2d = a
}
