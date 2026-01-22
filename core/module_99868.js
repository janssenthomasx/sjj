/**
 * Module: module_99868
 * Original ID: 99868
 */

(e, t, o) => {

    "use strict";
    var i,
    n,
    r = o(47730),
    a = o(61259),
    s = o(24200),
    l = o(35710),
    c = o(69278),
    d = o(80880),
    h = o(50179),
    u = o(86812).get,
    g = o(88318),
    p = o(60715),
    f = d("native-string-replace", String.prototype.replace),
    m = RegExp.prototype.exec,
    y = m,
    _ = a("".charAt),
    C = a("".indexOf),
    S = a("".replace),
    P = a("".slice),
    E = (n = /b*/g, r(m, i = /a/, "a"), r(m, n, "a"), 0  ! ==   i.lastIndex  ||  0  ! ==   n.lastIndex),
    M = c.BROKEN_CARET,
    v = void 0  ! ==   /()??/.exec("")[1];
    (E  ||  v  ||  M  ||  g  ||  p)  &&  (y = function (e) {

        var t, o, i, n, a, c, d, g = this,
        p = u(g),
        b = s(e),
        T = p.raw;
        if (T) return T.lastIndex = g.lastIndex, t = r(y, T, b), g.lastIndex = T.lastIndex, t;
        var x = p.groups,
        I = M  &&  g.sticky,
        w = r(l, g),
        D = g.source,
        H = 0,
        O = b;
        if (I  &&  (w = S(w, "y", ""), -1   == =  C(w, "g")  &&  (w  +=  "g"), O = P(b, g.lastIndex), g.lastIndex > 0  &&  (!g.multiline  ||  g.multiline  &&  "\n"  ! ==   _(b, g.lastIndex - 1))  &&  (D = "(?: " + D + ")", O = " " + O, H++), o = new RegExp("^(?:" + D + ")", w)), v  &&  (o = new RegExp("^" + D + "$(?!\\s)", w)), E  &&  (i = g.lastIndex), n = r(m, I ? o : g, O), I ? n ? (n.input = P(n.input, H), n[0] = P(n[0], H), n.index = g.lastIndex, g.lastIndex  +=  n[0].length) : g.lastIndex = 0 : E  &&  n  &&  (g.lastIndex = g.global ? n.index + n[0].length : i), v  &&  n  &&  n.length > 1  &&  r(f, n[0], o, (function () {

            for (a = 1; a < arguments.length - 2; a++) void 0   == =  arguments[a]  &&  (n[a] = void 0)
        })), n  &&  x)
    for (n.groups = c = h(null), a = 0; a < x.length; a++) c[(d = x[a])[0]] = n[d[1]];
    return n
}),
e.exports = y
}
