/**
 * Module: module_795274
 * Original ID: 795274
 */

(e, n, t) => {

    var r,
    a,
    o,
    i,
    l = t(339192),
    c = t(17534),
    s = t(474213),
    u = t(170452),
    d = t(791914),
    f = t(679594),
    p = t(154010),
    m = t(850857),
    h = t(957118),
    b = t(673837),
    g = t(103938),
    v = t(144151),
    y = l.setImmediate,
    w = l.clearImmediate,
    x = l.process,
    k = l.Dispatch,
    O = l.Function,
    E = l.MessageChannel,
    C = l.String,
    P = 0,
    _ = {
    },
M = "onreadystatechange";
f((function() {

    r = l.location
}));
var j = function(e) {

    if (d(_, e)) {

        var n = _[e];
        delete _[e],
        n()
    }
},
S = function(e) {

    return function() {

        j(e)
    }
},
N = function(e) {

    j(e.data)
},
I = function(e) {

    l.postMessage(C(e), r.protocol + "//" + r.host)
};
y  &&  w  ||  (y = function(e) {

    b(arguments.length, 1);
    var n = u(e) ? e : O(e),
    t = m(arguments, 1);
    return _[++P] = function() {

        c(n, void 0, t)
    }, a(P), P
}, w = function(e) {

delete _[e]
}, v ? a = function(e) {

x.nextTick(S(e))
} : k  &&  k.now ? a = function(e) {

k.now(S(e))
} : E  &&  !g ? (i = (o = new E).port2, o.port1.onmessage = N, a = s(i.postMessage, i)) : l.addEventListener  &&  u(l.postMessage)  &&  !l.importScripts  &&  r  &&  "file:"  ! ==   r.protocol  &&  !f(I) ? (a = I, l.addEventListener("message", N, !1)) : a = M in h("script") ? function(e) {

p.appendChild(h("script"))[M] = function() {

    p.removeChild(this), j(e)
}
} : function(e) {

setTimeout(S(e), 0)
}),
e.exports = {

    set: y,
    clear: w
}
}
