/**
 * Module: ExtraordinaryLine2d
 * Original ID: 63905
 * Exports: ExtraordinaryLine2d
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ExtraordinaryLine2d = void 0;
const i = o(55256),
n = o(35656),
r = o(26749);
class a extends n.ExtraordinaryCurve2d {

    constructor(e, t) {

        super(),
        this._from = e  ||  new r.ExtraordinaryPoint2d,
        this._to = t  ||  new r.ExtraordinaryPoint2d
    }
static create(e, t) {

    return new a(e, t)
}
get from() {

    return this._from
}
get to() {

    return this._to
}
setFrom(e) {

    this._from = e
}
setTo(e) {

    this._to = e
}
split(e) {

    return {

        curve1: a.create(this._from, e),
        curve2: a.create(e, this._to)
    }
}
toMathCurve() {

    return new i.Line2d(this.from, this.to)
}
}
t.ExtraordinaryLine2d = a
}
