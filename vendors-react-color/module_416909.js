/**
 * Module: module_416909
 * Original ID: 416909
 */

(e, t, n) => {

    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t, n, r, i, l, u, c) {

    var s = c.getKey;
    return e.slice(t, n + 1).map((function(e, n) {

        var c = u(e, t + n, {

            style: {

                width: r
            },
        offsetX: i
    }),
f = s(e);
return a.createElement(o.Item, {

    key: f,
    setRef: function(t) {

        return l(e, t)
    }
}, c)
}))
};
var a = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? a : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(304883)),
o = n(679791)
}
