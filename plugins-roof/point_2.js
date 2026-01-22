/**
 * Module: Point
 * Original ID: 209442
 * Exports: Point
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Point = void 0;
var r = a(n(999944)),
o = a(n(684190)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = n(518193);

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.Point = function(e) {

    function t(e, n, a, r) {

        return (0, o.default)(this, t),
        c(this, t, [e, n, a, r, new p(r, e)])
    }
return (0, l.default)(t, e),
(0, r.default)(t)
}(u.HSApp.View.SVG.ExtraordinarySketch2d.Point2d);
var p = function(e) {

    function t() {

        return (0, o.default)(this, t),
        c(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "_getMoveCmdType",
        value: function() {

            return HSFPConstants.CommandType.OutdoorDrawing.MovePoint
        }
}])
}(u.HSApp.View.SVG.ExtraordinarySketch2d.Point2dController)
}
