/**
 * Module: module_65468
 * Original ID: 65468
 */

(e, t, o) => {

    "use strict";
    var i = o(72839),
    n = o(68801).has,
    r = o(82711),
    a = o(84100),
    s = o(2314),
    l = o(29190),
    c = o(50002);
    e.exports = function (e) {

        var t = i(this),
        o = a(e);
        if (r(t)  <=  o.size) return !1  ! ==   s(t, (function (e) {

            if (o.includes(e)) return !1
        }), !0);
    var d = o.getIterator();
    return !1  ! ==   l(d, (function (e) {

        if (n(t, e)) return c(d, "normal", !1)
    }))
}
}
