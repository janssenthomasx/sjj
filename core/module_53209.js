/**
 * Module: module_53209
 * Original ID: 53209
 */

(e, t, o) => {

    "use strict";
    var i = o(79227),
    n = o(61259),
    r = o(94743),
    a = o(13818),
    s = o(40087),
    l = o(27103),
    c = o(24200),
    d = o(87524),
    h = o(71881),
    u = o(43247),
    g = o(20321),
    p = o(28031),
    f = o(89675),
    m = o(1187),
    y = [],
    _ = n(y.sort),
    C = n(y.push),
    S = d((function () {

        y.sort(void 0)
    })),
P = d((function () {

    y.sort(null)
})),
E = u("sort"),
M = !d((function () {

    if (f) return f < 70;
    if (!(g  &&  g > 3)) {

        if (p) return !0;
        if (m) return m < 603;
        var e, t, o, i, n = "";
        for (e = 65; e < 76; e++) {

            switch (t = String.fromCharCode(e), e) {

                case 66:
                case 69:
                case 70:
                case 72:
                o = 3;
                break;
                case 68:
                case 71:
                o = 4;
                break;
                default:
                o = 2
            }
        for (i = 0; i < 47; i++) y.push({

            k: t + i,
            v: o
        })
}
for (y.sort((function (e, t) {

    return t.v - e.v
})), i = 0; i < y.length; i++) t = y[i].k.charAt(0), n.charAt(n.length - 1)  ! ==   t  &&  (n  +=  t);
return "DGBEFHACIJK"  ! ==   n
}
}));
i({

    target: "Array",
    proto: !0,
    forced: S  ||  !P  ||  !E  ||  !M
}, {

sort: function (e) {

    void 0  ! ==   e  &&  r(e);
    var t = a(this);
    if (M) return void 0   == =  e ? _(t) : _(t, e);
    var o, i, n = [],
    d = s(t);
    for (i = 0; i < d; i++) i in t  &&  C(n, t[i]);
    for (h(n, function (e) {

        return function (t, o) {

            return void 0   == =  o ? -1 : void 0   == =  t ? 1 : void 0  ! ==   e ? +e(t, o)  ||  0 : c(t) > c(o) ? 1 : -1
        }
}(e)), o = s(n), i = 0; i < o;) t[i] = n[i++];
for (; i < d;) l(t, i++);
return t
}
})
}
