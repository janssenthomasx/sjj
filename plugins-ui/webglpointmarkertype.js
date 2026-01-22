/**
 * Module: WebGLPointMarkerType
 * Original ID: 390715
 * Exports: WebGLPointMarkerType
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.WebGLPointMarkerType = void 0;
var o = i(n(999944)),
a = i(n(684190)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
t.WebGLPointMarkerType = HSApp.View.T3d.PointMarkerType,
t.default = function(e) {

    function t() {

        return (0, a.default)(this, t),
        c(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, o.default)(t)
}(HSApp.View.T3d.PointMarker)
}
