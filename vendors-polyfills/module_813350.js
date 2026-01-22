/**
 * Module: module_813350
 * Original ID: 813350
 */

(e, n, t) => {

    var r,
    a,
    o,
    i,
    l,
    c = t(339192),
    s = t(474213),
    u = t(55264).f,
    d = t(795274).set,
    f = t(70720),
    p = t(103938),
    m = t(960991),
    h = t(630702),
    b = t(144151),
    g = c.MutationObserver  ||  c.WebKitMutationObserver,
    v = c.document,
    y = c.process,
    w = c.Promise,
    x = u(c, "queueMicrotask"),
    k = x  &&  x.value;
    if (!k) {

        var O = new f,
        E = function() {

            var e,
            n;
            for (b  &&  (e = y.domain)  &&  e.exit(); n = O.get();) try {

                n()
            } catch (e) {

            throw O.head  &&  r(),
            e
        }
    e  &&  e.enter()
};
p  ||  b  ||  h  ||  !g  ||  !v ? !m  &&  w  &&  w.resolve ? ((i = w.resolve(void 0)).constructor = w, l = s(i.then, i), r = function() {

    l(E)
}) : b ? r = function() {

y.nextTick(E)
} : (d = s(d, c), r = function() {

d(E)
}) : (a = !0, o = v.createTextNode(""), new g(E).observe(o, {

characterData: !0
}), r = function() {

o.data = a = !a
}),
k = function(e) {

    O.head  ||  r(),
    O.add(e)
}
}
e.exports = k
}
