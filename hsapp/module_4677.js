/**
 * Module: module_4677
 * Original ID: 4677
 */

(e, t, i) => {

    var n = i(3616),
    s = i(7106),
    o = i(6457),
    r = i(1330),
    a = i(674),
    l = i(5490),
    c = i(3473),
    h = i(7702),
    d = "[object Arguments]",
    u = "[object Array]",
    p = "[object Object]",
    g = Object.prototype.hasOwnProperty;
    e.exports = function(e, t, i, m, f, y) {

        var C = l(e),
        S = l(t),
        _ = C ? u : a(e),
        M = S ? u : a(t),
        v = (_ = _  ==  d ? p : _)  ==  p,
        E = (M = M  ==  d ? p : M)  ==  p,
        x = _  ==  M;
        if (x  &&  c(e)) {

            if (!c(t)) return !1;
            C = !0,
            v = !1
        }
    if (x  &&  !v) return y  ||  (y = new n),
    C  ||  h(e) ? s(e, t, i, m, f, y) : o(e, t, _, i, m, f, y);
    if (!(1 & i)) {

        var T = v  &&  g.call(e, "__wrapped__"),
        w = E  &&  g.call(t, "__wrapped__");
        if (T  ||  w) {

            var P = T ? e.value() : e,
            H = w ? t.value() : t;
            return y  ||  (y = new n),
            f(P, H, i, m, y)
        }
}
return !!x  &&  (y  ||  (y = new n), r(e, t, i, m, f, y))
}
}
