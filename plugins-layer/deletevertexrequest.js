/**
 * Module: DeleteVertexRequest
 * Original ID: 295419
 * Exports: DeleteVertexRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DeleteVertexRequest = void 0;
var r = i(n(684190)),
o = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
u = i(n(713688)),
c = i(n(690294)),
d = n(635589),
p = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var r,
        o,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return s;
    if (r = t ? i : n) {

        if (r.has(e)) return r.get(e);
        r.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((o = (r = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (o.get  ||  o.set) ? r(s, l, o) : s[l] = e[l]);
return s
}(e, t)
}(n(815362));

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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

function g(e, t, n, i) {

    var a = (0, u.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.DeleteVertexRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, r.default)(this, t),
        (i = f(this, t)).sketch2dBuilder = e,
        i.vertex = n,
        i
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this.sketch2dBuilder.getSketch(),
            n = new Set,
            i = [],
            a = [],
            r = d.HSCore.Util.ExtraordinarySketch2d.getConnectedEdgesByExPoint(e, this.vertex);
            if (this._handleHoles(r, e, n, i), this._handleBackground(r, e, a), this.sketch2dBuilder.removeFaces(Array.from(n)), a.length > 0) {

                var o = new d.HSCore.Model.ExtraordinaryBackground(a.map((function(e) {

                    return {

                        outer: e.getAllCurves(),
                        holes: []
                    }
            })));
        this.sketch2dBuilder.changeBackground(o)
    }
this.sketch2dBuilder.addRegions(i), this.sketch2dBuilder.updateAppendix(), g(t, "onCommit", this, 3)([])
}
}, {

key: "_handleHoles",
value: function(e, t, n, i) {

    var a = this,
    r = new Set;
    e.forEach((function(e) {

        d.HSCore.Util.ExtraordinarySketch2d.getSketchFacesByEdge(e, t).forEach((function(e) {

            if (e.isOuter  &&  !r.has(e.face)) {

                if (e.face.topos.includes(d.HSCore.Model.LayerSketch2dBuilder.HoleTopoTag)) {

                    if (n.add(e.face), 3   == =  e.wire.coedges.length  &&  e.wire.coedges.every((function(e) {

                        return e.edge.curve instanceof d.HSCore.Model.ExtraordinaryLine2d
                    }))) return;
                if (2   == =  e.wire.coedges.length  &&  e.wire.coedges.every((function(e) {

                    return e.edge.curve instanceof d.HSCore.Model.ExtraordinaryCircleArc2d
                }))) return;
            var t = [],
            o = !1;
            e.wire.coedges.forEach((function(n, i) {

                if (!(o  &&  i   == =  e.wire.coedges.length - 1  ||  n.edge.curve instanceof d.HSCore.Model.ExtraordinaryCircle2d)) {

                    var r = n.edge.curve,
                    s = n.isRev ? r.to : r.from,
                    l = n.isRev ? r.from : r.to;
                    if (s   == =  a.vertex) {

                        var u;
                        0   == =  i ? (u = e.wire.coedges[e.wire.coedges.length - 1], o = !0) : (u = e.wire.coedges[i - 1], t.pop());
                        var c = u.edge.curve,
                        f = u.isRev ? c.to : c.from,
                        h = new p.Line2d(f, l);
                        t.push({

                            curve: h
                        })
                } else {

                var g = n.toMathCurve();
                t.push({

                    curve: g
                })
        }
}
}));
var s = new p.Loop(t.map((function(e) {

    return e.curve
}))),
l = [s.getAllCurves()];
s.isValid()  ||  (l = a._simplifyLoop(s)), l.forEach((function(t) {

    i.push({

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
r.add(e.face)
}
}))
}))
}
}, {

key: "_handleBackground",
value: function(e, t, n) {

    var i = this;
    if (e.some((function(e) {

        return e.isBackground
    }))) {

    var a = [];
    t.background.regions.forEach((function(e) {

        if (e.outer.some((function(e) {

            return e.containsPoint(i.vertex)
        })))
    if (3   == =  e.outer.length  &&  e.outer.every((function(e) {

        return e instanceof p.Line2d
    }))) a.push(e);
else {

    var t = [];
    e.outer.forEach((function(n, a) {

        if (n.containsPoint(i.vertex))
        if (n.getStartPt().equals(i.vertex));
        else if (n.getEndPt().equals(i.vertex)) {

            var r = a   == =  e.outer.length - 1 ? e.outer[0] : e.outer[a + 1],
            o = new p.Line2d(n.getStartPt(), r.getEndPt());
            t.push(o)
        } else n instanceof p.Line2d ? t.push(n) : n instanceof p.Arc2d ? n.isClosed() ? t.push(n) : t.push(new p.Line2d(n.getStartPt(), n.getEndPt())) : (console.assert(!1, "slabedit: background contains no supported curve type!"), t.push(n));
    else t.push(n)
}));
var n = new p.Loop(t),
r = [n.getAllCurves()];
n.isValid()  ||  (r = i._simplifyLoop(n)), r.forEach((function(e) {

    a.push({

        outer: e,
        holes: []
    })
}))
}
else a.push(e)
})), d.HSCore.Model.ExtraordinarySketch2dBuilder.PolygonTool().union(a.map((function(e) {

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
i = [];
return n.holes.forEach((function(e) {

    var t = [];
    e.forEach((function(e) {

        t.push(e.isRev ? e.edge.curve : e.edge.curve.reversed())
    })), i.push(t)
})), i
}
}, {

key: "onUndo",
value: function() {

    g(t, "onUndo", this, 3)([]), this.sketch2dBuilder.updateSketch2d()
}
}, {

key: "onRedo",
value: function() {

    g(t, "onRedo", this, 3)([]), this.sketch2dBuilder.updateSketch2d()
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "楼板编辑删除顶点"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.SlabEdit
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
