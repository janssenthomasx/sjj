/**
 * Module: module_909600
 * Original ID: 909600
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(564919)),
i = r(t(446170)),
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
}(t(304883)),
c = r(t(842277)),
s = r(t(166861)),
u = t(367524),
d = r(t(420020));
n.default = function(e) {

    (0, d.default)(!("disabled" in e), "Collapse.Panel", '`disabled` is deprecated. Please use `collapsible="disabled"` instead.');
    var n = l.useContext(u.ConfigContext).getPrefixCls,
    t = e.prefixCls,
    r = e.className,
    a = void 0   == =  r ? "" : r,
    f = e.showArrow,
    p = void 0   == =  f  ||  f,
    m = n("collapse", t),
    h = (0, s.default)((0, i.default)({
    }, "".concat(m, "-no-arrow"), !p), a);
return l.createElement(c.default.Panel, (0, o.default)({
}, e, {

prefixCls: m,
className: h
}))
}
}
