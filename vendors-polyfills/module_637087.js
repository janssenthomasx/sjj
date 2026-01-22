/**
 * Module: module_637087
 * Original ID: 637087
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function() {

    var e = l.useState([]),
    n = (0, i.default)(e, 2),
    t = n[0],
    r = n[1],
    a = l.useCallback((function(e) {

        return r((function(n) {

            return [].concat((0, o.default)(n), [e])
        })),
    function() {

        r((function(n) {

            return n.filter((function(n) {

                return n  ! ==   e
            }))
    }))
}
}), []);
return [t,
    a]
};
var o = r(t(34197)),
i = r(t(33557)),
l = function(e, n) {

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
