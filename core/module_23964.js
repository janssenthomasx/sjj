/**
 * Module: module_23964
 * Original ID: 23964
 */

(e, t, o) => {

    "use strict";
    var i = o(79227),
    n = o(61259),
    r = o(39943),
    a = o(53250),
    s = o(24200),
    l = o(87524),
    c = n("".charAt);
    i({

        target: "String",
        proto: !0,
        forced: l((function () {

            return "\ud842"  ! ==   "𠮷".at(-2)
        }))
}, {

at: function (e) {

    var t = s(r(this)),
    o = t.length,
    i = a(e),
    n = i  >=  0 ? i : o + i;
    return n < 0  ||  n  >=  o ? void 0 : c(t, n)
}
})
}
