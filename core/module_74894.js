/**
 * Module: module_74894
 * Original ID: 74894
 */

(e, t, o) => {

    "use strict";
    var i = o(79227),
    n = o(47730),
    r = o(94743),
    a = o(68614),
    s = o(4012),
    l = o(6975);
    i({

        target: "Promise",
        stat: !0,
        forced: o(53482)
    }, {

    all: function (e) {

        var t = this,
        o = a.f(t),
        i = o.resolve,
        c = o.reject,
        d = s((function () {

            var o = r(t.resolve),
            a = [],
            s = 0,
            d = 1;
            l(e, (function (e) {

                var r = s++,
                l = !1;
                d++, n(o, t, e).then((function (e) {

                    l  ||  (l = !0, a[r] = e, --d  ||  i(a))
                }), c)
        })), --d  ||  i(a)
}));
return d.error  &&  c(d.value), o.promise
}
})
}
