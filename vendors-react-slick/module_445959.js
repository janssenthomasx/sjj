/**
 * Module: module_445959
 * Original ID: 445959
 */

(e, t, r) => {

    "use strict";
    var a = r(283673),
    n = r(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(r(1244)),
u = a(r(33557)),
i = a(r(446170)),
l = a(r(103002)),
c = function(e, t) {

    if ("function"  ==  typeof WeakMap) var r = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        u,
        i = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  n(e)  &&  "function"  !=  typeof e) return i;
    if (o = t ? a : r) {

        if (o.has(e)) return o.get(e);
        o.set(e, i)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((u = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (u.get  ||  u.set) ? o(i, l, u) : i[l] = e[l]);
return i
}(e, t)
}(r(304883)),
f = a(r(166861)),
d = a(r(621630)),
s = a(r(220589)),
p = r(638602),
v = r(584401);
var h = ["className",
    "icon",
    "spin",
    "rotate",
    "tabIndex",
    "onClick",
    "twoToneColor"];
(0, p.setTwoToneColor)("#1890ff");
var _ = c.forwardRef((function(e, t) {

    var r = e.className,
    a = e.icon,
    n = e.spin,
    p = e.rotate,
    _ = e.tabIndex,
    g = e.onClick,
    m = e.twoToneColor,
    y = (0, l.default)(e, h),
    b = c.useContext(d.default),
    M = b.prefixCls,
    O = void 0   == =  M ? "anticon" : M,
    w = b.rootClassName,
    P = (0, f.default)(w, O, (0, i.default)((0, i.default)({
    }, "".concat(O, "-").concat(a.name), !!a.name), "".concat(O, "-spin"), !!n  ||  "loading"   == =  a.name), r),
j = _;
void 0   == =  j  &&  g  &&  (j = -1);
var z = p ? {

    msTransform: "rotate(".concat(p, "deg)"),
    transform: "rotate(".concat(p, "deg)")
} : void 0,
k = (0, v.normalizeTwoToneColors)(m),
W = (0, u.default)(k, 2),
H = W[0],
V = W[1];
return c.createElement("span", (0, o.default)((0, o.default)({

    role: "img",
    "aria-label": a.name
}, y), {
}, {

ref: t,
tabIndex: j,
onClick: g,
className: P
}), c.createElement(s.default, {

icon: a,
primaryColor: H,
secondaryColor: V,
style: z
}))
}));
_.displayName = "AntdIcon",
_.getTwoToneColor = p.getTwoToneColor,
_.setTwoToneColor = p.setTwoToneColor;
t.default = _
}
