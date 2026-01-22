/**
 * Module: module_443320
 * Original ID: 443320
 */

(e, t, r) => {

    "use strict";
    var a = r(283673),
    n = r(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(r(254694)),
u = a(r(416996)),
i = a(r(797560)),
l = a(r(592136)),
c = function(e, t) {

    if (!t  &&  e  &&  e.__esModule) return e;
    if (null   == =  e  ||  "object"  !=  n(e)  &&  "function"  !=  typeof e) return {

        default: e
    };
var r = _(t);
if (r  &&  r.has(e)) return r.get(e);
var a = {

    __proto__: null
},
o = Object.defineProperty  &&  Object.getOwnPropertyDescriptor;
for (var u in e)
if ("default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)) {

var i = o ? Object.getOwnPropertyDescriptor(e, u) : null;
i  &&  (i.get  ||  i.set) ? Object.defineProperty(a, u, i) : a[u] = e[u]
}
return a.default = e,
r  &&  r.set(e, a),
a
}(r(304883)),
f = a(r(166861)),
d = a(r(551419)),
s = a(r(105638)),
p = r(852651),
v = r(444642),
h = ["className",
    "icon",
    "spin",
    "rotate",
    "tabIndex",
    "onClick",
    "twoToneColor"];

function _(e) {

    if ("function"  !=  typeof WeakMap) return null;
    var t = new WeakMap,
    r = new WeakMap;
    return (_ = function(e) {

        return e ? r : t
    })(e)
}(0, p.setTwoToneColor)("#1890ff");
var g = c.forwardRef((function(e, t) {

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
g.displayName = "AntdIcon",
g.getTwoToneColor = p.getTwoToneColor,
g.setTwoToneColor = p.setTwoToneColor;
t.default = g
}
