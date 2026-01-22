/**
 * Module: module_386927
 * Original ID: 386927
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = function(e, t) {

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
i = (r(n(526209)), n(392879)),
l = n(287232),
u = n(57292);
t.default = function(e) {

    var t = e.store,
    n = e.context,
    r = e.children,
    a = (0, o.useMemo)((function() {

        var e = (0, l.createSubscription)(t);
        return {

            store: t,
            subscription: e
        }
}), [t]),
c = (0, o.useMemo)((function() {

    return t.getState()
}), [t]);
(0, u.useIsomorphicLayoutEffect)((function() {

    var e = a.subscription;
    return e.onStateChange = e.notifyNestedSubs, e.trySubscribe(), c  ! ==   t.getState()  &&  e.notifyNestedSubs(),
    function() {

        e.tryUnsubscribe(), e.onStateChange = null
    }
}), [a, c]);
var s = n  ||  i.ReactReduxContext;
return o.default.createElement(s.Provider, {

    value: a
}, r)
}
}
