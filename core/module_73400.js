/**
 * Module: module_73400
 * Original ID: 73400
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

    race: function (e) {

        var t = this,
        o = a.f(t),
        i = o.reject,
        c = s((function () {

            var a = r(t.resolve);
            l(e, (function (e) {

                n(a, t, e).then(o.resolve, i)
            }))
    }));
return c.error  &&  i(c.value), o.promise
}
})
}
