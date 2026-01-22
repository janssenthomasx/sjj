/**
 * Module: Feature
 * Original ID: 841436
 * Exports: Feature
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Feature = void 0;
const o = n(815362),
r = n(888439);
class a {

    static matcher(e, t) {

        const n = e.curves;
        if (n.length  <=  this.pattern.length) return [];
        const o = [];
        for (let e = 0; e < n.length; e++) {

            const t = n[e],
            r = n[(e + 1) % n.length];
            o[e] = t.getMidTangent().angleTo(r.getMidTangent())
        }
    const r = .5 * Math.PI;
    for (let a = 0; a < o.length; a++) {

        let i = 0;
        const s = this.pattern.length;
        for (let e = 0; e < s; e++) {

            const t = o[(a + e) % o.length],
            n = this.pattern[e];
            if (!("L"   == =  n  &&  t < Math.PI  &&  Math.abs(t - .5 * Math.PI) < r  ||  "R"   == =  n  &&  t > Math.PI  &&  Math.abs(t - 1.5 * Math.PI) < r  ||  "LR"   == =  n  &&  (Math.abs(t - .5 * Math.PI)  <=  r  ||  Math.abs(t - 1.5 * Math.PI)  <=  r))) break;
            i++
        }
    if (i  ! ==   this.pattern.length) continue;
    const c = [];
    for (let e = 0; e < this.pattern.length - 1; e++) c.push(n[(a + 1 + e) % n.length]);
    if (this.postCheck(e, c, t)) return c.push(n[a % n.length]),
    c.push(n[(a + this.pattern.length) % n.length]),
    c
}
return []
}
static postCheck(e, t, n) {

    let r = !0;
    for (let e = 0; e < Math.floor(this.pattern.length / 2); e++) {

        const n = t.at(e),
        a = t.at(-(e + 1));
        if (n   == =  a) continue;
        (o.MathAlg.CalculateDistance.curve2dToCurve2d(n, a)  ||  Number.MAX_VALUE) > 2  &&  (r = !1)
    }
return r
}
constructor(e, t, n) {

    this.type = r.ShapeType.Unsupported,
    this.cutOperation = "different",
    this.fromPolygon = e,
    this.selfPolygon = t,
    this.floorContext = n
}
get order() {

    return 0
}
getOverlapCurveWith(e) {

    const t = new o.Loop(e),
    n = this.selfPolygon.outerLoop;
    let r;
    if (o.MathAlg.PositionJudge.loopToLoop(n, t, void 0, !0)   == =  o.MathAlg.LoopLoopPositonType.INTERSECT) {

        const t = [o.MathAlg.CurveCuvePositonType.OVERLAP,
            o.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP],
        a = n.getAllCurves();
        for (const n of a)
        for (const a of e)
        if (t.includes(o.MathAlg.PositionJudge.curveCurveOverlap(n, a))) {

            return r = {

                featureCurve: n,
                floorCurve: a,
                overlapCurve: this._getCurvesOverlap(a, n),
                feature: this
            },
        r
    }
}
return r
}
_getCurvesOverlap(e, t) {

    const n = e.getRange(),
    o = n.clamp(e.getParamAt(t.getStartPt())),
    r = n.clamp(e.getParamAt(t.getEndPt())),
    a = Math.min(o, r),
    i = Math.max(o, r);
    return e.clone().setRange(a, i)
}
}
t.Feature = a,
a.pattern = ["R",
    "L",
    "L",
    "R"]
}
