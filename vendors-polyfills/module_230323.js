/**
 * Module: module_230323
 * Original ID: 230323
 */

(e, n, t) => {

    "use strict";
    var r,
    a,
    o,
    i = t(14709),
    l = t(700846),
    c = t(144151),
    s = t(339192),
    u = t(948496),
    d = t(116605),
    f = t(260934),
    p = t(823986),
    m = t(490676),
    h = t(61177),
    b = t(170452),
    g = t(808535),
    v = t(603046),
    y = t(594260),
    w = t(795274).set,
    x = t(813350),
    k = t(346418),
    O = t(514498),
    E = t(70720),
    C = t(801286),
    P = t(838317),
    _ = t(128205),
    M = t(109532),
    j = "Promise",
    S = _.CONSTRUCTOR,
    N = _.REJECTION_EVENT,
    I = _.SUBCLASSING,
    T = C.getterFor(j),
    D = C.set,
    R = P  &&  P.prototype,
    z = P,
    A = R,
    W = s.TypeError,
    L = s.document,
    F = s.process,
    B = M.f,
    U = B,
    H = !!(L  &&  L.createEvent  &&  s.dispatchEvent),
    Y = "unhandledrejection",
    X = function(e) {

        var n;
        return !(!g(e)  ||  !b(n = e.then))  &&  n
    },
q = function(e, n) {

    var t,
    r,
    a,
    o = n.value,
    i = 1  ==  n.state,
    l = i ? e.ok : e.fail,
    c = e.resolve,
    s = e.reject,
    d = e.domain;
    try {

        l ? (i  ||  (2   == =  n.rejection  &&  G(n), n.rejection = 1), !0   == =  l ? t = o : (d  &&  d.enter(), t = l(o), d  &&  (d.exit(), a = !0)), t   == =  e.promise ? s(W("Promise-chain cycle")) : (r = X(t)) ? u(r, t, c, s) : c(t)) : s(o)
    } catch (e) {

    d  &&  !a  &&  d.exit(),
    s(e)
}
},
V = function(e, n) {

    e.notified  ||  (e.notified = !0, x((function() {

        for (var t, r = e.reactions; t = r.get();) q(t, e);
        e.notified = !1, n  &&  !e.rejection  &&  $(e)
    })))
},
K = function(e, n, t) {

    var r,
    a;
    H ? ((r = L.createEvent("Event")).promise = n, r.reason = t, r.initEvent(e, !1, !0), s.dispatchEvent(r)) : r = {

        promise: n,
        reason: t
    },
!N  &&  (a = s["on" + e]) ? a(r) : e   == =  Y  &&  k("Unhandled promise rejection", t)
},
$ = function(e) {

    u(w, s, (function() {

        var n, t = e.facade,
        r = e.value;
        if (Z(e)  &&  (n = O((function() {

            c ? F.emit("unhandledRejection", r, t) : K(Y, t, r)
        })), e.rejection = c  ||  Z(e) ? 2 : 1, n.error)) throw n.value
}))
},
Z = function(e) {

    return 1  ! ==   e.rejection  &&  !e.parent
},
G = function(e) {

    u(w, s, (function() {

        var n = e.facade;
        c ? F.emit("rejectionHandled", n) : K("rejectionhandled", n, e.value)
    }))
},
J = function(e, n, t) {

    return function(r) {

        e(n, r, t)
    }
},
Q = function(e, n, t) {

    e.done  ||  (e.done = !0, t  &&  (e = t), e.value = n, e.state = 2, V(e, !0))
},
ee = function(e, n, t) {

    if (!e.done) {

        e.done = !0,
        t  &&  (e = t);
        try {

            if (e.facade   == =  n) throw W("Promise can't be resolved itself");
            var r = X(n);
            r ? x((function() {

                var t = {

                    done: !1
                };
            try {

                u(r, n, J(ee, t, e), J(Q, t, e))
            } catch (n) {

            Q(t, n, e)
        }
})) : (e.value = n, e.state = 1, V(e, !1))
} catch (n) {

Q({

    done: !1
}, n, e)
}
}
};
if (S  &&  (A = (z = function(e) {

    v(this, A), h(e), u(r, this);
    var n = T(this);
    try {

        e(J(ee, n), J(Q, n))
    } catch (e) {

    Q(n, e)
}
}).prototype, (r = function(e) {

D(this, {

    type: j,
    done: !1,
    notified: !1,
    parent: !1,
    reactions: new E,
    rejection: !1,
    state: 0,
    value: void 0
})
}).prototype = d(A, "then", (function(e, n) {

var t = T(this),
r = B(y(this, z));
return t.parent = !0, r.ok = !b(e)  ||  e, r.fail = b(n)  &&  n, r.domain = c ? F.domain : void 0, 0  ==  t.state ? t.reactions.add(r) : x((function() {

    q(r, t)
})), r.promise
})), a = function() {

var e = new r,
n = T(e);
this.promise = e, this.resolve = J(ee, n), this.reject = J(Q, n)
}, M.f = B = function(e) {

return e   == =  z  ||  undefined   == =  e ? new a(e) : U(e)
}, !l  &&  b(P)  &&  R  ! ==   Object.prototype)) {

o = R.then,
I  ||  d(R, "then", (function(e, n) {

    var t = this;
    return new z((function(e, n) {

        u(o, t, e, n)
    })).then(e, n)
}), {

unsafe: !0
});
try {

    delete R.constructor
} catch (e) {
}
f  &&  f(R, A)
}
i({

    global: !0,
    constructor: !0,
    wrap: !0,
    forced: S
}, {

Promise: z
}),
p(z, j, !1, !0),
m(j)
}
