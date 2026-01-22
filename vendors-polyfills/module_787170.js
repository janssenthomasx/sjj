/**
 * Module: module_787170
 * Original ID: 787170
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
c = r(t(502504)),
s = t(608650),
u = t(367524),
d = r(t(786260)),
f = r(t(952297)),
p = t(865537);
n.default = function(e) {

    var n = i.useContext(u.ConfigContext),
    t = n.getPrefixCls,
    r = n.direction,
    a = e.prefixCls,
    m = e.className,
    h = void 0   == =  m ? "" : m,
    b = e.maxCount,
    g = e.maxStyle,
    v = e.size,
    y = t("avatar-group", a),
    w = (0, l.default)(y, (0, o.default)({
    }, "".concat(y, "-rtl"), "rtl"   == =  r), h),
x = e.children,
k = e.maxPopoverPlacement,
O = void 0   == =  k ? "top" : k,
E = (0, c.default)(x).map((function(e, n) {

    return (0, s.cloneElement)(e, {

        key: "avatar-key-".concat(n)
    })
})),
C = E.length;
if (b  &&  b < C) {

    var P = E.slice(0, b),
    _ = E.slice(b, C);
    return P.push(i.createElement(f.default, {

        key: "avatar-popover-key",
        content: _,
        trigger: "hover",
        placement: O,
        overlayClassName: "".concat(y, "-popover")
    }, i.createElement(d.default, {

    style: g
}, "+".concat(C - b)))),
i.createElement(p.SizeContextProvider, {

    size: v
}, i.createElement("div", {

className: w,
style: e.style
}, P))
}
return i.createElement(p.SizeContextProvider, {

    size: v
}, i.createElement("div", {

className: w,
style: e.style
}, E))
}
}
