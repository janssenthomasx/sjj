/**
 * Module: SkipStep
 * Original ID: 219652
 * Exports: SkipStep, DoStep
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.SkipStep = t.DoStep = void 0,
t.isActive = function(e) {

    return e   == =  u.STEP_ACTIVE  ||  e   == =  u.STEP_ACTIVATED
};
var o = r(n(33557)),
i = r(n(296047)),
l = function(e, t) {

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
u = n(315702),
c = r(n(270383)),
s = r(n(914227));
var f = [u.STEP_PREPARE,
    u.STEP_START,
    u.STEP_ACTIVE,
    u.STEP_ACTIVATED],
d = [u.STEP_PREPARE,
    u.STEP_PREPARED],
p = t.SkipStep = !1;
t.DoStep = !0;
t.default = function(e, t, n) {

    var r = (0, i.default)(u.STEP_NONE),
    a = (0, o.default)(r, 2),
    v = a[0],
    h = a[1],
    y = (0, s.default)(),
    m = (0, o.default)(y, 2),
    g = m[0],
    b = m[1];
    var w = t ? d : f;
    return (0, c.default)((function() {

        if (v  ! ==   u.STEP_NONE  &&  v  ! ==   u.STEP_ACTIVATED) {

            var e = w.indexOf(v),
            t = w[e + 1],
            r = n(v);
            r   == =  p ? h(t, !0) : t  &&  g((function(e) {

                function n() {

                    e.isCanceled()  ||  h(t, !0)
                }!0   == =  r ? n() : Promise.resolve(r).then(n)
        }))
}
}), [e, v]),
l.useEffect((function() {

    return function() {

        b()
    }
}), []),
[function() {

        h(u.STEP_PREPARE, !0)
    },
v]
}
}
