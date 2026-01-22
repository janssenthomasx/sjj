/**
 * Module: module_747466
 * Original ID: 747466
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
i = r(t(896806)),
l = r(t(773105)),
c = r(t(722592));
n.default = function(e) {

    var n = e.disabled,
    t = e.moveToLeft,
    r = e.moveToRight,
    a = e.leftArrowText,
    s = void 0   == =  a ? "" : a,
    u = e.rightArrowText,
    d = void 0   == =  u ? "" : u,
    f = e.leftActive,
    p = e.rightActive,
    m = e.className,
    h = e.style,
    b = e.direction,
    g = e.oneWay;
    return o.createElement("div", {

        className: m,
        style: h
    }, o.createElement(c.default, {

    type: "primary",
    size: "small",
    disabled: n  ||  !p,
    onClick: r,
    icon: "rtl"  ! ==   b ? o.createElement(l.default, null) : o.createElement(i.default, null)
}, d), !g  &&  o.createElement(c.default, {

type: "primary",
size: "small",
disabled: n  ||  !f,
onClick: t,
icon: "rtl"  ! ==   b ? o.createElement(i.default, null) : o.createElement(l.default, null)
}, s))
}
}
