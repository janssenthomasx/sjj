/**
 * Module: module_483393
 * Original ID: 483393
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t) {

    var n = l.useState(t),
    r = (0, o.default)(n, 2),
    a = r[0],
    u = r[1],
    c = (0, i.default)((function(t) {

        e((function() {

            u(t)
        }))
}));
return [a,
    c]
},
t.useBatcher = function() {

    var e = l.useRef(null);
    return function(t) {

        e.current  ||  (e.current = [], (0, c.default)((function() {

            (0, u.unstable_batchedUpdates)((function() {

                e.current.forEach((function(e) {

                    e()
                })), e.current = null
        }))
}))),
e.current.push(t)
}
};
var o = r(n(33557)),
i = r(n(240078)),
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
u = n(276033),
c = r(n(938230))
}
