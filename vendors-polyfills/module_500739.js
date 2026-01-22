/**
 * Module: module_500739
 * Original ID: 500739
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
i = r(t(33557)),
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
s = r(t(604555)),
u = r(t(295714)),
d = r(t(922411)),
f = t(367524),
p = r(t(992341)),
m = r(t(309069)),
h = r(t(1883)),
b = r(t(26069));
var g = function(e, n) {

    var t = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : "ltr",
    r = n.title,
    a = n.avatar,
    o = n.subTitle,
    i = n.tags,
    c = n.extra,
    d = n.onBack,
    f = "".concat(e, "-heading"),
    p = r  ||  o  ||  i  ||  c;
    if (!p) return null;
    var g = function(e) {

        var n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : "ltr";
        return void 0  ! ==   e.backIcon ? e.backIcon : "rtl"   == =  n ? l.createElement(u.default, null) : l.createElement(s.default, null)
    }(n, t),
v = function(e, n, t) {

    return n  &&  t ? l.createElement(b.default, {

        componentName: "PageHeader"
    }, (function(r) {

    var a = r.back;
    return l.createElement("div", {

        className: "".concat(e, "-back")
    }, l.createElement(h.default, {

    onClick: function(e) {

        t  &&  t(e)
    },
className: "".concat(e, "-back-button"),
"aria-label": a
}, n))
})) : null
}(e, g, d),
y = v  ||  a  ||  p;
return l.createElement("div", {

    className: f
}, y  &&  l.createElement("div", {

className: "".concat(f, "-left")
}, v, a  &&  l.createElement(m.default, a), r  &&  l.createElement("span", {

className: "".concat(f, "-title"),
title: "string"  ==  typeof r ? r : void 0
}, r), o  &&  l.createElement("span", {

className: "".concat(f, "-sub-title"),
title: "string"  ==  typeof o ? o : void 0
}, o), i  &&  l.createElement("span", {

className: "".concat(f, "-tags")
}, i)), c  &&  l.createElement("span", {

className: "".concat(f, "-extra")
}, c))
};
n.default = function(e) {

    var n = l.useState(!1),
    t = (0, i.default)(n, 2),
    r = t[0],
    a = t[1],
    s = function(e) {

        var n = e.width;
        a(n < 768)
    };
return l.createElement(f.ConfigConsumer, null, (function(n) {

    var t, a = n.getPrefixCls,
    i = n.pageHeader,
    u = n.direction,
    f = e.prefixCls,
    m = e.style,
    h = e.footer,
    b = e.children,
    v = e.breadcrumb,
    y = e.className,
    w = !0;
    "ghost" in e ? w = e.ghost : i  &&  "ghost" in i  &&  (w = i.ghost);
    var x = a("page-header", f),
    k = v  &&  v.routes ? function(e) {

        return l.createElement(p.default, e)
    }(v) : null,
O = (0, c.default)(x, y, (t = {

    "has-breadcrumb": k,
    "has-footer": h
}, (0, o.default)(t, "".concat(x, "-ghost"), w), (0, o.default)(t, "".concat(x, "-rtl"), "rtl"   == =  u), (0, o.default)(t, "".concat(x, "-compact"), r), t));
return l.createElement(d.default, {

    onResize: s
}, l.createElement("div", {

className: O,
style: m
}, k, g(x, e, u), b  &&  function(e, n) {

return l.createElement("div", {

    className: "".concat(e, "-content")
}, n)
}(x, b), function(e, n) {

return n ? l.createElement("div", {

    className: "".concat(e, "-footer")
}, n) : null
}(x, h)))
}))
}
}
