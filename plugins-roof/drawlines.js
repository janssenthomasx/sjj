/**
 * Module: DrawLines
 * Original ID: 61829
 * Exports: DrawLines
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DrawLines = void 0;
var r = a(n(420799)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(713688)),
c = a(n(690294)),
d = n(815362),
p = n(518193),
f = n(635589),
g = n(526695),
h = n(492426);

function v(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}

function y(e, t, n, a) {

    var r = (0, u.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.DrawLines = function(e) {

    function t() {

        var e;
        (0, o.default)(this, t);
        for (var n = arguments.length, a = new Array(n), r = 0; r < n; r++) a[r] = arguments[r];
        return (e = v(this, t, [].concat(a)))._isPathClosed = void 0,
        e
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "currentPathCurves",
        get: function() {

            for (var e = [], t = 1, n = 0; t < this._currentPath.length; n = t++) e.push(new d.Line2d(this._currentPath[n], this._currentPath[t]));
            return e
        }
}, {

key: "_initInference",
value: function() {

    this.inference = new p.HSApp.View.SVG.PointInference(this.context), this.inference.snapPixelOffset = 15
}
}, {

key: "getPenIndicatorStyle",
value: function() {

    return this._isCurrentIntersect ? h.Styles.intersectIndicatorStyle : y(t, "getPenIndicatorStyle", this, 3)([])
}
}, {

key: "_isCurrentStrokeIntersect",
value: function() {

    return !!y(t, "_isCurrentStrokeIntersect", this, 3)([])  ||  !!g.Util.isPointInSideRootSlab(this.pos)
}
}, {

key: "updateIntersectPath",
value: function() {
}
}, {

key: "doSnapping",
value: function(e, t) {

    var n = {
    };
return this.inference.solve(e, n, t) ? (this.snappedLines = n.indicateLines, n.offset  &&  (this.pos.x  +=  n.offset.x, this.pos.y  +=  n.offset.y)) : this.snappedLines = [], n
}
}, {

key: "_updateInference",
value: function() {

    var e = this._getSnapLines();
    this.inference.setSnapLines(e), this.inference.setCornerPoints(this._getSnapPoints())
}
}, {

key: "_getSnapPoints",
value: function() {

    var e = f.HSCore.Util.ExtraordinarySketch2d.getReferencePoints(this.cmd.sketch2dBuilder.getSketch());
    return e.push.apply(e, (0, r.default)(g.Util.getRootSlabReferencePoints())), e
}
}, {

key: "_getSnapLines",
value: function() {

    var e = [];
    if (e = (e = (e = e.concat(this._getSlabSnapLines())).concat(this._getOutdoorLayerSlabSnapLines())).concat(this._getGuildLines()), this._currentPath.length > 0) {

        var t, n = this.inference.getSnapLines(this._currentPath);
        (t = e).push.apply(t, (0, r.default)(n))
    }
return e
}
}, {

key: "_getGuildLines",
value: function() {

    var e = [];
    return this._cmd.sketch2dBuilder.getSketch().guidelines.forEach((function(t) {

        e.push([t.fromAnchor, t.endAnchor])
    })), e
}
}, {

key: "_getSlabSnapLines",
value: function() {

    var e = [];
    return f.HSCore.Doc.getDocManager().activeDocument.scene.rootLayer.slabBuilder.getGlobalPaths().forEach((function(t) {

        t.outer.forEach((function(t) {

            t.isLine()  &&  e.push([t.getStartPt(), t.getEndPt()])
        }))
})), e
}
}, {

key: "_getOutdoorLayerSlabSnapLines",
value: function() {

    var e = this,
    t = [],
    n = f.HSCore.Doc.getDocManager().activeDocument.scene.outdoorLayer;
    return f.HSCore.Util.Layer.getLayerProfileEdges(n).forEach((function(n) {

        var a = n.from,
        r = n.to;
        new d.Vector2(a).equals(r, g.outdoorTolerance)  ||  t.push([{

                x: a.x,
                y: a.y
            }, {

            x: r.x,
            y: r.y
        }]);
var o = e.inference.getSnapLines([a]);
t = t.concat(o)
})), t
}
}, {

key: "addPoint",
value: function(e) {

    this._isPreview = !0, this._activeDimension = void 0, this._currentPath.push(e), this.tryToGenerateRegion(), this._updateInference(), this.dirtyGraph()
}
}, {

key: "tryToGenerateRegion",
value: function() {

    if (!this.isCurrentPathClosed()) return !1;
    var e = g.Util.isClosedRegionsWithSlab(this.currentPathCurves);
    return 0   == =  e.length ? (this._isPathClosed  &&  (this._currentPath = this._currentPath.slice(-1)), !1) : (this.cmd.onReceive("gizmo.completeSinglePath", {

        paths: e
    }), this._currentPath = [], !0)
}
}, {

key: "isCurrentPathClosed",
value: function() {

    var e = this._currentPath;
    if (this._isPathClosed = !1, e.length < 2) return !1;
    if (e[0].equals(e[e.length - 1])) return this._isPathClosed = !0, !0;
    var t = this.pos;
    return !(!g.Util.isPointOnRootSlab(t)  &&  !g.Util.isPointIntersectWithOuterLayerSlab(t))
}
}, {

key: "_completeCurrentPath",
value: function() {

    this._currentPath = [], this.dirtyGraph()
}
}, {

key: "updatePickPointDimension",
value: function() {
}
}, {

key: "_getNormalTipKey",
value: function() {

    return "mixpaint_drawLine_tip"
}
}])
}(p.HSApp.ExtraordinarySketch2d.Gizmo.DrawExLinesWithAngle)
}
