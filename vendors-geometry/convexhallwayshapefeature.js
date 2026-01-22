/**
 * Module: ConvexHallwayShapeFeature
 * Original ID: 49694
 * Exports: ConvexFunctionRegionFeature, ConvexHallwayShapeFeature
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ConvexFunctionRegionFeature = t.ConvexHallwayShapeFeature = void 0;
const o = n(888439),
r = n(815362),
a = n(635589),
i = n(841436);
class s extends i.Feature {

    constructor(e, t, n) {

        super(e, t, n),
        this.type = o.ShapeType.ConvexHallway,
        this.color = "#d194ec",
        this.cutOperation = "different",
        this.prevConnectCurve = t.curves.at(-2),
        this.nextConnectCurve = t.curves.at(-1),
        this.selfPolygon.outerLoop.isClosed()  ||  this._makeLoopClosed()
    }
_makeLoopClosed() {

    const e = this.selfPolygon.curves.slice(0, this.selfPolygon.curves.length - 2),
    t = [new r.Loop((0, o.makeCurvesClosed)(e)).getAllCurves()],
    n = new r.Box2([this.prevConnectCurve.getStartPt(), this.prevConnectCurve.getEndPt(), this.nextConnectCurve.getStartPt(), this.nextConnectCurve.getEndPt()]),
    i = [r.Loop.createByRectangle(n.min, n.max).getAllCurves()],
    s = a.HSCore.Util.TgWall.PTInstance().different(t, i);
    this.selfPolygon.outerLoop = new r.Loop(s[0] ? .[0])
}
static matcher(e, t) {

    const n = e.curves;
    if (n.some((e => !e.isLine2d()))) return [];
    const a = n,
    i = [];
    for (let e = 0; e < a.length; e++) {

        const t = a[e];
        let n = [t],
        s = Number.MAX_VALUE;
        for (let c = 0; c < a.length / 2; c++) {

            const l = a[(e + c + 1) % a.length];
            if (n.push(l), t.isParallelTo(l)  &&  t.getDirection().reversed().equals(l.getDirection())) {

                const t = new r.Loop((0, o.makeCurvesClosed)(n));
                if (n.every((e => n.every((t => !(t  ! ==   e  &&  e.isParallelTo(t)  &&  this.isDistanceValid(e, t))))))  &&  t.isAnticlockwise()) {

                    s = t.calcArea(),
                    n.push(a.at(e - 1)),
                    n.push(a.at((e + c + 2) % a.length)),
                    n.length  <=  5  &&  i.push({

                        interLines: n,
                        area: s,
                        loop: t
                    });
                break
            }
    }
}
}
this.sortCandidates(i);
const s = i[0] ? .interLines ? ? [];
return this.postCheck(e, s.slice(0, 3), t) ? s : []
}
static isDistanceValid(e, t) {

    const n = r.MathAlg.CalculateDistance.curve2dToCurve2d(e, t)  ||  Number.MAX_VALUE;
    return n > this.distanceThreshold  &&  (this.distanceThreshold, !0)
}
static sortCandidates(e) {

    e.sort(((e, t) => e.area - t.area))
}
static postCheck(e, t, n) {

    return !0
}
}
t.ConvexHallwayShapeFeature = s,
s.distanceThreshold = 100,
s.pattern = ["R",
    "L",
    "L",
    "R"];
t.ConvexFunctionRegionFeature = class extends s {

    constructor(e, t, n) {

        super(e, t, n),
        this.type = o.ShapeType.FunctionRegion,
        this.color = "#32ff10",
        this.cutOperation = "raw-different"
    }
static sortCandidates(e) {

    e.sort(((e, t) => t.area - e.area))
}
static postCheck(e, t, n) {

    return !0
}
}
}
