/**
 * Module: module_296047
 * Original ID: 296047
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = i.useRef(!1),
    n = i.useState(e),
    r = (0, o.default)(n, 2),
    a = r[0],
    l = r[1];
    return i.useEffect((function() {

        return t.current = !1,
        function() {

            t.current = !0
        }
}), []),
[a,
    function(e, n) {

        if (n  &&  t.current) return;
        l(e)
    }]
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
