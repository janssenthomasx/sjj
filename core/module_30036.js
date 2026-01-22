/**
 * Module: module_30036
 * Original ID: 30036
 */

(e, t, o) => {

    "use strict";
    var i,
    n,
    r,
    a = o(87524),
    s = o(52530),
    l = o(17029),
    c = o(50179),
    d = o(8812),
    h = o(13327),
    u = o(46976),
    g = o(28808),
    p = u("iterator"),
    f = !1;
    [].keys  &&  ("next" in (r = [].keys()) ? (n = d(d(r)))  ! ==   Object.prototype  &&  (i = n) : f = !0),
    !l(i)  ||  a((function () {

        var e = {
        };
    return i[p].call(e)  ! ==   e
})) ? i = {
} : g  &&  (i = c(i)),
s(i[p])  ||  h(i, p, (function () {

    return this
})),
e.exports = {

    IteratorPrototype: i,
    BUGGY_SAFARI_ITERATORS: f
}
}
