/**
 * Module: module_37343
 * Original ID: 37343
 */

(e, t, o) => {

    "use strict";
    var i = o(47730),
    n = o(45381),
    r = o(77064),
    a = o(61656),
    s = o(39943),
    l = o(73115),
    c = o(24200),
    d = o(9087),
    h = o(18243);
    n("search", (function (e, t, o) {

        return [function (t) {

                var o = s(this),
                n = a(t) ? void 0 : d(t, e);
                return n ? i(n, t, o) : new RegExp(t)[e](c(o))
            }, function (e) {

            var i = r(this),
            n = c(e),
            a = o(t, i, n);
            if (a.done) return a.value;
            var s = i.lastIndex;
            l(s, 0)  ||  (i.lastIndex = 0);
            var d = h(i, n);
            return l(i.lastIndex, s)  ||  (i.lastIndex = s), null   == =  d ? -1 : d.index
        }]
}))
}
