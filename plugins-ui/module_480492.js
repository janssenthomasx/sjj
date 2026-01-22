/**
 * Module: module_480492
 * Original ID: 480492
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = n(815362),
s = t.default = function() {

    return (0, a.default)((function e() {

        (0, o.default)(this, e)
    }), null, [{

        key: "getDimensionYOffsetWithDirection",
        value: function(e, t, n) {

            var i = t.getMidPt(),
            o = e.getProjectedPtBy(i),
            a = i.subtracted(o).normalized(),
            r = HSApp.App.getApp().getActive2DView(),
            s = n / HSApp.View.SVG.Util.ModelToScreenFactor(r.context);
            return a.multiplied(s)
        }
}])
}();
s.curvesCurvesOverlap = function(e, t) {

    var n;
    return e.some((function(e) {

        return t.some((function(t) {

            return !![r.MathAlg.CurveCuvePositonType.OVERLAP, r.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP].includes(r.MathAlg.PositionJudge.curveCurveOverlap(e, t))  &&  (n = t, !0)
        }))
})),
n
},
s.getIntersectPoints = function(e, t, n, i) {

    if (!e) return i;
    var o = new r.Vector2(n.getStartPt(), n.getEndPt());
    if (!t.isParallel(o)  &&  e) {

        var a = r.MathAlg.CalculateIntersect.curve2ds(n, e);
        a[0]  &&  i.push(a[0].point)
    }
return i
}
}
