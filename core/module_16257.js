/**
 * Module: module_16257
 * Original ID: 16257
 */

(e, t, o) => {

    "use strict";
    var i = o(79227),
    n = o(81482),
    r = o(61259),
    a = o(32111),
    s = o(13327),
    l = o(1540),
    c = o(6975),
    d = o(65076),
    h = o(52530),
    u = o(61656),
    g = o(17029),
    p = o(87524),
    f = o(9169),
    m = o(28816),
    y = o(47068);
    e.exports = function (e, t, o) {

        var _ = -1  ! ==   e.indexOf("Map"),
        C = -1  ! ==   e.indexOf("Weak"),
        S = _ ? "set" : "add",
        P = n[e],
        E = P  &&  P.prototype,
        M = P,
        v = {
        },
    b = function (e) {

        var t = r(E[e]);
        s(E, e, "add"  ==  e ? function (e) {

            return t(this, 0   == =  e ? 0 : e), this
        } : "delete"  ==  e ? function (e) {

        return !(C  &&  !g(e))  &&  t(this, 0   == =  e ? 0 : e)
    } : "get"  ==  e ? function (e) {

    return C  &&  !g(e) ? void 0 : t(this, 0   == =  e ? 0 : e)
} : "has"  ==  e ? function (e) {

return !(C  &&  !g(e))  &&  t(this, 0   == =  e ? 0 : e)
} : function (e, o) {

return t(this, 0   == =  e ? 0 : e, o), this
})
};
if (a(e, !h(P)  ||  !(C  ||  E.forEach  &&  !p((function () {

    (new P).entries().next()
}))))) M = o.getConstructor(t, e, _, S),
l.enable();
else if (a(e, !0)) {

    var T = new M,
    x = T[S](C ? {
    } : -0, 1)  !=  T,
I = p((function () {

    T.has(1)
})),
w = f((function (e) {

    new P(e)
})),
D = !C  &&  p((function () {

    for (var e = new P, t = 5; t--;) e[S](t, t);
    return !e.has(-0)
}));
w  ||  ((M = t((function (e, t) {

    d(e, E);
    var o = y(new P, e, M);
    return u(t)  ||  c(t, o[S], {

        that: o,
        AS_ENTRIES: _
    }), o
}))).prototype = E, E.constructor = M),
(I  ||  D)  &&  (b("delete"), b("has"), _  &&  b("get")),
(D  ||  x)  &&  b(S),
C  &&  E.clear  &&  delete E.clear
}
return v[e] = M,
i({

    global: !0,
    constructor: !0,
    forced: M  !=  P
}, v),
m(M, e),
C  ||  o.setStrong(M, e, _),
M
}
}
