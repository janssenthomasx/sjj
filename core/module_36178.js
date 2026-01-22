/**
 * Module: module_36178
 * Original ID: 36178
 */

(e, t, o) => {

    var i = o(81482),
    n = o(87524),
    r = o(61259),
    a = o(24200),
    s = o(76305).trim,
    l = o(11667),
    c = i.parseInt,
    d = i.Symbol,
    h = d  &&  d.iterator,
    u = /^[+-]?0x/i,
    g = r(u.exec),
    p = 8  ! ==   c(l + "08")  ||  22  ! ==   c(l + "0x16")  ||  h  &&  !n((function () {

        c(Object(h))
    }));
e.exports = p ? function (e, t) {

    var o = s(a(e));
    return c(o, t >>> 0  ||  (g(u, o) ? 16 : 10))
} : c
}
