/**
 * Module: module_34701
 * Original ID: 34701
 */

(e, t, o) => {

    var i = o(61259),
    n = o(98324),
    r = o(2918),
    a = o(87836).indexOf,
    s = o(92826),
    l = i([].push);
    e.exports = function (e, t) {

        var o,
        i = r(e),
        c = 0,
        d = [];
        for (o in i) !n(s, o)  &&  n(i, o)  &&  l(d, o);
        for (; t.length > c;) n(i, o = t[c++])  &&  (~a(d, o)  ||  l(d, o));
        return d
    }
}
