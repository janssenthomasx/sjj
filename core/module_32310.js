/**
 * Module: module_32310
 * Original ID: 32310
 */

(e, t, o) => {

    "use strict";
    var i = o(47730),
    n = o(45381),
    r = o(77064),
    a = o(61656),
    s = o(98745),
    l = o(24200),
    c = o(39943),
    d = o(9087),
    h = o(20352),
    u = o(18243);
    n("match", (function (e, t, o) {

        return [function (t) {

                var o = c(this),
                n = a(t) ? void 0 : d(t, e);
                return n ? i(n, t, o) : new RegExp(t)[e](l(o))
            }, function (e) {

            var i = r(this),
            n = l(e),
            a = o(t, i, n);
            if (a.done) return a.value;
            if (!i.global) return u(i, n);
            var c = i.unicode;
            i.lastIndex = 0;
            for (var d, g = [], p = 0; null  ! ==   (d = u(i, n));) {

                var f = l(d[0]);
                g[p] = f, ""   == =  f  &&  (i.lastIndex = h(n, s(i.lastIndex), c)), p++
            }
        return 0   == =  p ? null : g
    }]
}))
}
