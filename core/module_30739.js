/**
 * Module: module_30739
 * Original ID: 30739
 */

(e, t, o) => {

    "use strict";
    var i,
    n = o(79227),
    r = o(43953),
    a = o(1726).f,
    s = o(98745),
    l = o(24200),
    c = o(5538),
    d = o(39943),
    h = o(40143),
    u = o(28808),
    g = r("".startsWith),
    p = r("".slice),
    f = Math.min,
    m = h("startsWith");
    n({

        target: "String",
        proto: !0,
        forced: !(!u  &&  !m  &&  (i = a(String.prototype, "startsWith"), i  &&  !i.writable)  ||  m)
    }, {

    startsWith: function (e) {

        var t = l(d(this));
        c(e);
        var o = s(f(arguments.length > 1 ? arguments[1] : void 0, t.length)),
        i = l(e);
        return g ? g(t, i, o) : p(t, o, o + i.length)   == =  i
    }
})
}
