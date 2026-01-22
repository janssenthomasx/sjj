/**
 * Module: module_62028
 * Original ID: 62028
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
u = a(r(446170)),
i = a(r(103002)),
l = function(e, t) {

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
c = a(r(166861)),
f = a(r(621630)),
d = r(584401);
var s = ["className",
    "component",
    "viewBox",
    "spin",
    "rotate",
    "tabIndex",
    "onClick",
    "children"],
p = l.forwardRef((function(e, t) {

    var r = e.className,
    a = e.component,
    n = e.viewBox,
    p = e.spin,
    v = e.rotate,
    h = e.tabIndex,
    _ = e.onClick,
    g = e.children,
    m = (0, i.default)(e, s);
    (0, d.warning)(Boolean(a  ||  g), "Should have `component` prop or `children`."), (0, d.useInsertStyles)();
    var y = l.useContext(f.default),
    b = y.prefixCls,
    M = void 0   == =  b ? "anticon" : b,
    O = y.rootClassName,
    w = (0, c.default)(O, M, r),
    P = (0, c.default)((0, u.default)({
    }, "".concat(M, "-spin"), !!p)),
j = v ? {

    msTransform: "rotate(".concat(v, "deg)"),
    transform: "rotate(".concat(v, "deg)")
} : void 0,
z = (0, o.default)((0, o.default)({
}, d.svgBaseProps), {
}, {

className: P,
style: j,
viewBox: n
});
n  ||  delete z.viewBox;
var k = h;
return void 0   == =  k  &&  _  &&  (k = -1), l.createElement("span", (0, o.default)((0, o.default)({

    role: "img"
}, m), {
}, {

ref: t,
tabIndex: k,
onClick: _,
className: w
}), a ? l.createElement(a, (0, o.default)({
}, z), g) : g ? ((0, d.warning)(Boolean(n)  ||  1   == =  l.Children.count(g)  &&  l.isValidElement(g)  &&  "use"   == =  l.Children.only(g).type, "Make sure that you provide correct `viewBox` prop (default `0 0 1024 1024`) to the icon."), l.createElement("svg", (0, o.default)((0, o.default)({
}, z), {
}, {

viewBox: n
}), g)) : null)
}));
p.displayName = "AntdIcon";
t.default = p
}
