/**
 * Module: module_2378
 * Original ID: 2378
 */

(e, t, i) => {

    var n = i(3616),
    s = i(3092),
    o = i(266),
    r = i(2374),
    a = i(9409),
    l = i(5623),
    c = i(9302),
    h = i(3766),
    d = i(5793),
    u = i(9549),
    p = i(4174),
    g = i(674),
    m = i(6410),
    f = i(6108),
    y = i(8096),
    C = i(5490),
    S = i(3473),
    _ = i(7925),
    M = i(5464),
    v = i(339),
    E = i(6055),
    x = i(8460),
    T = "[object Arguments]",
    w = "[object Function]",
    P = "[object Object]",
    H = {
    };
H[T] = H["[object Array]"] = H["[object ArrayBuffer]"] = H["[object DataView]"] = H["[object Boolean]"] = H["[object Date]"] = H["[object Float32Array]"] = H["[object Float64Array]"] = H["[object Int8Array]"] = H["[object Int16Array]"] = H["[object Int32Array]"] = H["[object Map]"] = H["[object Number]"] = H[P] = H["[object RegExp]"] = H["[object Set]"] = H["[object String]"] = H["[object Symbol]"] = H["[object Uint8Array]"] = H["[object Uint8ClampedArray]"] = H["[object Uint16Array]"] = H["[object Uint32Array]"] = !0,
H["[object Error]"] = H[w] = H["[object WeakMap]"] = !1,
e.exports = function e(t, i, b, A, D, I) {

    var O,
    L = 1 & i,
    k = 2 & i,
    R = 4 & i;
    if (b  &&  (O = D ? b(t, A, D, I) : b(t)), void 0  ! ==   O) return O;
    if (!M(t)) return t;
    var F = C(t);
    if (F) {

        if (O = m(t), !L) return c(t, O)
    } else {

    var V = g(t),
    N = V  ==  w  ||  "[object GeneratorFunction]"  ==  V;
    if (S(t)) return l(t, L);
    if (V  ==  P  ||  V  ==  T  ||  N  &&  !D) {

        if (O = k  ||  N ? {
        } : y(t), !L) return k ? d(t, a(O, t)) : h(t, r(O, t))
} else {

if (!H[V]) return D ? t : {
};
O = f(t, V, L)
}
}
I  ||  (I = new n);
var U = I.get(t);
if (U) return U;
I.set(t, O),
v(t) ? t.forEach((function(n) {

    O.add(e(n, i, b, n, t, I))
})) : _(t)  &&  t.forEach((function(n, s) {

O.set(s, e(n, i, b, s, t, I))
}));
var z = F ? void 0 : (R ? k ? p : u : k ? x : E)(t);
return s(z  ||  t, (function(n, s) {

    z  &&  (n = t[s = n]), o(O, s, e(n, i, b, s, t, I))
})),
O
}
}
