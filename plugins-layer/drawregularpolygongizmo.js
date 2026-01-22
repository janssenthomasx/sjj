/**
 * Module: DrawRegularPolygonGizmo
 * Original ID: 832070
 * Exports: DrawRegularPolygonGizmo
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DrawRegularPolygonGizmo = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
u = n(518193);

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.DrawRegularPolygonGizmo = function(e) {

    function t() {

        return (0, a.default)(this, t),
        c(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "_getNormalTipKey",
        value: function() {

            return "slab_edit_sketch_draw_regular_polygon_tip"
        }
}])
}(u.HSApp.ExtraordinarySketch2d.Gizmo.DrawExRegularPolygonGizmo)
}
