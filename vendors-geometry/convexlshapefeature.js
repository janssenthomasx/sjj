/**
 * Module: ConvexLShapeFeature
 * Original ID: 330328
 * Exports: ConvexLShapeFeature
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ConvexLShapeFeature = void 0;
const o = n(888439),
r = n(815362),
a = n(635589),
i = n(841436);
class s extends i.Feature {

    constructor(e, t, n) {

        super(e, t, n),
        this.type = o.ShapeType.ConvexL,
        this.color = "#c104b1",
        this.cutOperation = "different",
        this.a = t.curves[0],
        this.b = t.curves[1],
        this.c = t.curves[2],
        this.d = t.curves[3],
        this.e = t.curves[4],
        this.prevConnectCurve = t.curves[5],
        this.nextConnectCurve = t.curves[6],
        this.selfPolygon.outerLoop.isClosed()  ||  this._makeLoopClosed()
    }
_makeLoopClosed() {

    const e = [this.a,
        this.b,
        this.c,
        this.d,
        this.e],
    t = [new r.Loop((0, o.makeCurvesClosed)(e)).getAllCurves()],
    n = new r.Box2([this.prevConnectCurve.getStartPt(), this.prevConnectCurve.getEndPt(), this.nextConnectCurve.getStartPt(), this.nextConnectCurve.getEndPt()]),
    i = [r.Loop.createByRectangle(n.min, n.max).getAllCurves()],
    s = a.HSCore.Util.TgWall.PTInstance().different(t, i);
    this.selfPolygon.outerLoop = new r.Loop(s[0] ? .[0])
}
}
t.ConvexLShapeFeature = s,
s.pattern = ["R",
    "L",
    "L",
    "L",
    "R",
    "LR"]
}
