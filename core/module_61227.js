/**
 * Module: module_61227
 * Original ID: 61227
 */

(e, t, o) => {

    "use strict";
    var i = o(79227),
    n = o(81482),
    r = o(65076),
    a = o(52530),
    s = o(71154),
    l = o(87524),
    c = o(98324),
    d = o(46976),
    h = o(30036).IteratorPrototype,
    u = o(28808),
    g = d("toStringTag"),
    p = n.Iterator,
    f = u  ||  !a(p)  ||  p.prototype  ! ==   h  ||  !l((function () {

        p({
        })
})),
m = function () {

    r(this, h)
};
c(h, g)  ||  s(h, g, "Iterator"),
!f  &&  c(h, "constructor")  &&  h.constructor  ! ==   Object  ||  s(h, "constructor", m),
m.prototype = h,
i({

    global: !0,
    constructor: !0,
    forced: f
}, {

Iterator: m
})
}
