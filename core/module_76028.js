/**
 * Module: module_76028
 * Original ID: 76028
 */

(e, t, o) => {

    var i,
    n,
    r,
    a,
    s,
    l = o(81482),
    c = o(7263),
    d = o(1726).f,
    h = o(70168).set,
    u = o(70546),
    g = o(2196),
    p = o(51181),
    f = o(95704),
    m = o(28493),
    y = l.MutationObserver  ||  l.WebKitMutationObserver,
    _ = l.document,
    C = l.process,
    S = l.Promise,
    P = d(l, "queueMicrotask"),
    E = P  &&  P.value;
    if (!E) {

        var M = new u,
        v = function () {

            var e,
            t;
            for (m  &&  (e = C.domain)  &&  e.exit(); t = M.get();) try {

                t()
            } catch (e) {

            throw M.head  &&  i(),
            e
        }
    e  &&  e.enter()
};
g  ||  m  ||  f  ||  !y  ||  !_ ? !p  &&  S  &&  S.resolve ? ((a = S.resolve(void 0)).constructor = S, s = c(a.then, a), i = function () {

    s(v)
}) : m ? i = function () {

C.nextTick(v)
} : (h = c(h, l), i = function () {

h(v)
}) : (n = !0, r = _.createTextNode(""), new y(v).observe(r, {

characterData: !0
}), i = function () {

r.data = n = !n
}),
E = function (e) {

    M.head  ||  i(),
    M.add(e)
}
}
e.exports = E
}
