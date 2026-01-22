/**
 * Module: BackgroundEdgeDimension
 * Original ID: 625897
 * Exports: BackgroundEdgeDimension
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BackgroundEdgeDimension = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(635589),
d = n(518193),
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
var h = d.HSApp.View.SVG.LinearDimensionStateEnum;
t.BackgroundEdgeDimension = function(e) {

    function t(e, n, a) {

        var o;
        return (0, r.default)(this, t),
        (o = f(this, t, [e, n, a]))._backgroundDimensions = void 0,
        o._backgroundDimensions = [],
        o
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "_getOrCreateEditDimension",
        value: function(e) {

            var n, a, r, o, i, u = this.canvas.gizmoManager.getAllGizmos().find((function(t) {

                return t.entity   == =  e
            }));
        return u ? (u.min = HSConstants.Constants.MIN_WALL_LENGTH, u.max = HSConstants.Constants.MAX_WALL_LENGTH, this._backgroundDimensions.push(u), u) : (n = t, a = "_getOrCreateEditDimension", r = this, o = 3, i = (0, l.default)((0, s.default)(1 & o ? n.prototype : n), a, r), 2 & o  &&  "function"  ==  typeof i ? function(e) {

            return i.apply(r, e)
        } : i)([e])
}
}, {

key: "onCleanup",
value: function() {

    var e = this,
    t = this.canvas  &&  this.canvas.gizmoManager;
    Object.values(this.dimensions).forEach((function(n) {

        var a;
        e._backgroundDimensions.includes(n) ? (null   == =  (a = n.valueChanged)  ||  void 0   == =  a  ||  a.unlistenAll(), n.updateState(h.editable, !1)) : (n.clear(), t.removeGizmo(n))
    })), this._backgroundDimensions = []
}
}, {

key: "updateDimensions",
value: function() {

    var e = this;
    this._activeDimension(this.edge, !1);
    var t = [];
    (this.curve instanceof c.HSCore.Model.ExtraordinaryLine2d  ||  this.curve instanceof c.HSCore.Model.ExtraordinaryCircleArc2d)  &&  [this.curve.from, this.curve.to].forEach((function(n) {

        var a = e.sketchBuilder.sketchable.getSketch(),
        r = c.HSCore.Util.ExtraordinarySketch2d.getAllEdgesByPoints(a, [n]),
        o = e.edge.curve.toMathCurve().clone().extendDouble(1);
        r.filter((function(t) {

            return t  ! ==   e.edge  &&  ![p.MathAlg.CurveCuvePositonType.OVERLAP, p.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP].includes(p.MathAlg.PositionJudge.curveCurveOverlap(o, t.curve.toMathCurve()))
        })).forEach((function(e) {

        t.push(e)
    }))
})), t.forEach((function(t) {

return e._activeDimension(t, !0)
}));
var n = this.edge ? [this.edge].concat(t) : t;
this._removeUnusedDimension(n), this._updatePositionDimension(this.edge)
}
}, {

key: "_activeDimension",
value: function(e, t) {

    var n = null  ==  e ? void 0 : e.curve;
    if (n) {

        var a = this._getOrCreateEditDimension(e);
        this.dimensions["".concat(e.id)] = a;
        var r, o = n;
        if (d.HSApp.View.SVG.Util.updateDimension(a, o.to, o.from, !0), a.updateState(h.disabled, !1), a.updateState(h.editable, !!t), t) null   == =  (r = a.valueChanged)  ||  void 0   == =  r  ||  r.listen(this.dimensionValueChangeCommit, this)
    }
}
}, {

key: "dimensionValueChangeCommit",
value: function(e) {

    var t, n = e.data.value - e.data.oldValue;
    if (e.data.gizmo) {

        var a = this.curve,
        r = e.data.gizmo.entity.curve,
        o = a.from,
        i = a.to,
        s = r.from,
        l = r.to,
        u = new c.HSCore.Util.Math.Vec2(l.x - s.x, l.y - s.y);
        u.setLength(n);
        var d = !1;
        i   == =  s ? d = !1 : o   == =  l  &&  (d = !0), t = d ? {

            x: u.x,
            y: u.y
        } : {

        x: -u.x,
        y: -u.y
    }
}
t  &&  this._createCommand(t, this.interactiveModel)
}
}])
}(d.HSApp.ExtraordinarySketch2d.Gizmo.Line2dDimension)
}
