/**
 * Module: module_483545
 * Original ID: 483545
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = u.useRef({
    }),
n = u.useState([]),
r = (0, l.default)(n, 2),
a = r[0],
s = r[1];
return [function(n) {

        var r = !0;
        e.add(n, (function(e, n) {

            var a = n.key;
            if (e  &&  (!t.current[a]  ||  r)) {

                var l = u.createElement(c.default, (0, i.default)({
                }, n, {

                holder: e
            }));
        t.current[a] = l, s((function(e) {

            var t = e.findIndex((function(e) {

                return e.key   == =  n.key
            }));
        if (-1   == =  t) return [].concat((0, o.default)(e), [l]);
        var r = (0, o.default)(e);
        return r[t] = l, r
    }))
}
r = !1
}))
},
u.createElement(u.Fragment, null, a)]
};
var o = r(n(34197)),
i = r(n(564919)),
l = r(n(33557)),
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
c = r(n(751261))
}
