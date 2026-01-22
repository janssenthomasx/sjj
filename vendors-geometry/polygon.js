/**
 * Module: Polygon
 * Original ID: 888439
 * Exports: Polygon, CURVE_CURVE_OVERLAP_RESULTS, ShapeType
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Polygon = t.CURVE_CURVE_OVERLAP_RESULTS = t.ShapeType = void 0,
t.makeCurvesClosed = function(e) {

    let t = e.map((e => e.clone())),
    n = new o.Loop(t);
    for (; !n.isClosed();) {

        const e = t.findIndex(((e, n) => {

            const o = t[(n + 1) % t.length];
            return !e.containsPoint(o.getStartPt())
        }));
    if (-1   == =  e) return t;
    {

        const r = new o.Line2d(t[e].getEndPt(), t[(e + 1) % t.length].getStartPt());
        t.splice(e + 1, 0, r),
        n = new o.Loop(t)
    }
}
return t
};
const o = n(815362),
r = n(635589);
var a;

function i(e, t) {

    let n;
    const r = e.getStartPt(),
    a = e.getEndPt(),
    i = e.getDirection().angleTo(t.getDirection()) < .25 ? t.clone() : t.clone().reversed(),
    s = i.getStartPt(),
    c = i.getEndPt();
    return n = e.containsProjectedPt(s)  &&  e.containsProjectedPt(c) ? [new o.Line2d(r, s),
        new o.Line2d(s, c),
        new o.Line2d(c, a)] : e.containsProjectedPt(s) ? [new o.Line2d(r, s),
        new o.Line2d(s, a)] : e.containsProjectedPt(c) ? [new o.Line2d(r, c),
        new o.Line2d(c, a)] : [e],
    n.filter((e => e.getLength() > .001))
}! function(e) {

e.ConcaveU = "ConcaveU",
e.ConvexU = "ConvexU",
e.ConvexHallway = "ConvexHallway",
e.ConvexRightHalfU = "ConvexRightHalfU",
e.ConvexLeftHalfU = "ConvexLeftHalfU",
e.ConvexL = "ConvexL",
e.Unsupported = "Unsupported",
e.ConvexURegion = "ConvexURegion",
e.ConvexRightHalfURegion = "ConvexRightHalfURegion",
e.ConvexLeftHalfURegion = "ConvexLeftHalfURegion",
e.ConvexSquareRegion = "ConvexSquareRegion",
e.ExpandRegion = "ExpandRegion",
e.PassageWayShape = "PassageWayShape",
e.FunctionRegion = "FunctionRegion"
}(a  ||  (t.ShapeType = a = {
})),
t.CURVE_CURVE_OVERLAP_RESULTS = [o.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP,
    o.MathAlg.CurveCuvePositonType.OVERLAP];
class s {

    constructor(e) {

        this.curves = e.map((e => e.clone())),
        this.outerLoop = new o.Loop(this.curves)
    }
cut(e) {

    let n,
    a = [this.outerLoop.getAllCurves().map((e => e.clone()))],
    c = [e.selfPolygon.outerLoop.getAllCurves()];
    switch (e.cutOperation) {

        case "different":
        default:
        n = r.HSCore.Util.TgWall.PTInstance().different(a, c);
        break;
        case "union":
        n = r.HSCore.Util.TgWall.PTInstance().union(a, c);
        break;
        case "intersect":
        n = r.HSCore.Util.TgWall.PTInstance().intersect(a, c)
    }
const l = n[0] ? .[0] ? ? a[0];
if ("raw-different"   == =  e.cutOperation) {

    const n = [],
    r = e.selfPolygon.outerLoop.getAllCurves();
    for (let e = 0; e < l.length; e++) {

        const a = l[e],
        s = r.find((e => t.CURVE_CURVE_OVERLAP_RESULTS.includes(o.MathAlg.PositionJudge.curveCurveOverlap(e, a))));
        if (s  &&  s.isLine2d()  &&  a.isLine2d()) {

            const e = i(a, s);
            n.push(...e)
        } else n.push(a)
}
return new s(n)
}
return new s(l)
}
clone() {

    return new s(this.curves)
}
get area() {

    return this.outerLoop.calcArea()
}
}
t.Polygon = s
}
