/**
 * Module: ConcaveUShapeFeature
 * Original ID: 114857
 * Exports: ConcaveUShapeFeature
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ConcaveUShapeFeature = void 0;
const o = n(888439),
r = n(815362),
a = n(635589),
i = n(841436);
class s extends i.Feature {

    constructor(e, t, n) {

        super(e, t, n),
        this.type = o.ShapeType.ConcaveU,
        this.color = "#75c300",
        this.cutOperation = "union",
        this.a = t.curves[0],
        this.b = t.curves[1],
        this.c = t.curves[2],
        this.prevConnectCurve = t.curves[3],
        this.nextConnectCurve = t.curves[4],
        this.selfPolygon.outerLoop.isClosed()  ||  this._makeLoopClosed()
    }
_makeLoopClosed() {

    const e = [this.a,
        this.b,
        this.c],
    t = new r.Loop((0, o.makeCurvesClosed)(e));
    t.reverse();
    const n = [t.getAllCurves()],
    i = new r.Box2([this.prevConnectCurve.getStartPt(), this.prevConnectCurve.getEndPt(), this.nextConnectCurve.getStartPt(), this.nextConnectCurve.getEndPt()]),
    s = [r.Loop.createByRectangle(i.min, i.max).getAllCurves()],
    c = a.HSCore.Util.TgWall.PTInstance().different(n, s);
    this.selfPolygon.outerLoop = new r.Loop(c[0] ? .[0])
}
static postCheck(e, t) {

    return t.every((e => t.every((t => !(t  ! ==   e  &&  t instanceof r.Line2d  &&  e instanceof r.Line2d  &&  e.isParallelTo(t)  &&  (r.MathAlg.CalculateDistance.curve2dToCurve2d(e, t)  ||  Number.MAX_VALUE) > this.distanceThreshold)))))  &&  !new r.Loop((0, o.makeCurvesClosed)(t)).isAnticlockwise()
}
}
t.ConcaveUShapeFeature = s,
s.distanceThreshold = .48,
s.pattern = ["LR",
    "R",
    "R",
    "LR"]
}
