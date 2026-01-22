/**
 * Module: Background
 * Original ID: 23014
 * Exports: Background
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Background = void 0;
var r = a(n(684190)),
o = a(n(999944)),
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
t.Background = function(e) {

    function t() {

        return (0, r.default)(this, t),
        c(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "canShowDimensions",
        value: function() {

            return !0
        }
}])
}(u.HSApp.View.SVG.ExtraordinarySketch2d.Background)
}
