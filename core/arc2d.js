/**
 * Module: Arc2d
 * Original ID: 80534
 * Exports: Arc2d
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.isArc2dDumpData = t.isIArc2d = t.Arc2d = void 0;
const i = o(42768),
n = o(29369),
r = o(65280),
a = o(97842),
s = o(59145);
class l extends n.Curve2d {

    constructor() {

        super(...arguments),
        this.start = new r.Point2d,
        this.end = new r.Point2d,
        this.center = new r.Point2d,
        this.radius = 1,
        this.clockwise = !1
    }
getType() {

    return i.GeometryObjectType.Arc2d
}
assign(e) {

    const {

        start: t,
        end: o,
        center: i,
        radius: n,
        clockwise: r
    } = e;
this.start.assign(t),
this.end.assign(o),
this.center.assign(i),
this.radius = n,
this.clockwise = r
}
static create(e) {

    const t = new l;
    return t.assign(e),
    t
}
dump() {

    return {

        ln: [this.start.dump(),
            this.end.dump()],
        c: this.center.dump(),
        r: this.radius,
        cw: this.clockwise,
        gt: i.GeometryObjectType.Arc2d
    }
}
clone() {

    return l.create(this)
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

    const e = GeLib.VectorUtils.toTHREEVector3(this.center),
    t = GeLib.VectorUtils.toTHREEVector3(this.start),
    o = GeLib.VectorUtils.toTHREEVector3(this.end);
    return GeLib.ArcUtils.createArcFromPoints(t, o, e, this.radius, this.clockwise)
}
getPoint(e) {

    return s.nearlyEquals(e, 0) ? this.start : s.nearlyEquals(e, 1) ? this.end : this._toThreeCurve().getPoint(e)
}
isSameCurve(e, t = HSConstants.Constants.TOLERANCE) {

    if (this   == =  e) return !0;
    if (this.getType()  ! ==   e.getType()) return !1;
    if (!s.isSamePoint(this.center, e.center, t)) return !1;
    if (!s.nearlyEquals(this.radius, e.radius, t)) return !1;
    const {

        start: o,
        end: i
    } = this;
if (this.clockwise  ==  e.clockwise) {

    if (!s.isSamePoint(o, e.start, t)  ||  !s.isSamePoint(i, e.end, t)) return !1
} else if (!s.isSamePoint(o, e.end, t)  ||  !s.isSamePoint(i, e.start, t)) return !1;
return !0
}
createSubCurve(e, t) {

    const {

        center: o,
        radius: i,
        clockwise: n
    } = this;
return l.create({

    center: o,
    radius: i,
    start: e,
    end: t,
    clockwise: n
})
}
isPointOnCurve(e, t = HSConstants.Constants.TOLERANCE) {

    const o = GeLib.VectorUtils.toTHREEVector3(e);
    return s.isPointOnCurve(o, this._toThreeCurve(), t)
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

    const o = n.intersects[e],
    i = n.thisParams[e];
    s.numberInRange(i, 0, 1, !0)  &&  o  &&  t.push(o)
}
return t
}
}
t.Arc2d = l,
t.isIArc2d = function (e) {

    return !!e  &&  (0, r.isIPoint2d)(e.center)  &&  (0, r.isIPoint2d)(e.start)  &&  (0, r.isIPoint2d)(e.end)  &&  (0, a.isNumber)(e.radius)  &&  (0, a.isBoolean)(e.clockwise)
},
t.isArc2dDumpData = function (e) {

    return !!e  &&  (e.gt   == =  i.GeometryObjectType.Arc2d  ||  e.geoType   == =  i.GeometryObjectType.Arc2d)
}
}
