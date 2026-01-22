/**
 * Module: module_7106
 * Original ID: 7106
 */

(e, t, i) => {

    var n = i(2824),
    s = i(3589),
    o = i(4124);
    e.exports = function(e, t, i, r, a, l) {

        var c = 1 & i,
        h = e.length,
        d = t.length;
        if (h  !=  d  &&  !(c  &&  d > h)) return !1;
        var u = l.get(e),
        p = l.get(t);
        if (u  &&  p) return u  ==  t  &&  p  ==  e;
        var g = -1,
        m = !0,
        f = 2 & i ? new n : void 0;
        for (l.set(e, t), l.set(t, e); ++g < h;) {

            var y = e[g],
            C = t[g];
            if (r) var S = c ? r(C, y, g, t, e, l) : r(y, C, g, e, t, l);
            if (void 0  ! ==   S) {

                if (S) continue;
                m = !1;
                break
            }
        if (f) {

            if (!s(t, (function(e, t) {

                if (!o(f, t)  &&  (y   == =  e  ||  a(y, e, i, r, l))) return f.push(t)
            }))) {

            m = !1;
            break
        }
} else if (y  ! ==   C  &&  !a(y, C, i, r, l)) {

m = !1;
break
}
}
return l.delete(e),
l.delete(t),
m
}
}
