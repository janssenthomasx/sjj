/**
 * Module: module_13327
 * Original ID: 13327
 */

(e, t, o) => {

    var i = o(52530),
    n = o(66484),
    r = o(98320),
    a = o(58588);
    e.exports = function (e, t, o, s) {

        s  ||  (s = {
        });
    var l = s.enumerable,
    c = void 0  ! ==   s.name ? s.name : t;
    if (i(o)  &&  r(o, c, s), s.global) l ? e[t] = o : a(t, o);
    else {

        try {

            s.unsafe ? e[t]  &&  (l = !0) : delete e[t]
        } catch (e) {

    }
l ? e[t] = o : n.f(e, t, {

    value: o,
    enumerable: !1,
    configurable: !s.nonConfigurable,
    writable: !s.nonWritable
})
}
return e
}
}
