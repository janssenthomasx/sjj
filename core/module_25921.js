/**
 * Module: module_25921
 * Original ID: 25921
 */

(e, t, o) => {

    "use strict";
    var i = o(79227),
    n = o(61259),
    r = o(53250),
    a = o(74823),
    s = o(25994),
    l = o(87524),
    c = RangeError,
    d = String,
    h = Math.floor,
    u = n(s),
    g = n("".slice),
    p = n(1..toFixed),
    f = function (e, t, o) {

        return 0   == =  t ? o : t % 2  ==  1 ? f(e, t - 1, o * e) : f(e * e, t / 2, o)
    },
m = function (e, t, o) {

    for (var i = -1, n = o; ++i < 6;) n  +=  t * e[i],
    e[i] = n % 1e7,
    n = h(n / 1e7)
},
y = function (e, t) {

    for (var o = 6, i = 0; --o  >=  0;) i  +=  e[o],
    e[o] = h(i / t),
    i = i % t * 1e7
},
_ = function (e) {

    for (var t = 6, o = ""; --t  >=  0;)
    if (""  ! ==   o  ||  0   == =  t  ||  0  ! ==   e[t]) {

        var i = d(e[t]);
        o = ""   == =  o ? i : o + u("0", 7 - i.length) + i
    }
return o
};
i({

    target: "Number",
    proto: !0,
    forced: l((function () {

        return "0.000"  ! ==   p(8e-5, 3)  ||  "1"  ! ==   p(.9, 0)  ||  "1.25"  ! ==   p(1.255, 2)  ||  "1000000000000000128"  ! ==   p(0xde0b6b3a7640080, 0)
    }))  ||  !l((function () {

    p({
    })
}))
}, {

toFixed: function (e) {

    var t, o, i, n, s = a(this),
    l = r(e),
    h = [0, 0, 0, 0, 0, 0],
    p = "",
    C = "0";
    if (l < 0  ||  l > 20) throw c("Incorrect fraction digits");
    if (s  !=  s) return "NaN";
    if (s  <=  -1e21  ||  s  >=  1e21) return d(s);
    if (s < 0  &&  (p = "-", s = -s), s > 1e-21)
    if (o = (t = function (e) {

        for (var t = 0, o = e; o  >=  4096;) t  +=  12, o  /=  4096;
        for (; o  >=  2;) t  +=  1, o  /=  2;
        return t
    }(s * f(2, 69, 1)) - 69) < 0 ? s * f(2, -t, 1) : s / f(2, t, 1), o  *=  4503599627370496, (t = 52 - t) > 0) {

    for (m(h, 0, o), i = l; i  >=  7;) m(h, 1e7, 0), i  -=  7;
    for (m(h, f(10, i, 1), 0), i = t - 1; i  >=  23;) y(h, 1 << 23), i  -=  23;
    y(h, 1 << i), m(h, 1, 1), y(h, 2), C = _(h)
} else m(h, 0, o), m(h, 1 << -t, 0), C = _(h) + u("0", l);
return l > 0 ? p + ((n = C.length)  <=  l ? "0." + u("0", l - n) + C : g(C, 0, n - l) + "." + g(C, n - l)) : p + C
}
})
}
