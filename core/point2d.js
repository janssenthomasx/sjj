/**
 * Module: Point2d
 * Original ID: 65280
 * Exports: Point2d
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.clonePoint2ds = t.isIPoint2dArrayArray = t.isIPoint2dArray = t.isIPoint2d = t.Point2d = void 0;
const i = o(42768),
n = o(97842);
class r {

    constructor(e = 0, t = 0) {

        this.x = e,
        this.y = t
    }
static create(e) {

    return new r(e.x, e.y)
}
set(e, t) {

    this.x = e,
    this.y = t
}
getType() {

    return i.GeometryObjectType.Point2d
}
assign(e) {

    this.set(e.x, e.y)
}
dump() {

    return [this.x,
        this.y]
}
load(e) {

    this.assign(e)
}
clone() {

    return r.create(this)
}
}

function a(e) {

    return !!e  &&  (0, n.isNumber)(e.x)  &&  (0, n.isNumber)(e.y)
}

function s(e) {

    if (!Array.isArray(e)) return !1;
    for (const t of e)
    if (!a(t)) return !1;
    return !0
}
t.Point2d = r,
t.isIPoint2d = a,
t.isIPoint2dArray = s,
t.isIPoint2dArrayArray = function (e) {

    if (!Array.isArray(e)) return !1;
    for (const t of e)
    if (!s(t)) return !1;
    return !0
},
t.clonePoint2ds = function (e) {

    return e ? e.map((e => ({

        x: e.x,
        y: e.y
    }))) : e
}
}
