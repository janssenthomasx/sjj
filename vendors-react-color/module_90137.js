/**
 * Module: module_90137
 * Original ID: 90137
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.useGetSize = function(e, t, n, r) {

    var a = i.useMemo((function() {

        return [new Map, []]
    }), [e, n.id, r]),
l = (0, o.default)(a, 2),
u = l[0],
c = l[1];
return function(a) {

    var o = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : a,
    i = u.get(a),
    l = u.get(o);
    if (void 0   == =  i  ||  void 0   == =  l)
    for (var s = e.length, f = c.length; f < s; f  +=  1) {

        var d,
        p = e[f],
        v = t(p);
        u.set(v, f);
        var h = null  ! ==   (d = n.get(v))  &&  void 0  ! ==   d ? d : r;
        if (c[f] = (c[f - 1]  ||  0) + h, v   == =  a  &&  (i = f), v   == =  o  &&  (l = f), void 0  ! ==   i  &&  void 0  ! ==   l) break
    }
return {

    top: c[i - 1]  ||  0,
    bottom: c[l]
}
}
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
