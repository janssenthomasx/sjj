/**
 * Module: module_505293
 * Original ID: 505293
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(34197)),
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
}(t(304883)),
l = r(t(166861));
n.default = function(e) {

    var n = function(n) {

        var t = e.width,
        r = e.rows,
        a = void 0   == =  r ? 2 : r;
        return Array.isArray(t) ? t[n] : a - 1   == =  n ? t : void 0
    },
t = e.prefixCls,
r = e.className,
a = e.style,
c = e.rows,
s = (0, o.default)(Array(c)).map((function(e, t) {

    return i.createElement("li", {

        key: t,
        style: {

            width: n(t)
        }
})
}));
return i.createElement("ul", {

    className: (0, l.default)(t, r),
    style: a
}, s)
}
}
