/**
 * Module: module_86511
 * Original ID: 86511
 */

(e, t, o) => {

    var i = o(61259),
    n = o(13818),
    r = Math.floor,
    a = i("".charAt),
    s = i("".replace),
    l = i("".slice),
    c = /\$([$&'`]|\d{
        1, 2
    }|<[^>]*>)/g,
d = /\$([$&'`]|\d{
    1, 2
})/g;
e.exports = function (e, t, o, i, h, u) {

    var g = o + e.length,
    p = i.length,
    f = d;
    return void 0  ! ==   h  &&  (h = n(h), f = c), s(u, f, (function (n, s) {

        var c;
        switch (a(s, 0)) {

            case "$":
            return "$";
            case "&":
            return e;
            case "`":
            return l(t, 0, o);
            case "'":
            return l(t, g);
            case "<":
            c = h[l(s, 1, -1)];
            break;
            default:
            var d = +s;
            if (0   == =  d) return n;
            if (d > p) {

                var u = r(d / 10);
                return 0   == =  u ? n : u  <=  p ? void 0   == =  i[u - 1] ? a(s, 1) : i[u - 1] + a(s, 1) : n
            }
        c = i[d - 1]
    }
return void 0   == =  c ? "" : c
}))
}
}
