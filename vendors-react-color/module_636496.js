/**
 * Module: module_636496
 * Original ID: 636496
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t) {

    void 0   == =  t  &&  (t = {
    });
var n = t,
r = n.getDisplayName,
a = void 0   == =  r ? function(e) {

    return "ConnectAdvanced(" + e + ")"
} : r,
f = n.methodName,
C = void 0   == =  f ? "connectAdvanced" : f,
E = n.renderCountProp,
x = void 0   == =  E ? void 0 : E,
_ = n.shouldHandleStateChanges,
O = void 0   == =  _  ||  _,
P = n.storeKey,
M = void 0   == =  P ? "store" : P,
S = (n.withRef, n.forwardRef),
N = void 0  ! ==   S  &&  S,
D = n.context,
j = void 0   == =  D ? d.ReactReduxContext : D,
T = (0, i.default)(n, p);
0;
var R = j;
return function(t) {

    var n = t.displayName  ||  t.name  ||  "Component",
    r = a(n),
    f = (0, o.default)({
    }, T, {

    getDisplayName: a,
    methodName: C,
    renderCountProp: x,
    shouldHandleStateChanges: O,
    storeKey: M,
    displayName: r,
    wrappedComponentName: n,
    WrappedComponent: t
}),
d = T.pure;
var p = d ? u.useMemo : function(e) {

    return e()
};

function E(n) {

    var r = (0, u.useMemo)((function() {

        var e = n.reactReduxForwardedRef,
        t = (0, i.default)(n, v);
        return [n.context, e, t]
    }), [n]),
a = r[0],
l = r[1],
d = r[2],
C = (0, u.useMemo)((function() {

    return a  &&  a.Consumer  &&  (0, c.isContextConsumer)(u.default.createElement(a.Consumer, null)) ? a : R
}), [a, R]),
E = (0, u.useContext)(C),
x = Boolean(n.store)  &&  Boolean(n.store.getState)  &&  Boolean(n.store.dispatch);
Boolean(E)  &&  Boolean(E.store);
var _ = x ? n.store : E.store,
P = (0, u.useMemo)((function() {

    return function(t) {

        return e(t.dispatch, f)
    }(_)
}), [_]),
M = (0, u.useMemo)((function() {

    if (!O) return y;
    var e = (0, s.createSubscription)(_, x ? null : E.subscription),
    t = e.notifyNestedSubs.bind(e);
    return [e, t]
}), [_, x, E]),
S = M[0],
N = M[1],
D = (0, u.useMemo)((function() {

    return x ? E : (0, o.default)({
    }, E, {

    subscription: S
})
}), [x, E, S]),
j = (0, u.useReducer)(m, h, k),
T = j[0][0],
A = j[1];
if (T  &&  T.error) throw T.error;
var I = (0, u.useRef)(),
W = (0, u.useRef)(d),
K = (0, u.useRef)(),
L = (0, u.useRef)(!1),
F = p((function() {

    return K.current  &&  d   == =  W.current ? K.current : P(_.getState(), d)
}), [_, T, d]);
g(b, [W, I, L, d, F, K, N]),
g(w, [O, _, S, P, W, I, L, K, N, A], [_, S, P]);
var V = (0, u.useMemo)((function() {

    return u.default.createElement(t, (0, o.default)({
    }, F, {

    ref: l
}))
}), [l, t, F]);
return (0, u.useMemo)((function() {

    return O ? u.default.createElement(C.Provider, {

        value: D
    }, V) : V
}), [C, V, D])
}
var _ = d ? u.default.memo(E) : E;
if (_.WrappedComponent = t, _.displayName = E.displayName = r, N) {

    var P = u.default.forwardRef((function(e, t) {

        return u.default.createElement(_, (0, o.default)({
        }, e, {

        reactReduxForwardedRef: t
    }))
}));
return P.displayName = r,
P.WrappedComponent = t,
(0, l.default)(P, t)
}
return (0, l.default)(_, t)
}
};
var o = r(n(564919)),
i = r(n(762254)),
l = r(n(146220)),
u = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? r : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(304883)),
c = n(187124),
s = n(287232),
f = n(57292),
d = n(392879);
var p = ["getDisplayName",
    "methodName",
    "renderCountProp",
    "shouldHandleStateChanges",
    "storeKey",
    "withRef",
    "forwardRef",
    "context"],
v = ["reactReduxForwardedRef"],
h = [],
y = [null,
    null];

function m(e, t) {

    var n = e[1];
    return [t.payload,
        n + 1]
}

function g(e, t, n) {

    (0, f.useIsomorphicLayoutEffect)((function() {

        return e.apply(void 0, t)
    }), n)
}

function b(e, t, n, r, a, o, i) {

    e.current = r,
    t.current = a,
    n.current = !1,
    o.current  &&  (o.current = null, i())
}

function w(e, t, n, r, a, o, i, l, u, c) {

    if (e) {

        var s = !1,
        f = null,
        d = function() {

            if (!s) {

                var e,
                n,
                d = t.getState();
                try {

                    e = r(d, a.current)
                } catch (e) {

                n = e,
                f = e
            }
        n  ||  (f = null),
        e   == =  o.current ? i.current  ||  u() : (o.current = e, l.current = e, i.current = !0, c({

            type: "STORE_UPDATED",
            payload: {

                error: n
            }
    }))
}
};
n.onStateChange = d,
n.trySubscribe(),
d();
return function() {

    if (s = !0, n.tryUnsubscribe(), n.onStateChange = null, f) throw f
}
}
}
var k = function() {

    return [null,
        0]
}
}
