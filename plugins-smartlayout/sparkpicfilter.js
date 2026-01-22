/**
 * Module: SparkPicFilter
 * Original ID: 270669
 * Exports: SparkPicFilter
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SparkPicFilter = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.SparkPicFilter = function(e) {

    function t() {

        return (0, a.default)(this, t),
        c(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "filter",
        value: function(e) {

            return null
        }
}])
}(HSApp.Selection.Filter)
}
