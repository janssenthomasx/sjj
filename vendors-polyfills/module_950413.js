/**
 * Module: module_950413
 * Original ID: 950413
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = n.IconMap = n.ExceptionMap = void 0;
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
c = r(t(50521)),
s = r(t(44485)),
u = r(t(480280)),
d = r(t(705301)),
f = t(367524),
p = r(t(420020)),
m = r(t(558428)),
h = r(t(56614)),
b = r(t(898523));
var g = n.IconMap = {

    success: c.default,
    error: s.default,
    info: u.default,
    warning: d.default
},
v = n.ExceptionMap = {

    404: m.default,
    500: h.default,
    403: b.default
},
y = Object.keys(v),
w = function(e) {

    var n = e.prefixCls,
    t = e.className,
    r = e.subTitle,
    a = e.title,
    c = e.style,
    s = e.children,
    u = e.status,
    d = void 0   == =  u ? "info" : u,
    m = e.icon,
    h = e.extra,
    b = i.useContext(f.ConfigContext),
    w = b.getPrefixCls,
    x = b.direction,
    k = w("result", n),
    O = (0, l.default)(k, "".concat(k, "-").concat(d), t, (0, o.default)({
    }, "".concat(k, "-rtl"), "rtl"   == =  x));
return i.createElement("div", {

    className: O,
    style: c
}, function(e, n) {

var t = n.status,
r = n.icon,
a = (0, l.default)("".concat(e, "-icon"));
if ((0, p.default)(!("string"  ==  typeof r  &&  r.length > 2), "Result", "`icon` is using ReactNode instead of string naming in v4. Please check `".concat(r, "` at https://ant.design/components/icon")), y.includes("".concat(t))) {

    var o = v[t];
    return i.createElement("div", {

        className: "".concat(a, " ").concat(e, "-image")
    }, i.createElement(o, null))
}
var c = i.createElement(g[t]);
return i.createElement("div", {

    className: a
}, r  ||  c)
}(k, {

status: d,
icon: m
}), i.createElement("div", {

className: "".concat(k, "-title")
}, a), r  &&  i.createElement("div", {

className: "".concat(k, "-subtitle")
}, r), function(e, n) {

var t = n.extra;
return t  &&  i.createElement("div", {

    className: "".concat(e, "-extra")
}, t)
}(k, {

extra: h
}), s  &&  i.createElement("div", {

className: "".concat(k, "-content")
}, s))
};
w.PRESENTED_IMAGE_403 = v[403],
w.PRESENTED_IMAGE_404 = v[404],
w.PRESENTED_IMAGE_500 = v[500];
n.default = w
}
