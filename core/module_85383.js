/**
 * Module: module_85383
 * Original ID: 85383
 */

(e, t, o) => {

    var i = o(63855),
    n = o(81482),
    r = o(61259),
    a = o(32111),
    s = o(47068),
    l = o(71154),
    c = o(66547).f,
    d = o(6368),
    h = o(57983),
    u = o(24200),
    g = o(85311),
    p = o(69278),
    f = o(21253),
    m = o(13327),
    y = o(87524),
    _ = o(98324),
    C = o(86812).enforce,
    S = o(93222),
    P = o(46976),
    E = o(88318),
    M = o(60715),
    v = P("match"),
    b = n.RegExp,
    T = b.prototype,
    x = n.SyntaxError,
    I = r(T.exec),
    w = r("".charAt),
    D = r("".replace),
    H = r("".indexOf),
    O = r("".slice),
    L = /^\?<[^\s\d!#%&*+ <= >@^][^\s!#%&*+ <= >@^]*>/,
    F = /a/g,
    R = /a/g,
    A = new b(F)  ! ==   F,
    B = p.MISSED_STICKY,
    U = p.UNSUPPORTED_Y;
    if (a("RegExp", i  &&  (!A  ||  B  ||  E  ||  M  ||  y((function () {

        return R[v] = !1, b(F)  !=  F  ||  b(R)  ==  R  ||  "/a/i"  !=  b(F, "i")
    }))))) {

    for (var k = function (e, t) {

        var o, i, n, r, a, c, p = d(T, this),
        f = h(e),
        m = void 0   == =  t,
        y = [],
        S = e;
        if (!p  &&  f  &&  m  &&  e.constructor   == =  k) return e;
        if ((f  ||  d(T, e))  &&  (e = e.source, m  &&  (t = g(S))), e = void 0   == =  e ? "" : u(e), t = void 0   == =  t ? "" : u(t), S = e, E  &&  "dotAll" in F  &&  (i = !!t  &&  H(t, "s") > -1)  &&  (t = D(t, /s/g, "")), o = t, B  &&  "sticky" in F  &&  (n = !!t  &&  H(t, "y") > -1)  &&  U  &&  (t = D(t, /y/g, "")), M  &&  (r = function (e) {

            for (var t, o = e.length, i = 0, n = "", r = [], a = {
            }, s = !1, l = !1, c = 0, d = ""; i  <=  o; i++) {

            if ("\\"   == =  (t = w(e, i))) t  +=  w(e, ++i);
            else if ("]"   == =  t) s = !1;
        else if (!s) switch (!0) {

            case "["   == =  t:
                s = !0;
                break;
                case "("   == =  t:
                I(L, O(e, i + 1))  &&  (i  +=  2, l = !0), n  +=  t, c++;
                continue;
                case ">"   == =  t  &&  l:
                if (""   == =  d  ||  _(a, d)) throw new x("Invalid capture group name");
                a[d] = !0, r[r.length] = [d, c], l = !1, d = "";
                continue
            }
        l ? d  +=  t : n  +=  t
    }
return [n, r]
}(e), e = r[0], y = r[1]), a = s(b(e, t), p ? this : T, k), (i  ||  n  ||  y.length)  &&  (c = C(a), i  &&  (c.dotAll = !0, c.raw = k(function (e) {

for (var t, o = e.length, i = 0, n = "", r = !1; i  <=  o; i++) "\\"  ! ==   (t = w(e, i)) ? r  ||  "."  ! ==   t ? ("["   == =  t ? r = !0 : "]"   == =  t  &&  (r = !1), n  +=  t) : n  +=  "[\\s\\S]" : n  +=  t + w(e, ++i);
return n
}(e), o)), n  &&  (c.sticky = !0), y.length  &&  (c.groups = y)), e  ! ==   S) try {

l(a, "source", ""   == =  S ? "(?:)" : S)
} catch (e) {

}
return a
}, W = c(b), j = 0; W.length > j;) f(k, b, W[j++]);
T.constructor = k, k.prototype = T, m(n, "RegExp", k, {

    constructor: !0
})
}
S("RegExp")
}
