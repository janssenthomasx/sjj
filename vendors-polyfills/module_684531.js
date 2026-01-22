/**
 * Module: module_684531
 * Original ID: 684531
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = n.DescriptionsContext = void 0;
var o = r(t(446170)),
i = r(t(33557)),
l = r(t(336441)),
c = g(t(304883)),
s = r(t(166861)),
u = r(t(502504)),
d = g(t(151191)),
f = r(t(420020)),
p = t(367524),
m = r(t(918227)),
h = r(t(46292)),
b = t(608650);

function g(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return (g = function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o, i, l = {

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
})(e, n)
}
var v = n.DescriptionsContext = c.createContext({
}),
y = {

    xxl: 3,
    xl: 3,
    lg: 3,
    md: 3,
    sm: 2,
    xs: 1
};

function w(e, n, t) {

    var r = e;
    return (void 0   == =  n  ||  n > t)  &&  (r = (0, b.cloneElement)(e, {

        span: t
    }), (0, f.default)(void 0   == =  n, "Descriptions", "Sum of column `span` in a line not match `column` of Descriptions.")),
r
}

function x(e) {

    var n,
    t = e.prefixCls,
    r = e.title,
    a = e.extra,
    f = e.column,
    h = void 0   == =  f ? y : f,
    b = e.colon,
    g = void 0   == =  b  ||  b,
    x = e.bordered,
    k = e.layout,
    O = e.children,
    E = e.className,
    C = e.style,
    P = e.size,
    _ = e.labelStyle,
    M = e.contentStyle,
    j = c.useContext(p.ConfigContext),
    S = j.getPrefixCls,
    N = j.direction,
    I = S("descriptions", t),
    T = c.useState({
    }),
D = (0, i.default)(T, 2),
R = D[0],
z = D[1],
A = function(e, n) {

    if ("number"  ==  typeof e) return e;
    if ("object"   == =  (0, l.default)(e))
    for (var t = 0; t < d.responsiveArray.length; t++) {

        var r = d.responsiveArray[t];
        if (n[r]  &&  void 0  ! ==   e[r]) return e[r]  ||  y[r]
    }
return 3
}(h, R);
c.useEffect((function() {

    var e = d.default.subscribe((function(e) {

        "object"   == =  (0, l.default)(h)  &&  z(e)
    }));
return function() {

    d.default.unsubscribe(e)
}
}), []);
var W = function(e, n) {

    var t = (0, u.default)(e).filter((function(e) {

        return e
    })),
r = [],
a = [],
o = n;
return t.forEach((function(e, i) {

    var l, c = null   == =  (l = e.props)  ||  void 0   == =  l ? void 0 : l.span,
    s = c  ||  1;
    if (i   == =  t.length - 1) return a.push(w(e, c, o)), void r.push(a);
    s < o ? (o  -=  s, a.push(e)) : (a.push(w(e, s, o)), r.push(a), o = n, a = [])
})),
r
}(O, A);
return c.createElement(v.Provider, {

    value: {

        labelStyle: _,
        contentStyle: M
    }
}, c.createElement("div", {

className: (0, s.default)(I, (n = {
}, (0, o.default)(n, "".concat(I, "-").concat(P), P  &&  "default"  ! ==   P), (0, o.default)(n, "".concat(I, "-bordered"), !!x), (0, o.default)(n, "".concat(I, "-rtl"), "rtl"   == =  N), n), E),
style: C
}, (r  ||  a)  &&  c.createElement("div", {

className: "".concat(I, "-header")
}, r  &&  c.createElement("div", {

className: "".concat(I, "-title")
}, r), a  &&  c.createElement("div", {

className: "".concat(I, "-extra")
}, a)), c.createElement("div", {

className: "".concat(I, "-view")
}, c.createElement("table", null, c.createElement("tbody", null, W.map((function(e, n) {

return c.createElement(m.default, {

    key: n,
    index: n,
    colon: g,
    prefixCls: I,
    vertical: "vertical"   == =  k,
    bordered: x,
    row: e
})
})))))))
}
x.Item = h.default;
n.default = x
}
