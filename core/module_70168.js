/**
 * Module: module_70168
 * Original ID: 70168
 */

(e, t, o) => {

    var i,
    n,
    r,
    a,
    s = o(81482),
    l = o(95888),
    c = o(7263),
    d = o(52530),
    h = o(98324),
    u = o(87524),
    g = o(32264),
    p = o(19883),
    f = o(50312),
    m = o(63675),
    y = o(2196),
    _ = o(28493),
    C = s.setImmediate,
    S = s.clearImmediate,
    P = s.process,
    E = s.Dispatch,
    M = s.Function,
    v = s.MessageChannel,
    b = s.String,
    T = 0,
    x = {
    },
I = "onreadystatechange";
u((function () {

    i = s.location
}));
var w = function (e) {

    if (h(x, e)) {

        var t = x[e];
        delete x[e],
        t()
    }
},
D = function (e) {

    return function () {

        w(e)
    }
},
H = function (e) {

    w(e.data)
},
O = function (e) {

    s.postMessage(b(e), i.protocol + "//" + i.host)
};
C  &&  S  ||  (C = function (e) {

    m(arguments.length, 1);
    var t = d(e) ? e : M(e),
    o = p(arguments, 1);
    return x[++T] = function () {

        l(t, void 0, o)
    }, n(T), T
}, S = function (e) {

delete x[e]
}, _ ? n = function (e) {

P.nextTick(D(e))
} : E  &&  E.now ? n = function (e) {

E.now(D(e))
} : v  &&  !y ? (a = (r = new v).port2, r.port1.onmessage = H, n = c(a.postMessage, a)) : s.addEventListener  &&  d(s.postMessage)  &&  !s.importScripts  &&  i  &&  "file:"  ! ==   i.protocol  &&  !u(O) ? (n = O, s.addEventListener("message", H, !1)) : n = I in f("script") ? function (e) {

g.appendChild(f("script"))[I] = function () {

    g.removeChild(this), w(e)
}
} : function (e) {

setTimeout(D(e), 0)
}),
e.exports = {

    set: C,
    clear: S
}
}
