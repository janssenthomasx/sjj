/**
 * Module: module_2492
 * Original ID: 2492
 */

function(e, t, n) {

    var r = n(6384),
    i = n(7114),
    o = n(8351),
    a = n(6096),
    u = n(4160),
    s = n(1469),
    l = n(4144),
    c = n(6719),
    f = "[object Arguments]",
    d = "[object Array]",
    p = "[object Object]",
    h = Object.prototype.hasOwnProperty;
    e.exports = function(e, t, n, v, m, g) {

        var b = s(e),
        y = s(t),
        A = b ? d : u(e),
        _ = y ? d : u(t),
        w = (A = A  ==  f ? p : A)  ==  p,
        x = (_ = _  ==  f ? p : _)  ==  p,
        E = A  ==  _;
        if (E  &&  l(e)) {

            if (!l(t)) return !1;
            b = !0,
            w = !1
        }
    if (E  &&  !w) return g  ||  (g = new r),
    b  ||  c(e) ? i(e, t, n, v, m, g) : o(e, t, A, n, v, m, g);
    if (!(1 & n)) {

        var S = w  &&  h.call(e, "__wrapped__"),
        O = x  &&  h.call(t, "__wrapped__");
        if (S  ||  O) {

            var M = S ? e.value() : e,
            P = O ? t.value() : t;
            return g  ||  (g = new r),
            m(M, P, n, v, g)
        }
}
return !!E  &&  (g  ||  (g = new r), a(e, t, n, v, m, g))
}
}
