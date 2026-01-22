/**
 * Module: module_842139
 * Original ID: 842139
 */

(e, n, t) => {

    var r = t(92617),
    a = t(791914),
    o = t(954596),
    i = t(783594).indexOf,
    l = t(624508),
    c = r([].push);
    e.exports = function(e, n) {

        var t,
        r = o(e),
        s = 0,
        u = [];
        for (t in r) !a(l, t)  &&  a(r, t)  &&  c(u, t);
        for (; n.length > s;) a(r, t = n[s++])  &&  (~i(u, t)  ||  c(u, t));
        return u
    }
}
