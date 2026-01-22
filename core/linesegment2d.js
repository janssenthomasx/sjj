/**
 * Module: LineSegment2d
 * Original ID: 69161
 * Exports: LineSegment2d
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.isLineSegment2dDumpData = t.isILineSegment2d = t.LineSegment2d = void 0;
const i = o(29369),
n = o(65280),
r = o(42768),
a = o(59145);
class s extends i.Curve2d {

    getType() {

        return r.GeometryObjectType.LineSegment2d
    }
constructor(e, t) {

    super(),
    this.start = new n.Point2d,
    this.end = new n.Point2d,
    this.set(e, t)
}
assign(e) {

    this.start.assign(e.start),
    this.end.assign(e.end)
}
set(e, t) {

    this.start.assign(e),
    this.end.assign(t)
}
static create(e) {

    const {

        start: t,
        end: o
    } = e;
return new s(t, o)
}
static createFormPoints(e, t) {

    return new s(e, t)
}
dump() {

    return {

        ln: [this.start.dump(),
            this.end.dump()],
        gt: r.GeometryObjectType.LineSegment2d
    }
}
clone() {

    return s.createFormPoints(this.start, this.end)
}
getDiscretePoints(e = {
}) {

return [this.start,
    this.end].map((e => ({

    x: e.x,
    y: e.y
})))
}
getPoint(e) {

    if ((0, a.nearlyEquals)(e, 0)) return this.start.clone();
    if ((0, a.nearlyEquals)(e, 1)) return this.end.clone();
    const t = (this.end.x - this.start.x) * e + this.start.x,
    o = (this.end.y - this.start.y) * e + this.start.y;
    return new n.Point2d(t, o)
}
isSameCurve(e, t = HSConstants.Constants.TOLERANCE) {

    return this   == =  e  ||  this.getType()   == =  e.getType()  &&  !!(0, a.isSamePoint)(this.start, e.start, t)  &&  !!(0, a.isSamePoint)(this.end, e.end, t)
}
createSubCurve(e, t) {

    return s.create({

        start: e,
        end: t
    })
}
isPointOnCurve(e, t = HSConstants.Constants.TOLERANCE) {

    const {

        start: o,
        end: i
    } = this;
return (0, a.isPointOnLineSegment)(e, o, i, t)
}
hLineIntersections(e) {

    const {

        start: t,
        end: o
    } = this;
return t.y > e  !=  o.y > e ? [{

        x: (o.x - t.x) * (e - t.y) / (o.y - t.y) + t.x,
        y: e
    }] : []
}
}
t.LineSegment2d = s,
t.isILineSegment2d = function (e) {

    return !!e  &&  (0, n.isIPoint2d)(e.start)  &&  (0, n.isIPoint2d)(e.end)
},
t.isLineSegment2dDumpData = function (e) {

    return !!e  &&  (e.gt   == =  r.GeometryObjectType.LineSegment2d  ||  e.geoType   == =  r.GeometryObjectType.LineSegment2d)
}
}
