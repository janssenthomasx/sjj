/**
 * Module: BackgroundEdgeDimension
 * Original ID: 408271
 * Exports: BackgroundEdgeDimension
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BackgroundEdgeDimension = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294)),
c = n(635589),
d = n(518193),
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
var g = d.HSApp.View.SVG.LinearDimensionStateEnum;
t.BackgroundEdgeDimension = function(e) {

    function t(e, n, i) {

        var r;
        return (0, a.default)(this, t),
        (r = f(this, t, [e, n, i]))._backgroundDimensions = void 0,
        r._backgroundDimensions = [],
        r
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "_getOrCreateEditDimension",
        value: function(e) {

            var n, i, a, r, o, u = this.canvas.gizmoManager.getAllGizmos().find((function(t) {

                return t.entity   == =  e
            }));
        return u ? (u.min = HSConstants.Constants.MIN_WALL_LENGTH, u.max = HSConstants.Constants.MAX_WALL_LENGTH, this._backgroundDimensions.push(u), u) : (n = t, i = "_getOrCreateEditDimension", a = this, r = 3, o = (0, l.default)((0, s.default)(1 & r ? n.prototype : n), i, a), 2 & r  &&  "function"  ==  typeof o ? function(e) {

            return o.apply(a, e)
        } : o)([e])
}
}, {

key: "onCleanup",
value: function() {

    var e = this,
    t = this.canvas  &&  this.canvas.gizmoManager;
    Object.values(this.dimensions).forEach((function(n) {

        var i;
        e._backgroundDimensions.includes(n) ? (null   == =  (i = n.valueChanged)  ||  void 0   == =  i  ||  i.unlistenAll(), n.updateState(g.editable, !1)) : (n.clear(), t.removeGizmo(n))
    })), this._backgroundDimensions = []
}
}, {

key: "updateDimensions",
value: function() {

    var e = this;
    this._activeDimension(this.edge, !1);
    var t = [];
    (this.curve instanceof c.HSCore.Model.ExtraordinaryLine2d  ||  this.curve instanceof c.HSCore.Model.ExtraordinaryCircleArc2d)  &&  [this.curve.from, this.curve.to].forEach((function(n) {

        var i = e.sketchBuilder.sketchable.getSketch(),
        a = c.HSCore.Util.ExtraordinarySketch2d.getAllEdgesByPoints(i, [n]),
        r = e.edge.curve.toMathCurve().clone().extendDouble(1);
        a.filter((function(t) {

            return t  ! ==   e.edge  &&  ![p.MathAlg.CurveCuvePositonType.OVERLAP, p.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP].includes(p.MathAlg.PositionJudge.curveCurveOverlap(r, t.curve.toMathCurve()))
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

        var i = this._getOrCreateEditDimension(e);
        this.dimensions["".concat(e.id)] = i;
        var a, r = n;
        if (d.HSApp.View.SVG.Util.updateDimension(i, r.to, r.from, !0), i.updateState(g.disabled, !1), i.updateState(g.editable, !!t), t) null   == =  (a = i.valueChanged)  ||  void 0   == =  a  ||  a.listen(this.dimensionValueChangeCommit, this)
    }
}
}, {

key: "dimensionValueChangeCommit",
value: function(e) {

    var t, n = e.data.value - e.data.oldValue;
    if (e.data.gizmo) {

        var i = this.curve,
        a = e.data.gizmo.entity.curve,
        r = i.from,
        o = i.to,
        s = a.from,
        l = a.to,
        u = new c.HSCore.Util.Math.Vec2(l.x - s.x, l.y - s.y);
        u.setLength(n);
        var d = !1;
        o   == =  s ? d = !1 : r   == =  l  &&  (d = !0), t = d ? {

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
