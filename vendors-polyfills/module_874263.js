/**
 * Module: module_874263
 * Original ID: 874263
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
c = r(t(166861)),
s = t(367524),
u = t(322638);
n.default = function(e) {

    var n,
    t = e.className,
    r = e.prefixCls,
    a = e.style,
    d = e.color,
    f = e.children,
    p = e.text,
    m = e.placement,
    h = void 0   == =  m ? "end" : m,
    b = l.useContext(s.ConfigContext),
    g = b.getPrefixCls,
    v = b.direction,
    y = g("ribbon", r),
    w = (0, u.isPresetColor)(d),
    x = (0, c.default)(y, "".concat(y, "-placement-").concat(h), (n = {
    }, (0, i.default)(n, "".concat(y, "-rtl"), "rtl"   == =  v), (0, i.default)(n, "".concat(y, "-color-").concat(d), w), n), t),
k = {
},
O = {
};
return d  &&  !w  &&  (k.background = d, O.color = d),
l.createElement("div", {

    className: "".concat(y, "-wrapper")
}, f, l.createElement("div", {

className: x,
style: (0, o.default)((0, o.default)({
}, k), a)
}, l.createElement("span", {

className: "".concat(y, "-text")
}, p), l.createElement("div", {

className: "".concat(y, "-corner"),
style: O
})))
}
}
