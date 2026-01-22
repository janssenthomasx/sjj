/**
 * Module: DrawFilletRequest
 * Original ID: 856262
 * Exports: DrawFilletRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DrawFilletRequest = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(518193),
d = n(635589),
p = n(815362);

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.DrawFilletRequest = function(e) {

    function t(e, n, a) {

        var o;
        return (0, r.default)(this, t),
        (o = f(this, t, [e, n, a])).sketch2dBuilder = e,
        o
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "addFilletArcs",
        value: function(e) {

            var t = e.map((function(e) {

                var t = e.edge1,
                n = e.edge2,
                a = e.filletArc,
                r = t.curve,
                o = n.curve,
                i = c.HSApp.ExtraordinarySketch2d.Util.getThreePtsFromTwoLines(r, o).ptA;
                return {

                    outer: [{

                            curve: new p.Line2d(a.getEndPt(), i)
                        }, {

                        curve: new p.Line2d(i, a.getStartPt())
                    }, {

                    curve: a
                }],
        holes: [],
        topo: "-1_".concat(d.HSCore.Model.OutdoorDrawingSketch2dBuilder.FaceTopoTag)
    }
}));
this.sketch2dBuilder.addRegions(t)
}
}, {

key: "needRemoveFilletFace",
value: function(e, t, n) {

    if (e.isBackground  ||  t.isBackground) return !1;
    var a = this.sketch2dBuilder.getSketch();
    if (a) {

        var r = d.HSCore.Util.ExtraordinarySketch2d.getSketchFacesByEdge(e, a),
        o = d.HSCore.Util.ExtraordinarySketch2d.getSketchFacesByEdge(t, a);
        if (r.find((function(e) {

            return e.face.topoName
        }))  &&  o.find((function(e) {

        return e.face.topoName
    }))) {

    var i = r.find((function(e) {

        return e.face.topoName
    })).wire.toMathLoop(),
s = new p.PolyCurve([n]),
l = p.MathAlg.BoolOperate2d.polylineIntersect(s, [i], !1);
return !(!l  ||  !l.length)
}
return !(!r.find((function(e) {

    return !e.isOuter
}))  ||  !o.find((function(e) {

return !e.isOuter
})))
}
return !0
}
}, {

key: "doRequest",
value: function() {

    var e, n, a, r, o;
    (e = t, n = "doRequest", a = this, r = 3, o = (0, l.default)((0, s.default)(1 & r ? e.prototype : e), n, a), 2 & r  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(a, e)
    } : o)([]), this.sketch2dBuilder.updateAppendix()
}
}, {

key: "getDescription",
value: function() {

    return "外部区域绘制-倒角"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.OutdoorDrawing
}
}])
}(c.HSApp.ExtraordinarySketch2d.Request.DrawFilletRequest)
}
