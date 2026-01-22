/**
 * Module: DeleteVertexRequest
 * Original ID: 850023
 * Exports: DeleteVertexRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DeleteVertexRequest = void 0;
var o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(713688)),
c = a(n(690294)),
d = n(635589),
p = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return s;
    if (o = t ? a : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (i.get  ||  i.set) ? o(s, l, i) : s[l] = e[l]);
return s
}(e, t)
}(n(815362));

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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

function h(e, t, n, a) {

    var r = (0, u.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.DeleteVertexRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = f(this, t)).sketch2dBuilder = e,
        a.vertex = n,
        a
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this.sketch2dBuilder.getSketch(),
            n = new Set,
            a = [],
            r = [],
            o = d.HSCore.Util.ExtraordinarySketch2d.getConnectedEdgesByExPoint(e, this.vertex);
            if (this._handleHoles(o, e, n, a), this._handleBackground(o, e, r), this.sketch2dBuilder.removeFaces(Array.from(n)), r.length > 0) {

                var i = new d.HSCore.Model.ExtraordinaryBackground(r.map((function(e) {

                    return {

                        outer: e.getAllCurves(),
                        holes: []
                    }
            })));
        this.sketch2dBuilder.changeBackground(i)
    }
this.sketch2dBuilder.addRegions(a), this.sketch2dBuilder.updateAppendix(), h(t, "onCommit", this, 3)([])
}
}, {

key: "_handleHoles",
value: function(e, t, n, a) {

    var r = this,
    o = new Set;
    e.forEach((function(e) {

        d.HSCore.Util.ExtraordinarySketch2d.getSketchFacesByEdge(e, t).forEach((function(e) {

            if (e.isOuter  &&  !o.has(e.face)) {

                if (e.face.topos.includes(d.HSCore.Model.OutdoorDrawingSketch2dBuilder.FaceTopoTag)) {

                    if (n.add(e.face), 3   == =  e.wire.coedges.length  &&  e.wire.coedges.every((function(e) {

                        return e.edge.curve instanceof d.HSCore.Model.ExtraordinaryLine2d
                    }))) return;
                if (2   == =  e.wire.coedges.length  &&  e.wire.coedges.every((function(e) {

                    return e.edge.curve instanceof d.HSCore.Model.ExtraordinaryCircleArc2d
                }))) return;
            var t = [],
            i = !1;
            e.wire.coedges.forEach((function(n, a) {

                if (!(i  &&  a   == =  e.wire.coedges.length - 1  ||  n.edge.curve instanceof d.HSCore.Model.ExtraordinaryCircle2d)) {

                    var o = n.edge.curve,
                    s = n.isRev ? o.to : o.from,
                    l = n.isRev ? o.from : o.to;
                    if (s   == =  r.vertex) {

                        var u;
                        0   == =  a ? (u = e.wire.coedges[e.wire.coedges.length - 1], i = !0) : (u = e.wire.coedges[a - 1], t.pop());
                        var c = u.edge.curve,
                        f = u.isRev ? c.to : c.from,
                        g = new p.Line2d(f, l);
                        t.push({

                            curve: g
                        })
                } else {

                var h = n.toMathCurve();
                t.push({

                    curve: h
                })
        }
}
}));
var s = new p.Loop(t.map((function(e) {

    return e.curve
}))),
l = [s.getAllCurves()];
s.isValid()  ||  (l = r._simplifyLoop(s)), l.forEach((function(t) {

    a.push({

        outer: t.map((function(e) {

            return {

                curve: e
            }
    })),
holes: [],
topo: "-1_".concat(e.face.topos.length ? e.face.topos.join(":") : void 0)
})
}))
}
o.add(e.face)
}
}))
}))
}
}, {

key: "_handleBackground",
value: function(e, t, n) {

    var a = this;
    if (e.some((function(e) {

        return e.isBackground
    }))) {

    var r = [];
    t.background.regions.forEach((function(e) {

        if (e.outer.some((function(e) {

            return e.containsPoint(a.vertex)
        })))
    if (3   == =  e.outer.length  &&  e.outer.every((function(e) {

        return e instanceof p.Line2d
    }))) r.push(e);
else {

    var t = [];
    e.outer.forEach((function(n, r) {

        if (n.containsPoint(a.vertex))
        if (n.getStartPt().equals(a.vertex));
        else if (n.getEndPt().equals(a.vertex)) {

            var o = r   == =  e.outer.length - 1 ? e.outer[0] : e.outer[r + 1],
            i = new p.Line2d(n.getStartPt(), o.getEndPt());
            t.push(i)
        } else n instanceof p.Line2d ? t.push(n) : n instanceof p.Arc2d ? n.isClosed() ? t.push(n) : t.push(new p.Line2d(n.getStartPt(), n.getEndPt())) : (console.assert(!1, "slabedit: background contains no supported curve type!"), t.push(n));
    else t.push(n)
}));
var n = new p.Loop(t),
o = [n.getAllCurves()];
n.isValid()  ||  (o = a._simplifyLoop(n)), o.forEach((function(e) {

    r.push({

        outer: e,
        holes: []
    })
}))
}
else r.push(e)
})), d.HSCore.Model.ExtraordinarySketch2dBuilder.PolygonTool().union(r.map((function(e) {

return e.outer
}))).forEach((function(e) {

n.push(new p.Loop(e[0]))
}))
}
}
}, {

key: "_simplifyLoop",
value: function(e) {

    var t = e.getAllCurves().map((function(e) {

        return {

            curve: e
        }
})),
n = d.HSCore.Model.ExtraordinarySketch2dBuilder.PolygonTool().exbool(t, 1e-6, {

    clean: 1,
    scaleFix: 0
}).root,
a = [];
return n.holes.forEach((function(e) {

    var t = [];
    e.forEach((function(e) {

        t.push(e.isRev ? e.edge.curve : e.edge.curve.reversed())
    })), a.push(t)
})), a
}
}, {

key: "onUndo",
value: function() {

    h(t, "onUndo", this, 3)([]), this.sketch2dBuilder.updateSketch2d()
}
}, {

key: "onRedo",
value: function() {

    h(t, "onRedo", this, 3)([]), this.sketch2dBuilder.updateSketch2d()
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "外部区域绘制-删除顶点"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.OutdoorDrawing
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
