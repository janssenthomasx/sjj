/**
 * Module: module_35633
 * Original ID: 35633
 * Dependencies: Symbol
 */

(e, t, o) => {

    var i = o(79227),
    n = o(13270),
    r = o(95888),
    a = o(47730),
    s = o(61259),
    l = o(87524),
    c = o(52530),
    d = o(69650),
    h = o(19883),
    u = o(27496),
    g = o(98126),
    p = String,
    f = n("JSON", "stringify"),
    m = s(/./.exec),
    y = s("".charAt),
    _ = s("".charCodeAt),
    C = s("".replace),
    S = s(1..toString),
    P = /[\uD800-\uDFFF]/g,
    E = /^[\uD800-\uDBFF]$/,
    M = /^[\uDC00-\uDFFF]$/,
    v = !g  ||  l((function () {

        var e = n("Symbol")();
        return "[null]"  !=  f([e])  ||  "{
        }"  !=  f({

        a: e
    })  ||  "{
}"  !=  f(Object(e))
})),
b = l((function () {

    return '"\\udf06\\ud834"'  ! ==   f("\udf06\ud834")  ||  '"\\udead"'  ! ==   f("\udead")
})),
T = function (e, t) {

    var o = h(arguments),
    i = u(t);
    if (c(i)  ||  void 0  ! ==   e  &&  !d(e)) return o[1] = function (e, t) {

        if (c(i)  &&  (t = a(i, this, p(e), t)), !d(t)) return t
    },
r(f, null, o)
},
x = function (e, t, o) {

    var i = y(o, t - 1),
    n = y(o, t + 1);
    return m(E, e)  &&  !m(M, n)  ||  m(M, e)  &&  !m(E, i) ? "\\u" + S(_(e, 0), 16) : e
};
f  &&  i({

    target: "JSON",
    stat: !0,
    arity: 3,
    forced: v  ||  b
}, {

stringify: function (e, t, o) {

    var i = h(arguments),
    n = r(v ? T : f, null, i);
    return b  &&  "string"  ==  typeof n ? C(n, P, x) : n
}
})
}
