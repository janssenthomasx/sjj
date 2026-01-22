/**
 * Module: module_110386
 * Original ID: 110386
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = e.valueTexts,
    n = e.onTextChange,
    r = i.useState(""),
    a = (0, o.default)(r, 2),
    l = a[0],
    u = a[1],
    c = i.useRef([]);

    function s() {

        u(c.current[0])
    }
return c.current = t,
i.useEffect((function() {

    t.every((function(e) {

        return e  ! ==   l
    }))  &&  s()
}), [t.join(" || ")]),
[l,
    function(e) {

        u(e),
        n(e)
    },
s]
};
var o = r(n(33557)),
i = function(e, t) {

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
}(n(304883))
}
