/**
 * Module: Circle2d
 * Original ID: 51856
 * Exports: Circle2d
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.isCircle2dDumpData = t.isICircle2d = t.Circle2d = void 0;
const i = o(42768),
n = o(29369),
r = o(65280),
a = o(80534),
s = o(97842),
l = o(59145);
class c extends n.Curve2d {

    constructor(e, t) {

        super(),
        this.center = new r.Point2d,
        this.radius = 1,
        this.center.assign(e),
        this.radius = t
    }
getType() {

    return i.GeometryObjectType.Circle2d
}
assign(e) {

    this.center.assign(e.center),
    this.radius = e.radius
}
static create(e) {

    const {

        center: t,
        radius: o
    } = e;
return new c(t, o)
}
dump() {

    return {

        c: this.center.dump(),
        gt: i.GeometryObjectType.Circle2d,
        r: this.radius
    }
}
clone() {

    return c.create(this)
}
isClosed() {

    return !0
}
getDiscretePoints(e = {
}) {

const t = this._toThreeCurve();
return HSCore.Util.Geometry.getArcPoints(t, e).map((e => ({

    x: e.x,
    y: e.y
})))
}
_toThreeCurve() {

    return new THREE.ArcCurve(this.center.x, this.center.y, this.radius, 0, 2 * Math.PI, !1)
}
getPoint(e) {

    return this._toThreeCurve().getPoint(e)
}
isSameCurve(e, t = HSConstants.Constants.TOLERANCE) {

    return this   == =  e  ||  this.getType()   == =  e.getType()  &&  !!l.isSamePoint(this.center, e.center, t)  &&  !!l.nearlyEquals(this.radius, e.radius, t)
}
createSubCurve(e, t) {

    const {

        center: o,
        radius: i
    } = this;
return a.Arc2d.create({

    center: o,
    radius: i,
    start: e,
    end: t,
    clockwise: !1
})
}
isPointOnCurve(e, t = HSConstants.Constants.TOLERANCE) {

    const o = GeLib.VectorUtils.toTHREEVector3(e);
    return l.isPointOnCurve(o, this._toThreeCurve(), t)
}
hLineIntersections(e) {

    const t = [],
    o = GeLib.LineUtils.toTHREELine3({

        x: 0,
        y: e
    }, {

    x: 1,
    y: e
}),
i = this._toThreeCurve(),
n = GeLib.CurveUtils.getIntersectionInfo(i, o),
r = n ? n.intersects.length : 0;
for (let e = 0; e < r; e++) {

    const o = n.intersects[e];
    o  &&  t.push(o)
}
return t
}
}
t.Circle2d = c,
t.isICircle2d = function (e) {

    return !!e  &&  (0, r.isIPoint2d)(e.center)  &&  (0, s.isNumber)(e.radius)
},
t.isCircle2dDumpData = function (e) {

    return !!e  &&  (e.gt   == =  i.GeometryObjectType.Circle2d  ||  e.geoType   == =  i.GeometryObjectType.Circle2d)
}
}
