/**
 * Module: module_7265
 * Original ID: 7265
 */

(e, t, i) => {

    var n = i(3616),
    s = i(9435);
    e.exports = function(e, t, i, o) {

        var r = i.length,
        a = r,
        l = !o;
        if (null  ==  e) return !a;
        for (e = Object(e); r--;) {

            var c = i[r];
            if (l  &&  c[2] ? c[1]  ! ==   e[c[0]] : !(c[0] in e)) return !1
        }
    for (; ++r < a;) {

        var h = (c = i[r])[0],
        d = e[h],
        u = c[1];
        if (l  &&  c[2]) {

            if (void 0   == =  d  &&  !(h in e)) return !1
        } else {

        var p = new n;
        if (o) var g = o(d, u, h, e, t, p);
        if (!(void 0   == =  g ? s(u, d, 3, o, p) : g)) return !1
    }
}
return !0
}
}
