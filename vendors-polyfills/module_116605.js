/**
 * Module: module_116605
 * Original ID: 116605
 */

(e, n, t) => {

    var r = t(170452),
    a = t(656378),
    o = t(578586),
    i = t(130470);
    e.exports = function(e, n, t, l) {

        l  ||  (l = {
        });
    var c = l.enumerable,
    s = void 0  ! ==   l.name ? l.name : n;
    if (r(t)  &&  o(t, s, l), l.global) c ? e[n] = t : i(n, t);
    else {

        try {

            l.unsafe ? e[n]  &&  (c = !0) : delete e[n]
        } catch (e) {
    }
c ? e[n] = t : a.f(e, n, {

    value: t,
    enumerable: !1,
    configurable: !l.nonConfigurable,
    writable: !l.nonWritable
})
}
return e
}
}
