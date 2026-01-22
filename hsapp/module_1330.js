/**
 * Module: module_1330
 * Original ID: 1330
 */

(e, t, i) => {

    var n = i(9549),
    s = Object.prototype.hasOwnProperty;
    e.exports = function(e, t, i, o, r, a) {

        var l = 1 & i,
        c = n(e),
        h = c.length;
        if (h  !=  n(t).length  &&  !l) return !1;
        for (var d = h; d--;) {

            var u = c[d];
            if (!(l ? u in t : s.call(t, u))) return !1
        }
    var p = a.get(e),
    g = a.get(t);
    if (p  &&  g) return p  ==  t  &&  g  ==  e;
    var m = !0;
    a.set(e, t),
    a.set(t, e);
    for (var f = l; ++d < h;) {

        var y = e[u = c[d]],
        C = t[u];
        if (o) var S = l ? o(C, y, u, t, e, a) : o(y, C, u, e, t, a);
        if (!(void 0   == =  S ? y   == =  C  ||  r(y, C, i, o, a) : S)) {

            m = !1;
            break
        }
    f  ||  (f = "constructor"  ==  u)
}
if (m  &&  !f) {

    var _ = e.constructor,
    M = t.constructor;
    _  ==  M  ||  !("constructor" in e)  ||  !("constructor" in t)  ||  "function"  ==  typeof _  &&  _ instanceof _  &&  "function"  ==  typeof M  &&  M instanceof M  ||  (m = !1)
}
return a.delete(e),
a.delete(t),
m
}
}
