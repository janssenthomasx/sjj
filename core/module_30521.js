/**
 * Module: module_30521
 * Original ID: 30521
 */

(e, t, o) => {

    "use strict";
    var i = o(72839),
    n = o(68801),
    r = o(75673),
    a = o(82711),
    s = o(84100),
    l = o(2314),
    c = o(29190),
    d = n.has,
    h = n.remove;
    e.exports = function (e) {

        var t = i(this),
        o = s(e),
        n = r(t);
        return a(t)  <=  o.size ? l(t, (function (e) {

            o.includes(e)  &&  h(n, e)
        })) : c(o.getIterator(), (function (e) {

        d(t, e)  &&  h(n, e)
    })),
n
}
}
