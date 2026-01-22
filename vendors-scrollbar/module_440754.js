/**
 * Module: module_440754
 * Original ID: 440754
 */

function(e, t, n) {

    var r,
    a,
    i,
    s = n(194243);
    i = function() {

        "use strict";

        function e(n, r, a, i, s) {

            for (; i > a;) {

                if (i - a > 600) {

                    var o = i - a + 1,
                    d = r - a + 1,
                    l = Math.log(o),
                    u = .5 * Math.exp(2 * l / 3),
                    _ = .5 * Math.sqrt(l * u * (o - u) / o) * (d - o / 2 < 0 ? -1 : 1);
                    e(n, r, Math.max(a, Math.floor(r - d * u / o + _)), Math.min(i, Math.floor(r + (o - d) * u / o + _)), s)
                }
            var c = n[r],
            m = a,
            h = i;
            for (t(n, a, r), s(n[i], c) > 0  &&  t(n, a, i); m < h;) {

                for (t(n, m, h), m++, h--; s(n[m], c) < 0;) m++;
                for (; s(n[h], c) > 0;) h--
            }
        0   == =  s(n[a], c) ? t(n, a, h) : t(n, ++h, i),
        h  <=  r  &&  (a = h + 1),
        r  <=  h  &&  (i = h - 1)
    }
}

function t(e, t, n) {

    var r = e[t];
    e[t] = e[n],
    e[n] = r
}

function n(e, t) {

    return e < t ? -1 : e > t ? 1 : 0
}
return function(t, r, a, i, s) {

    e(t, r, a  ||  0, i  ||  t.length - 1, s  ||  n)
}
},
"object"   == =  s(t) ? e.exports = i() : void 0   == =  (a = "function"  ==  typeof(r = i) ? r.call(t, n, t, e) : r)  ||  (e.exports = a)
}
