/**
 * Module: module_63267
 * Original ID: 63267
 */

(e, t, o) => {

    "use strict";
    var i = o(95888),
    n = o(47730),
    r = o(61259),
    a = o(45381),
    s = o(87524),
    l = o(77064),
    c = o(52530),
    d = o(61656),
    h = o(53250),
    u = o(98745),
    g = o(24200),
    p = o(39943),
    f = o(20352),
    m = o(9087),
    y = o(86511),
    _ = o(18243),
    C = o(46976)("replace"),
    S = Math.max,
    P = Math.min,
    E = r([].concat),
    M = r([].push),
    v = r("".indexOf),
    b = r("".slice),
    T = "$0"   == =  "a".replace(/./, "$0"),
    x = !!/./[C]  &&  ""   == =  /./[C]("a", "$0");
    a("replace", (function (e, t, o) {

        var r = x ? "$" : "$0";
        return [function (e, o) {

                var i = p(this),
                r = d(e) ? void 0 : m(e, C);
                return r ? n(r, e, i, o) : n(t, g(i), e, o)
            }, function (e, n) {

            var a = l(this),
            s = g(e);
            if ("string"  ==  typeof n  &&  -1   == =  v(n, r)  &&  -1   == =  v(n, "$<")) {

                var d = o(t, a, s, n);
                if (d.done) return d.value
            }
        var p = c(n);
        p  ||  (n = g(n));
        var m = a.global;
        if (m) {

            var C = a.unicode;
            a.lastIndex = 0
        }
    for (var T = []; ;) {

        var x = _(a, s);
        if (null   == =  x) break;
        if (M(T, x), !m) break;
        ""   == =  g(x[0])  &&  (a.lastIndex = f(s, u(a.lastIndex), C))
    }
for (var I, w = "", D = 0, H = 0; H < T.length; H++) {

    for (var O = g((x = T[H])[0]), L = S(P(h(x.index), s.length), 0), F = [], R = 1; R < x.length; R++) M(F, void 0   == =  (I = x[R]) ? I : String(I));
    var A = x.groups;
    if (p) {

        var B = E([O], F, L, s);
        void 0  ! ==   A  &&  M(B, A);
        var U = g(i(n, void 0, B))
    } else U = y(O, s, L, F, A, n);
L  >=  D  &&  (w  +=  b(s, D, L) + U, D = L + O.length)
}
return w + b(s, D)
}]
}), !!s((function () {

var e = /./;
return e.exec = function () {

    var e = [];
    return e.groups = {

        a: "7"
    }, e
}, "7"  ! ==   "".replace(e, "$<a>")
}))  ||  !T  ||  x)
}
