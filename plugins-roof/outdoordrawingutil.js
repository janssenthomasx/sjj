/**
 * Module: OutdoorDrawingUtil
 * Original ID: 378394
 * Exports: OutdoorDrawingUtil
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OutdoorDrawingUtil = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = n(815362),
s = n(635589);
t.OutdoorDrawingUtil = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e)
    }), null, [{

        key: "couldDeleteVertex",
        value: function(e, t) {

            var n = e.getSketch();
            if (s.HSCore.Util.ExtraordinarySketch2d.getConnectedEdgesByExPoint(n, t).every((function(e) {

                return e.isBackground
            }))) {

            var a = n.background.regions.find((function(e) {

                return e.outer.some((function(e) {

                    return e.containsPoint(t)
                }))
        }));
    if (a  &&  3   == =  a.outer.length  &&  a.outer.every((function(e) {

        return e instanceof i.Line2d
    }))  &&  a.outer.some((function(e) {

    return e.getStartPt().equals(t)
}))) return !1
}
return !0
}
}, {

key: "couldDeleteFace",
value: function(e, t) {

    var n = e.getSketch(),
    a = s.HSCore.Util.ExtraordinarySketch2d.getAllEdgesFromFaces([t], !0),
    r = s.HSCore.Doc.getDocManager().activeDocument.scene.rootLayer.slabBuilder.getGlobalPaths();
    return a.some((function(e) {

        if (s.HSCore.Util.ExtraordinarySketch2d.getSketchFacesByEdge(e, n).length > 1) return !1;
        var t = e.curve.toMathCurve(),
        a = t.getStartPt(),
        o = t.getEndPt();
        return !r.some((function(e) {

            return e.outer.some((function(e) {

                var n = i.MathAlg.PositionJudge.curveCurveOverlap(t, e);
                return n   == =  i.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP  ||  n   == =  i.MathAlg.CurveCuvePositonType.OVERLAP  &&  e.containsPoint(a)  &&  e.containsPoint(o)
            }))
    }))
}))
}
}, {

key: "couldDeleteOutdoorFace",
value: function(e) {

    var t = s.HSCore.Doc.getDocManager().activeDocument.scene,
    n = t.rootLayer,
    a = t.outdoorLayer;
    if (e.parent  ! ==   a) return !0;
    var r = e.worldRawPath2d.outer,
    o = n.slabBuilder.getGlobalPaths(),
    l = [];
    a.forEachFloor((function(t) {

        t  ! ==   e  &&  l.push(t.worldRawPath2d)
    }));
var u = function(e, t) {

    var n = t.getStartPt(),
    a = t.getEndPt();
    return e.some((function(e) {

        var r = i.MathAlg.PositionJudge.curveCurveOverlap(t, e);
        return r   == =  i.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP  ||  r   == =  i.MathAlg.CurveCuvePositonType.OVERLAP  &&  e.containsPoint(n)  &&  e.containsPoint(a)
    }))
};
return !r.every((function(e) {

    return !!o.some((function(t) {

        return u(t.outer, e)
    }))  ||  l.some((function(t) {

    return u(t.outer, e)  ||  t.holes.some((function(t) {

        return u(t, e)
    }))
}))
}))
}
}])
}()
}
