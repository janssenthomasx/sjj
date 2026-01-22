/**
 * Module: module_961991
 * Original ID: 961991
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.ConfigContext = n.ConfigConsumer = void 0,
n.withConfigConsumer = function(e) {

    return function(n) {

        var t = function(t) {

            return i.createElement(s, null, (function(r) {

                var a = e.prefixCls,
                l = (0, r.getPrefixCls)(a, t.prefixCls);
                return i.createElement(n, (0, o.default)({
                }, r, t, {

                prefixCls: l
            }))
    }))
},
r = n.constructor,
a = r  &&  r.displayName  ||  n.name  ||  "Component";
return t.displayName = "withConfigConsumer(".concat(a, ")"),
t
}
};
var o = r(t(564919)),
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
l = r(t(405941));
var c = n.ConfigContext = i.createContext({

    getPrefixCls: function(e, n) {

        return n  ||  (e ? "ant-".concat(e) : "ant")
    },
renderEmpty: l.default
}),
s = n.ConfigConsumer = c.Consumer
}
