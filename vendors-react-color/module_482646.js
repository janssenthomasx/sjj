/**
 * Module: module_482646
 * Original ID: 482646
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = i.useRef(e);
    return i.useMemo((function() {

        var n = new Map;
        t.current.forEach((function(e) {

            var t = e.value,
            r = e.label;
            t  ! ==   r  &&  n.set(t, r)
        }));
    var r = e.map((function(e) {

        var t = n.get(e.value);
        return e.isCacheable  &&  t ? (0, o.default)((0, o.default)({
        }, e), {
    }, {

    label: t
}) : e
}));
return t.current = r, r
}), [e])
};
var o = r(n(1244)),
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
