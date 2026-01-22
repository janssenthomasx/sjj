/**
 * Module: module_3544
 * Original ID: 3544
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

    allSettled: function(e) {

        var n = this,
        t = i.f(n),
        r = t.resolve,
        s = t.reject,
        u = l((function() {

            var t = o(n.resolve),
            i = [],
            l = 0,
            s = 1;
            c(e, (function(e) {

                var o = l++,
                c = !1;
                s++, a(t, n, e).then((function(e) {

                    c  ||  (c = !0, i[o] = {

                        status: "fulfilled",
                        value: e
                    }, --s  ||  r(i))
            }), (function(e) {

            c  ||  (c = !0, i[o] = {

                status: "rejected",
                reason: e
            }, --s  ||  r(i))
    }))
})), --s  ||  r(i)
}));
return u.error  &&  s(u.value), t.promise
}
})
}
