/**
 * Module: ExtraordinaryCircle2d
 * Original ID: 18687
 * Exports: ExtraordinaryCircle2d
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ExtraordinaryCircle2d = void 0;
const i = o(55256),
n = o(35656),
r = o(26749);
class a extends n.ExtraordinaryCurve2d {

    constructor(e, t, o) {

        super(),
        this._center = o  ||  new r.ExtraordinaryPoint2d,
        this._radius = e,
        this._isCCW = t
    }
static create(e, t, o) {

    return new a(t, o, e)
}
get isCCW() {

    return this._isCCW
}
setCCW(e) {

    this._isCCW = e
}
get radius() {

    return this._radius
}
setRadius(e) {

    this._radius = e
}
get center() {

    return this._center
}
setCenter(e) {

    this._center = e
}
toMathCurve() {

    return i.Arc2d.makeArcByStartEndAngles(this.center, this.radius, 0, 2 * Math.PI, this.isCCW)
}
}
t.ExtraordinaryCircle2d = a
}
