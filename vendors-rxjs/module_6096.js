/**
 * Module: module_6096
 * Original ID: 6096
 */

function(e, t, n) {

    var r = n(8234),
    i = Object.prototype.hasOwnProperty;
    e.exports = function(e, t, n, o, a, u) {

        var s = 1 & n,
        l = r(e),
        c = l.length;
        if (c  !=  r(t).length  &&  !s) return !1;
        for (var f = c; f--;) {

            var d = l[f];
            if (!(s ? d in t : i.call(t, d))) return !1
        }
    var p = u.get(e),
    h = u.get(t);
    if (p  &&  h) return p  ==  t  &&  h  ==  e;
    var v = !0;
    u.set(e, t),
    u.set(t, e);
    for (var m = s; ++f < c;) {

        var g = e[d = l[f]],
        b = t[d];
        if (o) var y = s ? o(b, g, d, t, e, u) : o(g, b, d, e, t, u);
        if (!(void 0   == =  y ? g   == =  b  ||  a(g, b, n, o, u) : y)) {

            v = !1;
            break
        }
    m  ||  (m = "constructor"  ==  d)
}
if (v  &&  !m) {

    var A = e.constructor,
    _ = t.constructor;
    A  ==  _  ||  !("constructor" in e)  ||  !("constructor" in t)  ||  "function"  ==  typeof A  &&  A instanceof A  &&  "function"  ==  typeof _  &&  _ instanceof _  ||  (v = !1)
}
return u.delete(e),
u.delete(t),
v
}
}
