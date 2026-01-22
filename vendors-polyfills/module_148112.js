/**
 * Module: module_148112
 * Original ID: 148112
 */

(e, n, t) => {

    "use strict";
    var r = t(14709),
    a = t(948496),
    o = t(61177),
    i = t(109532),
    l = t(514498),
    c = t(132481);
    r({

        target: "Promise",
        stat: !0,
        forced: t(971964)
    }, {

    all: function(e) {

        var n = this,
        t = i.f(n),
        r = t.resolve,
        s = t.reject,
        u = l((function() {

            var t = o(n.resolve),
            i = [],
            l = 0,
            u = 1;
            c(e, (function(e) {

                var o = l++,
                c = !1;
                u++, a(t, n, e).then((function(e) {

                    c  ||  (c = !0, i[o] = e, --u  ||  r(i))
                }), s)
        })), --u  ||  r(i)
}));
return u.error  &&  s(u.value), t.promise
}
})
}
