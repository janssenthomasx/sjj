/**
 * Module: module_405941
 * Original ID: 405941
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = function(e, n) {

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
i = r(t(331717)),
l = t(367524);
n.default = function(e) {

    return o.createElement(l.ConfigConsumer, null, (function(n) {

        var t = (0, n.getPrefixCls)("empty");
        switch (e) {

            case "Table":
            case "List":
            return o.createElement(i.default, {

                image: i.default.PRESENTED_IMAGE_SIMPLE
            });
        case "Select":
        case "TreeSelect":
        case "Cascader":
        case "Transfer":
        case "Mentions":
        return o.createElement(i.default, {

            image: i.default.PRESENTED_IMAGE_SIMPLE,
            className: "".concat(t, "-small")
        });
    default:
    return o.createElement(i.default, null)
}
}))
}
}
