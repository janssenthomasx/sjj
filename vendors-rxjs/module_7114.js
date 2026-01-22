/**
 * Module: module_7114
 * Original ID: 7114
 */

function(e, t, n) {

    var r = n(8668),
    i = n(2908),
    o = n(4757);
    e.exports = function(e, t, n, a, u, s) {

        var l = 1 & n,
        c = e.length,
        f = t.length;
        if (c  !=  f  &&  !(l  &&  f > c)) return !1;
        var d = s.get(e),
        p = s.get(t);
        if (d  &&  p) return d  ==  t  &&  p  ==  e;
        var h = -1,
        v = !0,
        m = 2 & n ? new r : void 0;
        for (s.set(e, t), s.set(t, e); ++h < c;) {

            var g = e[h],
            b = t[h];
            if (a) var y = l ? a(b, g, h, t, e, s) : a(g, b, h, e, t, s);
            if (void 0  ! ==   y) {

                if (y) continue;
                v = !1;
                break
            }
        if (m) {

            if (!i(t, (function(e, t) {

                if (!o(m, t)  &&  (g   == =  e  ||  u(g, e, n, a, s))) return m.push(t)
            }))) {

            v = !1;
            break
        }
} else if (g  ! ==   b  &&  !u(g, b, n, a, s)) {

v = !1;
break
}
}
return s.delete(e),
s.delete(t),
v
}
}
