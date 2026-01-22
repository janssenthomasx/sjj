/**
 * Module: module_24187
 * Original ID: 24187
 */

(e, t, o) => {

    "use strict";
    var i = o(72839),
    n = o(68801),
    r = o(82711),
    a = o(84100),
    s = o(2314),
    l = o(29190),
    c = n.Set,
    d = n.add,
    h = n.has,
    u = n.$has,
    g = n.$keys;
    e.exports = function (e) {

        var t,
        o = i(this),
        n = a(e),
        p = new c;
        if (((t = n).has  ! ==   u  ||  t.keys  ! ==   g)  &&  r(o) > n.size) {

            if (l(n.getIterator(), (function (e) {

                h(o, e)  &&  d(p, e)
            })), r(p) < 2) return p;
        var f = p;
        p = new c,
        s(o, (function (e) {

            h(f, e)  &&  d(p, e)
        }))
} else s(o, (function (e) {

n.includes(e)  &&  d(p, e)
}));
return p
}
}
