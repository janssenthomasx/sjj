/**
 * Module: module_736716
 * Original ID: 736716
 */

(e, n, t) => {

    var r = t(92617),
    a = t(511072),
    o = t(9602),
    i = t(187709),
    l = r("".charAt),
    c = r("".charCodeAt),
    s = r("".slice),
    u = function(e) {

        return function(n, t) {

            var r,
            u,
            d = o(i(n)),
            f = a(t),
            p = d.length;
            return f < 0  ||  f  >=  p ? e ? "" : void 0 : (r = c(d, f)) < 55296  ||  r > 56319  ||  f + 1   == =  p  ||  (u = c(d, f + 1)) < 56320  ||  u > 57343 ? e ? l(d, f) : r : e ? s(d, f, f + 2) : u - 56320 + (r - 55296 << 10) + 65536
        }
};
e.exports = {

    codeAt: u(!1),
    charAt: u(!0)
}
}
