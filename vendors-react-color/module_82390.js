/**
 * Module: module_82390
 * Original ID: 82390
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.createSelectorHook = c,
t.useSelector = void 0;
var r = n(304883),
a = n(449886),
o = n(287232),
i = n(57292),
l = n(392879),
u = function(e, t) {

    return e   == =  t
};

function c(e) {

    void 0   == =  e  &&  (e = l.ReactReduxContext);
    var t = e   == =  l.ReactReduxContext ? a.useReduxContext : function() {

        return (0, r.useContext)(e)
    };
return function(e, n) {

    void 0   == =  n  &&  (n = u);
    var a = t(),
    l = function(e, t, n, a) {

        var l,
        u = (0, r.useReducer)((function(e) {

            return e + 1
        }), 0)[1],
    c = (0, r.useMemo)((function() {

        return (0, o.createSubscription)(n, a)
    }), [n, a]),
s = (0, r.useRef)(),
f = (0, r.useRef)(),
d = (0, r.useRef)(),
p = (0, r.useRef)(),
v = n.getState();
try {

    if (e  ! ==   f.current  ||  v  ! ==   d.current  ||  s.current) {

        var h = e(v);
        l = void 0  ! ==   p.current  &&  t(h, p.current) ? p.current : h
    } else l = p.current
} catch (e) {

throw s.current  &&  (e.message  +=  "\nThe error may be correlated with this previous error:\n" + s.current.stack + "\n\n"),
e
}
return (0, i.useIsomorphicLayoutEffect)((function() {

    f.current = e, d.current = v, p.current = l, s.current = void 0
})),
(0, i.useIsomorphicLayoutEffect)((function() {

    function e() {

        try {

            var e = n.getState();
            if (e   == =  d.current) return;
            var r = f.current(e);
            if (t(r, p.current)) return;
            p.current = r, d.current = e
        } catch (e) {

        s.current = e
    }
u()
}
return c.onStateChange = e, c.trySubscribe(), e(),
function() {

    return c.tryUnsubscribe()
}
}), [n, c]),
l
}(e, n, a.store, a.subscription);
return (0, r.useDebugValue)(l),
l
}
}
t.useSelector = c()
}
