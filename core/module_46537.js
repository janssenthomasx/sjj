/**
 * Module: module_46537
 * Original ID: 46537
 */

(e, t, o) => {

    "use strict";
    var i,
    n,
    r,
    a = o(79227),
    s = o(28808),
    l = o(28493),
    c = o(81482),
    d = o(47730),
    h = o(13327),
    u = o(7712),
    g = o(28816),
    p = o(93222),
    f = o(94743),
    m = o(52530),
    y = o(17029),
    _ = o(65076),
    C = o(45994),
    S = o(70168).set,
    P = o(76028),
    E = o(83448),
    M = o(4012),
    v = o(70546),
    b = o(86812),
    T = o(29391),
    x = o(53735),
    I = o(68614),
    w = "Promise",
    D = x.CONSTRUCTOR,
    H = x.REJECTION_EVENT,
    O = x.SUBCLASSING,
    L = b.getterFor(w),
    F = b.set,
    R = T  &&  T.prototype,
    A = T,
    B = R,
    U = c.TypeError,
    k = c.document,
    W = c.process,
    j = I.f,
    z = j,
    N = !!(k  &&  k.createEvent  &&  c.dispatchEvent),
    V = "unhandledrejection",
    G = function (e) {

        var t;
        return !(!y(e)  ||  !m(t = e.then))  &&  t
    },
Y = function (e, t) {

    var o,
    i,
    n,
    r = t.value,
    a = 1  ==  t.state,
    s = a ? e.ok : e.fail,
    l = e.resolve,
    c = e.reject,
    h = e.domain;
    try {

        s ? (a  ||  (2   == =  t.rejection  &&  K(t), t.rejection = 1), !0   == =  s ? o = r : (h  &&  h.enter(), o = s(r), h  &&  (h.exit(), n = !0)), o   == =  e.promise ? c(U("Promise-chain cycle")) : (i = G(o)) ? d(i, o, l, c) : l(o)) : c(r)
    } catch (e) {

    h  &&  !n  &&  h.exit(),
    c(e)
}
},
X = function (e, t) {

    e.notified  ||  (e.notified = !0, P((function () {

        for (var o, i = e.reactions; o = i.get();) Y(o, e);
        e.notified = !1, t  &&  !e.rejection  &&  Z(e)
    })))
},
q = function (e, t, o) {

    var i,
    n;
    N ? ((i = k.createEvent("Event")).promise = t, i.reason = o, i.initEvent(e, !1, !0), c.dispatchEvent(i)) : i = {

        promise: t,
        reason: o
    },
!H  &&  (n = c["on" + e]) ? n(i) : e   == =  V  &&  E("Unhandled promise rejection", o)
},
Z = function (e) {

    d(S, c, (function () {

        var t, o = e.facade,
        i = e.value;
        if ($(e)  &&  (t = M((function () {

            l ? W.emit("unhandledRejection", i, o) : q(V, o, i)
        })), e.rejection = l  ||  $(e) ? 2 : 1, t.error)) throw t.value
}))
},
$ = function (e) {

    return 1  ! ==   e.rejection  &&  !e.parent
},
K = function (e) {

    d(S, c, (function () {

        var t = e.facade;
        l ? W.emit("rejectionHandled", t) : q("rejectionhandled", t, e.value)
    }))
},
J = function (e, t, o) {

    return function (i) {

        e(t, i, o)
    }
},
Q = function (e, t, o) {

    e.done  ||  (e.done = !0, o  &&  (e = o), e.value = t, e.state = 2, X(e, !0))
},
ee = function (e, t, o) {

    if (!e.done) {

        e.done = !0,
        o  &&  (e = o);
        try {

            if (e.facade   == =  t) throw U("Promise can't be resolved itself");
            var i = G(t);
            i ? P((function () {

                var o = {

                    done: !1
                };
            try {

                d(i, t, J(ee, o, e), J(Q, o, e))
            } catch (t) {

            Q(o, t, e)
        }
})) : (e.value = t, e.state = 1, X(e, !1))
} catch (t) {

Q({

    done: !1
}, t, e)
}
}
};
if (D  &&  (B = (A = function (e) {

    _(this, B), f(e), d(i, this);
    var t = L(this);
    try {

        e(J(ee, t), J(Q, t))
    } catch (e) {

    Q(t, e)
}
}).prototype, (i = function (e) {

F(this, {

    type: w,
    done: !1,
    notified: !1,
    parent: !1,
    reactions: new v,
    rejection: !1,
    state: 0,
    value: void 0
})
}).prototype = h(B, "then", (function (e, t) {

var o = L(this),
i = j(C(this, A));
return o.parent = !0, i.ok = !m(e)  ||  e, i.fail = m(t)  &&  t, i.domain = l ? W.domain : void 0, 0  ==  o.state ? o.reactions.add(i) : P((function () {

    Y(i, o)
})), i.promise
})), n = function () {

var e = new i,
t = L(e);
this.promise = e, this.resolve = J(ee, t), this.reject = J(Q, t)
}, I.f = j = function (e) {

return e   == =  A  ||  void 0   == =  e ? new n(e) : z(e)
}, !s  &&  m(T)  &&  R  ! ==   Object.prototype)) {

r = R.then,
O  ||  h(R, "then", (function (e, t) {

    var o = this;
    return new A((function (e, t) {

        d(r, o, e, t)
    })).then(e, t)
}), {

unsafe: !0
});
try {

    delete R.constructor
} catch (e) {

}
u  &&  u(R, B)
}
a({

    global: !0,
    constructor: !0,
    wrap: !0,
    forced: D
}, {

Promise: A
}),
g(A, w, !1, !0),
p(w)
}
