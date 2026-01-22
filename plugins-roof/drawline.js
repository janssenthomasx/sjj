/**
 * Module: DrawLine
 * Original ID: 282368
 * Exports: DrawLine
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DrawLine = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = n(815362),
c = n(518193);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
t.DrawLine = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "_getCustomizedLines",
        value: function() {

            var e = c.HSApp.App.getApp().floorplan.scene.activeLayer,
            t = [];
            return e.roofsDrawing.getSketch().guidelines.forEach((function(e) {

                t.push([e.fromAnchor, e.endAnchor])
            })), e.roofsDrawing.drawingRegions.forEach((function(e) {

            var n = e.outerLoop;
            null  ==  n  ||  n.getAllCurves().forEach((function(e) {

                e instanceof u.Line2d  &&  t.push([e.getStartPt(), e.getEndPt()])
            }))
    })), t
}
}, {

key: "updatePickPointDimension",
value: function() {
}
}])
}(c.HSApp.ExtraordinarySketch2d.Gizmo.DrawExLinesWithAngle)
}
