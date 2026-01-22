/**
 * Module: module_652701
 * Original ID: 652701
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function(e, n, t) {

    var r = i.useRef({
    });
return [function(a) {

        if (!r.current  ||  r.current.data  ! ==   e  ||  r.current.childrenColumnName  ! ==   n  ||  r.current.getRowKey  ! ==   t) {

            var i = new Map;
            ! function e(r) {

                r.forEach((function(r, a) {

                    var l = t(r, a);
                    i.set(l, r), r  &&  "object"   == =  (0, o.default)(r)  &&  n in r  &&  e(r[n]  ||  [])
                }))
        }(e),
    r.current = {

        data: e,
        childrenColumnName: n,
        kvMap: i,
        getRowKey: t
    }
}
return r.current.kvMap.get(a)
}]
};
var o = r(t(336441)),
i = function(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = n ? r : t) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, n)
}(t(304883))
}
