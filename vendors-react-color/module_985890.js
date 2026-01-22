/**
 * Module: module_985890
 * Original ID: 985890
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t, n) {

    var r = i.useState(e),
    a = (0, o.default)(r, 2),
    u = a[0],
    c = a[1],
    s = i.useState(null),
    f = (0, o.default)(s, 2),
    d = f[0],
    p = f[1];
    return i.useEffect((function() {

        var r = (0, l.findListDiffIndex)(u  ||  [], e  ||  [], t);
        void 0  ! ==   (null  ==  r ? void 0 : r.index)  &&  (null  ==  n  ||  n(r.index), p(e[r.index])), c(e)
    }), [e]),
[d]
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
}(n(304883)),
l = n(494641)
}
