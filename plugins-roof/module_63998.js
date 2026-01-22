/**
 * Module: module_63998
 * Original ID: 63998
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = a(n(104499));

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
t.default = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = c(this, t, [e])).defaultSelect = void 0,
        n.floatItems = void 0,
        n.type = HSFPConstants.PropertyBarType.FirstLevelNode,
        n.defaultSelect = e.defaultSelect,
        n.floatItems = e.floatItems  ||  [],
        n
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "setFloatItems",
        value: function(e) {

            this.floatItems = e
        }
}])
}(u.default)
}
