/**
 * Module: module_78918
 * Original ID: 78918
 */

(e, t, o) => {

    var i = o(61259),
    n = o(53250),
    r = o(24200),
    a = o(39943),
    s = i("".charAt),
    l = i("".charCodeAt),
    c = i("".slice),
    d = function (e) {

        return function (t, o) {

            var i,
            d,
            h = r(a(t)),
            u = n(o),
            g = h.length;
            return u < 0  ||  u  >=  g ? e ? "" : void 0 : (i = l(h, u)) < 55296  ||  i > 56319  ||  u + 1   == =  g  ||  (d = l(h, u + 1)) < 56320  ||  d > 57343 ? e ? s(h, u) : i : e ? c(h, u, u + 2) : d - 56320 + (i - 55296 << 10) + 65536
        }
};
e.exports = {

    codeAt: d(!1),
    charAt: d(!0)
}
}
