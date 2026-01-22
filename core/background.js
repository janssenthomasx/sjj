/**
 * Module: Background
 * Original ID: 89497
 * Exports: Background
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Background = void 0;
const i = o(47816),
n = o(65280),
r = o(1081),
a = o(48234),
s = o(59145),
l = o(41861);
class c {

    constructor() {

        this.regions = []
    }
assign(e) {

    i.Polygon2d.assignArray(this.regions, e.regions)
}
copyFrom(e) {

    this.load(e.dump())
}
clone() {

    const e = new c;
    return e.copyFrom(this),
    e
}
equals(e) {

    return this.isSameBackground(e)
}
isSameBackground(e, t = HSConstants.Constants.TOLERANCE) {

    return this   == =  e  ||  !!e  &&  (0, a.isSameArray)(this.regions, e.regions, !1, ((e, o) => e.isSamePolygon2d(o, t)))
}
setFromPoints(e, t = !0) {

    this.setFromDiscretePolygon2d({

        outer: e,
        holes: []
    }, t)
}
setFromDiscretePolygon2d(e, t = !0) {

    return this.setFromDiscretePolygon2dArray([e], t)
}
setFromDiscretePolygon2dArray(e, t = !0) {

    let o = e;
    if (t)
    if (e.length > 1) {

        const t = HSCore.Util.Collision.ClipFaces([e[0]], e.slice(1), {

            operation: HSCore.Util.Collision.ClipType.union
        });
    t  &&  t.length > 0  &&  (o = t)
} else if (1  ==  e.length) {

const {

    outer: t,
    holes: i
} = e[0];
if (i.length > 0) {

    const e = HSCore.Util.Collision.ClipPolygon2([t], i, {

        operation: HSCore.Util.Collision.ClipType.diff
    });
e  &&  e.length > 0  &&  (o = e)
} else {

const e = HSCore.Util.Collision.SimplifyPolygons([t]);
e  &&  e.length > 0  &&  (o = e.map((e => ({

    outer: e,
    holes: []
}))))
}
}
o = o.map((e => ({

    outer: (0, s.simplifyPolygon)(e.outer),
    holes: e.holes.map((e => (0, s.simplifyPolygon)(e)))
}))),
(0, a.resizeArray)(this.regions, o.length, (() => new i.Polygon2d));
for (let e = 0; e < o.length; e++) this.regions[e].setFromDiscretePolygon(o[e])
}
setFromPolygon2dDataArray(e) {

    i.Polygon2d.loadArray(this.regions, e)
}
setFromPolygon2d(e) {

    this.setFromPolygon2dDataArray([e])
}
setFromData(e) {

    if ((0, n.isIPoint2dArray)(e)) this.setFromPoints(e);
    else if ((0, r.isDiscretePolygon2dArrayData)(e)) this.setFromDiscretePolygon2dArray(e);
    else if ((0, r.isDiscretePolygon2dData)(e)) this.setFromDiscretePolygon2d(e);
    else if ((0, i.isPolygon2dDumpData)(e)) this.setFromPolygon2d(e);
    else {

        if (!(0, i.isPolygon2dDumpDataArray)(e)) throw new Error("unknown data format");
        this.setFromPolygon2dDataArray(e)
    }
}
toDiscretePolygons() {

    return this.regions.map((e => e.toDiscretePolygon()))
}
getFirstPolygonOuter() {

    return DEBUG  &&  l.Logger.console.log("should not call this function, review the logic of after code"),
    this.regions.length > 0 ? this.regions[0].toDiscretePolygon().outer : null
}
isPointInside(e) {

    for (const t of this.regions)
    if (t.isPointInside(e)) return !0;
    return !1
}
isPointOnOutline(e, t = HSConstants.Constants.TOLERANCE) {

    for (const o of this.regions)
    if (o.isPointOnOutline(e, t)) return !0;
    return !1
}
migrate(e) {

    this.setFromData(e)
}
load(e) {

    e.type   == =  c.ClassName ? this.setFromPolygon2dDataArray(e.regions) : this.migrate(e)
}
flipY() {

    this.transform(this.getMatrixFlipY())
}
getMatrixFlipY() {

    const e = this.getDoubleMiddleY(),
    t = new THREE.Matrix3;
    return t.scale(1, -1),
    t.translate(0, e),
    t
}
getDoubleMiddleY() {

    const e = [];
    if (this.toDiscretePolygons().forEach((t => t.outer.forEach((t => e.push(t))))), e.length) {

        const [,
            t,
            ,
            o] = (0, s.getBounds)(e);
        return t + (t + o)
    }
return 0
}
dump() {

    const e = this.regions.map((e => e.dump()));
    return {

        type: c.ClassName,
        version: "0.1",
        regions: e
    }
}
transform(e) {

    const {

        xAxis: t,
        yAxis: o
    } = (0, s.decomposeAxis)(e),
i = (0, s.getCrossValue)(t, o) < 0;
this.regions.forEach((t => [t.outer].concat(t.holes).forEach((t => {

    if (t.curves.forEach((t => (0, s.transformCurve)(t, e))), i) {

        const e = t.curves.slice();
        e.reverse().forEach((e => (0, s.reverseCurve)(e))), t.setCurves(e)
    }
}))))
}
clear() {

    this.regions.length = 0
}
verify() {

    return !(this.regions.length < 1)
}
}
t.Background = c,
c.ClassName = "background"
}
