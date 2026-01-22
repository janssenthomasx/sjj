/**
 * Module: module_79467
 * Original ID: 79467
 */

(e, t, o) => {

    var i = o(94743),
    n = o(13818),
    r = o(96346),
    a = o(40087),
    s = TypeError,
    l = function (e) {

        return function (t, o, l, c) {

            i(o);
            var d = n(t),
            h = r(d),
            u = a(d),
            g = e ? u - 1 : 0,
            p = e ? -1 : 1;
            if (l < 2)
            for (; ;) {

                if (g in h) {

                    c = h[g],
                    g  +=  p;
                    break
                }
            if (g  +=  p, e ? g < 0 : u  <=  g) throw s("Reduce of empty array with no initial value")
        }
    for (; e ? g  >=  0 : u > g; g  +=  p) g in h  &&  (c = o(c, h[g], g, d));
    return c
}
};
e.exports = {

    left: l(!1),
    right: l(!0)
}
}
