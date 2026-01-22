/**
 * Module: DrawRectangleGizmo
 * Original ID: 934655
 * Exports: DrawRectangleGizmo
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DrawRectangleGizmo = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(518193),
d = n(815362);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}

function g(e, t, n, a) {

    var r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.DrawRectangleGizmo = function(e) {

    function t(e, n, a) {

        var o;
        return (0, r.default)(this, t),
        (o = p(this, t, [e, n, a])).strokeLine = void 0,
        o.styles.pathStyle = {

            "stroke-dasharray": "none",
            "vector-effect": "non-scaling-stroke",
            "stroke-width": 1,
            "stroke-opacity": 1,
            stroke: "#000000",
            fill: "#6211ff",
            opacity: .1,
            "pointer-events": "none"
        },
    o
}
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "onDraw",
        value: function() {

            if (g(t, "onDraw", this, 3)([]), this.strokeLine) this.updateStrokeLine();
            else {

                var e = this.context.path("").attr({

                    stroke: "#5f5f5f",
                    "vector-effect": "non-scaling-stroke",
                    "pointer-events": "none"
                });
            this.strokeLine = e
        }
}
}, {

key: "updateStrokeLine",
value: function() {

    if (2   == =  this.path.length) {

        var e = this._getPathsSvg([
            [{

                    x: this.path[1].x,
                    y: this.path[0].y
                }, {

                x: this.path[1].x,
                y: this.path[1].y
            }, {

            x: this.path[0].x,
            y: this.path[1].y
        }]
]);
e  &&  ""  ! ==   e ? (this.strokeLine.attr({

    d: e
}), this.strokeLine.show()) : this.strokeLine.hide()
} else this.strokeLine.hide()
}
}, {

key: "getInferenceGuideLines",
value: function(e) {

    var t = c.HSApp.App.getApp().floorplan.scene.activeLayer,
    n = [];
    return t.roofsDrawing.getSketch().guidelines.forEach((function(e) {

        n.push([e.fromAnchor, e.endAnchor])
    })), n
}
}, {

key: "onCleanup",
value: function() {

    this.strokeLine  &&  (this.strokeLine.remove(), this.strokeLine = void 0), g(t, "onCleanup", this, 3)([])
}
}, {

key: "onESC",
value: function() {

    g(t, "onESC", this, 3)([]), this.dirtyGraph()
}
}, {

key: "getConstructInferenceLines",
value: function() {

    var e = c.HSApp.ExtraordinarySketch2d.Util.getConstructWithHolesInferenceLines();
    return c.HSApp.App.getApp().floorplan.scene.activeLayer.roofsDrawing.drawingRegions.forEach((function(t) {

        var n = t.outerLoop;
        null  ==  n  ||  n.getAllCurves().forEach((function(t) {

            t instanceof d.Line2d  &&  e.push([t.getStartPt(), t.getEndPt()])
        }))
})), e
}
}, {

key: "_getNormalTipKey",
value: function() {

    return "mixpaint_drawRegion_tip"
}
}])
}(c.HSApp.ExtraordinarySketch2d.Gizmo.DrawExRectangleGizmo)
}
