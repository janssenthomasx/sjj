/**
 * Module: module_10115
 * Original ID: 10115
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(446170)),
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
l = r(t(166861)),
c = t(367524);
n.default = function(e) {

    return i.createElement(c.ConfigConsumer, null, (function(n) {

        var t, r = n.getPrefixCls,
        a = n.direction,
        c = e.prefixCls,
        s = e.className,
        u = void 0   == =  s ? "" : s,
        d = r("input-group", c),
        f = (0, l.default)(d, (t = {
        }, (0, o.default)(t, "".concat(d, "-lg"), "large"   == =  e.size), (0, o.default)(t, "".concat(d, "-sm"), "small"   == =  e.size), (0, o.default)(t, "".concat(d, "-compact"), e.compact), (0, o.default)(t, "".concat(d, "-rtl"), "rtl"   == =  a), t), u);
    return i.createElement("span", {

        className: f,
        style: e.style,
        onMouseEnter: e.onMouseEnter,
        onMouseLeave: e.onMouseLeave,
        onFocus: e.onFocus,
        onBlur: e.onBlur
    }, e.children)
}))
}
}
