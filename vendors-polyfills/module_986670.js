/**
 * Module: module_986670
 * Original ID: 986670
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

    race: function(e) {

        var n = this,
        t = i.f(n),
        r = t.reject,
        s = l((function() {

            var i = o(n.resolve);
            c(e, (function(e) {

                a(i, n, e).then(t.resolve, r)
            }))
    }));
return s.error  &&  r(s.value), t.promise
}
})
}
