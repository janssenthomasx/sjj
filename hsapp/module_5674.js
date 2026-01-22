/**
 * Module: module_5674
 * Original ID: 5674
 */

(e, t, i) => {

    var n = i(2824),
    s = i(9440),
    o = i(7608),
    r = i(4124),
    a = i(8180),
    l = i(8552);
    e.exports = function(e, t, i) {

        var c = -1,
        h = s,
        d = e.length,
        u = !0,
        p = [],
        g = p;
        if (i) u = !1,
        h = o;
        else if (d  >=  200) {

            var m = t ? null : a(e);
            if (m) return l(m);
            u = !1,
            h = r,
            g = new n
        } else g = t ? [] : p;
    e: for (; ++c < d;) {

        var f = e[c],
        y = t ? t(f) : f;
        if (f = i  ||  0  ! ==   f ? f : 0, u  &&  y  ==  y) {

            for (var C = g.length; C--;)
            if (g[C]   == =  y) continue e;
            t  &&  g.push(y),
            p.push(f)
        } else h(g, y, i)  ||  (g  ! ==   p  &&  g.push(y), p.push(f))
}
return p
}
}
