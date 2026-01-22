/**
 * Module: module_365412
 * Original ID: 365412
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
c = r(t(990224)),
s = r(t(224211)),
u = r(t(338117)),
d = r(t(1883)),
f = r(t(26069));
var p = function(e) {

    var n,
    t,
    r = e.renderedText,
    a = e.renderedEl,
    p = e.item,
    m = e.checked,
    h = e.disabled,
    b = e.prefixCls,
    g = e.onClick,
    v = e.onRemove,
    y = e.showRemove,
    w = (0, l.default)((n = {
    }, (0, o.default)(n, "".concat(b, "-content-item"), !0), (0, o.default)(n, "".concat(b, "-content-item-disabled"), h  ||  p.disabled), (0, o.default)(n, "".concat(b, "-content-item-checked"), m), n));
return "string"  !=  typeof r  &&  "number"  !=  typeof r  ||  (t = String(r)),
i.createElement(f.default, {

    componentName: "Transfer",
    defaultLocale: s.default.Transfer
}, (function(e) {

var n = {

    className: w,
    title: t
},
r = i.createElement("span", {

    className: "".concat(b, "-content-item-text")
}, a);
return y ? i.createElement("li", n, r, i.createElement(d.default, {

    disabled: h  ||  p.disabled,
    className: "".concat(b, "-content-item-remove"),
    "aria-label": e.remove,
    onClick: function() {

        null  ==  v  ||  v(p)
    }
}, i.createElement(c.default, null))) : (n.onClick = h  ||  p.disabled ? void 0 : function() {

return g(p)
}, i.createElement("li", n, i.createElement(u.default, {

checked: m,
disabled: h  ||  p.disabled
}), r))
}))
};
n.default = i.memo(p)
}
