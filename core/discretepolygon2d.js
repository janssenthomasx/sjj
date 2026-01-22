/**
 * Module: DiscretePolygon2d
 * Original ID: 1081
 * Exports: DiscretePolygon2d
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DiscretePolygon2d = t.isDiscretePolygon2dArrayData = t.isDiscretePolygon2dData = void 0;
const i = o(65280),
n = o(59145),
r = o(48234);

function a(e) {

    if (!e) return !1;
    const {

        outer: t,
        holes: o
    } = e;
return !!(0, i.isIPoint2dArray)(t)  &&  !!(0, i.isIPoint2dArrayArray)(o)
}

function s(e, t) {

    (0, r.resizeArray)(e, t.length, (() => new i.Point2d));
    for (let o = 0; o < e.length; o++) e[o].assign(t[o])
}
t.isDiscretePolygon2dData = a,
t.isDiscretePolygon2dArrayData = function (e) {

    if (!e) return !1;
    if (!Array.isArray(e)) return !1;
    for (const t of e)
    if (!a(t)) return !1;
    return !0
};
class l {

    constructor(e, t = []) {

        this.outer = [],
        this.holes = [],
        this.assign(e, t)
    }
static create(e, t = []) {

    return new l(e, t)
}
assign(e, t = []) {

    s(this.outer, e),
    function (e, t) {

        (0, r.resizeArray)(e, t.length, (() => new Array));
        for (let o = 0; o < e.length; o++) s(e[o], t[o])
    }(this.holes, t)
}
getArea() {

    return l.getArea([this])
}
getBound() {

    return l.getBound([this])
}
static isSamePolygon(e, t) {

    if (!(0, n.isSamePolygon2D)(e.outer, t.outer)) return !1;
    if (e.holes.length  ! ==   t.holes.length) return !1;
    for (const o of e.holes)
    if (!t.holes.find((e => (0, n.isSamePolygon2D)(o, e)))) return !1;
    return !0
}
static isSamePolygons(e, t) {

    if (e.length  ! ==   t.length) return !1;
    for (const o of e)
    if (!t.find((e => l.isSamePolygon(o, e)))) return !1;
    return !0
}
static getArea(e) {

    let t = 0;
    for (const o of e) {

        t  +=  GeLib.PolygonUtils.getArea(o.outer);
        for (const e of o.holes) t  -=  GeLib.PolygonUtils.getArea(e)
    }
return t
}
static getBound(e) {

    const t = [];
    for (const o of e) t.xPushCollection(o.outer),
    o.holes.forEach((e => t.xPushCollection(e)));
    return n.BoundingBox2D.getBound(t)
}
static verify(e) {

    for (const t of e) HSCore.Util.Math.isClockwise(t.outer)  &&  t.outer.reverse(),
    t.holes.forEach((e => {

        HSCore.Util.Math.isClockwise(e)  ||  e.reverse()
    }))
}
}
t.DiscretePolygon2d = l
}
