/**
 * Module: DrawFilletRequest
 * Original ID: 706498
 * Exports: DrawFilletRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DrawFilletRequest = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294)),
c = n(518193),
d = n(635589),
p = n(815362);

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
t.DrawFilletRequest = function(e) {

    function t(e, n, i) {

        var r;
        return (0, a.default)(this, t),
        (r = f(this, t, [e, n, i])).sketch2dBuilder = e,
        r
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "addFilletArcs",
        value: function(e) {

            var t = e.map((function(e) {

                var t = e.edge1,
                n = e.edge2,
                i = e.filletArc,
                a = t.curve,
                r = n.curve,
                o = c.HSApp.ExtraordinarySketch2d.Util.getThreePtsFromTwoLines(a, r).ptA;
                return {

                    outer: [{

                            curve: new p.Line2d(i.getEndPt(), o)
                        }, {

                        curve: new p.Line2d(o, i.getStartPt())
                    }, {

                    curve: i
                }],
        holes: [],
        topo: "-1_".concat(d.HSCore.Model.LayerSketch2dBuilder.HoleTopoTag)
    }
}));
this.sketch2dBuilder.addRegions(t)
}
}, {

key: "needRemoveFilletFace",
value: function(e, t, n) {

    if (e.isBackground  ||  t.isBackground) return !1;
    var i = this.sketch2dBuilder.getSketch();
    if (i) {

        var a = d.HSCore.Util.ExtraordinarySketch2d.getSketchFacesByEdge(e, i),
        r = d.HSCore.Util.ExtraordinarySketch2d.getSketchFacesByEdge(t, i);
        if (a.find((function(e) {

            return !e.face.topoName
        }))  &&  r.find((function(e) {

        return !e.face.topoName
    }))) {

    var o = a.find((function(e) {

        return e.face.topoName
    })).wire.toMathLoop(),
s = new p.PolyCurve([n]),
l = p.MathAlg.BoolOperate2d.polylineIntersect(s, [o], !1);
return !(!l  ||  !l.length)
}
return !(!a.find((function(e) {

    return !e.isOuter
}))  ||  !r.find((function(e) {

return !e.isOuter
})))
}
return !0
}
}, {

key: "doRequest",
value: function() {

    var e, n, i, a, r;
    (e = t, n = "doRequest", i = this, a = 3, r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(i, e)
    } : r)([]), this.sketch2dBuilder.updateLayer()
}
}, {

key: "getDescription",
value: function() {

    return "楼板编辑倒角"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.SlabEdit
}
}])
}(c.HSApp.ExtraordinarySketch2d.Request.DrawFilletRequest)
}
