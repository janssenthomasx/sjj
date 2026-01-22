/**
 * Module: module_721323
 * Original ID: 721323
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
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
l = n(460635);
t.default = function(e) {

    for (var t = e.colWidths, n = e.columns, r = [], a = !1, u = (e.columCount  ||  n.length) - 1; u  >=  0; u  -=  1) {

        var c = t[u],
        s = n  &&  n[u],
        f = s  &&  s[l.INTERNAL_COL_DEFINE];
        (c  ||  f  ||  a)  &&  (r.unshift(i.createElement("col", (0, o.default)({

            key: u,
            style: {

                width: c,
                minWidth: c
            }
    }, f))), a = !0)
}
return i.createElement("colgroup", null, r)
}
}
