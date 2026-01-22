/**
 * Module: module_668549
 * Original ID: 668549
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
Object.defineProperty(t, "OverflowContext", {

    enumerable: !0,
    get: function() {

        return m.OverflowContext
    }
}),
t.default = void 0;
var o = r(n(564919)),
i = r(n(1244)),
l = r(n(33557)),
u = r(n(103002)),
c = g(n(304883)),
s = c,
f = r(n(166861)),
d = r(n(922411)),
p = r(n(851395)),
v = r(n(48560)),
h = g(n(483393)),
y = r(n(94394)),
m = n(193484);

function g(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return (g = function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o, i, l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? r : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
})(e, t)
}
var b = ["prefixCls",
    "data",
    "renderItem",
    "renderRawItem",
    "itemKey",
    "itemWidth",
    "ssr",
    "style",
    "className",
    "maxCount",
    "renderRest",
    "renderRawRest",
    "prefix",
    "suffix",
    "component",
    "itemComponent",
    "onVisibleChange"],
w = "responsive",
k = "invalidate";

function C(e) {

    return "+ ".concat(e.length, " ...")
}

function E(e, t) {

    var n = e.prefixCls,
    r = void 0   == =  n ? "rc-overflow" : n,
    a = e.data,
    y = void 0   == =  a ? [] : a,
    g = e.renderItem,
    E = e.renderRawItem,
    x = e.itemKey,
    _ = e.itemWidth,
    O = void 0   == =  _ ? 10 : _,
    P = e.ssr,
    M = e.style,
    S = e.className,
    N = e.maxCount,
    D = e.renderRest,
    j = e.renderRawRest,
    T = e.prefix,
    R = e.suffix,
    A = e.component,
    I = void 0   == =  A ? "div" : A,
    W = e.itemComponent,
    K = e.onVisibleChange,
    L = (0, u.default)(e, b),
    F = "full"   == =  P,
    V = (0, h.useBatcher)(),
    H = (0, h.default)(V, null),
    B = (0, l.default)(H, 2),
    U = B[0],
    z = B[1],
    Y = U  ||  0,
    G = (0, h.default)(V, new Map),
    X = (0, l.default)(G, 2),
    $ = X[0],
    q = X[1],
    Q = (0, h.default)(V, 0),
    Z = (0, l.default)(Q, 2),
    J = Z[0],
    ee = Z[1],
    te = (0, h.default)(V, 0),
    ne = (0, l.default)(te, 2),
    re = ne[0],
    ae = ne[1],
    oe = (0, h.default)(V, 0),
    ie = (0, l.default)(oe, 2),
    le = ie[0],
    ue = ie[1],
    ce = (0, h.default)(V, 0),
    se = (0, l.default)(ce, 2),
    fe = se[0],
    de = se[1],
    pe = (0, c.useState)(null),
    ve = (0, l.default)(pe, 2),
    he = ve[0],
    ye = ve[1],
    me = (0, c.useState)(null),
    ge = (0, l.default)(me, 2),
    be = ge[0],
    we = ge[1],
    ke = s.useMemo((function() {

        return null   == =  be  &&  F ? Number.MAX_SAFE_INTEGER : be  ||  0
    }), [be, U]),
Ce = (0, c.useState)(!1),
Ee = (0, l.default)(Ce, 2),
xe = Ee[0],
_e = Ee[1],
Oe = "".concat(r, "-item"),
Pe = Math.max(J, re),
Me = N   == =  w,
Se = y.length  &&  Me,
Ne = N   == =  k,
De = Se  ||  "number"  ==  typeof N  &&  y.length > N,
je = (0, c.useMemo)((function() {

    var e = y;
    return Se ? e = null   == =  U  &&  F ? y : y.slice(0, Math.min(y.length, Y / O)) : "number"  ==  typeof N  &&  (e = y.slice(0, N)), e
}), [y, O, U, N, Se]),
Te = (0, c.useMemo)((function() {

    return Se ? y.slice(ke + 1) : y.slice(je.length)
}), [y, je, Se, ke]),
Re = (0, c.useCallback)((function(e, t) {

    var n;
    return "function"  ==  typeof x ? x(e) : null  ! ==   (n = x  &&  (null  ==  e ? void 0 : e[x]))  &&  void 0  ! ==   n ? n : t
}), [x]),
Ae = (0, c.useCallback)(g  ||  function(e) {

    return e
}, [g]);

function Ie(e, t, n) {

    (be  ! ==   e  ||  void 0  ! ==   t  &&  t  ! ==   he)  &&  (we(e), n  ||  (_e(e < y.length - 1), null  ==  K  ||  K(e)), void 0  ! ==   t  &&  ye(t))
}

function We(e, t) {

    q((function(n) {

        var r = new Map(n);
        return null   == =  t ? r.delete(e) : r.set(e, t), r
    }))
}

function Ke(e) {

    return $.get(Re(je[e], e))
}(0, p.default)((function() {

if (Y  &&  "number"  ==  typeof Pe  &&  je) {

    var e = le + fe,
    t = je.length,
    n = t - 1;
    if (!t) return void Ie(0, null);
    for (var r = 0; r < t; r  +=  1) {

        var a = Ke(r);
        if (F  &&  (a = a  ||  0), void 0   == =  a) {

            Ie(r - 1, void 0, !0);
            break
        }
    if (e  +=  a, 0   == =  n  &&  e  <=  Y  ||  r   == =  n - 1  &&  e + Ke(n)  <=  Y) {

        Ie(n, null);
        break
    }
if (e + Pe > Y) {

    Ie(r - 1, e - a - fe + re);
    break
}
}
R  &&  Ke(0) + fe > Y  &&  ye(null)
}
}), [Y, $, re, le, fe, Re, je]);
var Le = xe  &&  !!Te.length,
Fe = {
};
null  ! ==   he  &&  Se  &&  (Fe = {

    position: "absolute",
    left: he,
    top: 0
});
var Ve = {

    prefixCls: Oe,
    responsive: Se,
    component: W,
    invalidate: Ne
},
He = E ? function(e, t) {

    var n = Re(e, t);
    return s.createElement(m.OverflowContext.Provider, {

        key: n,
        value: (0, i.default)((0, i.default)({
        }, Ve), {
    }, {

    order: t,
    item: e,
    itemKey: n,
    registerSize: We,
    display: t  <=  ke
})
}, E(e, t))
} : function(e, t) {

var n = Re(e, t);
return s.createElement(v.default, (0, o.default)({
}, Ve, {

order: t,
key: n,
item: e,
renderItem: Ae,
itemKey: n,
registerSize: We,
display: t  <=  ke
}))
},
Be = {

    order: Le ? ke : Number.MAX_SAFE_INTEGER,
    className: "".concat(Oe, "-rest"),
    registerSize: function(e, t) {

        ae(t),
        ee(re)
    },
display: Le
},
Ue = D  ||  C,
ze = j ? s.createElement(m.OverflowContext.Provider, {

    value: (0, i.default)((0, i.default)({
    }, Ve), Be)
}, j(Te)) : s.createElement(v.default, (0, o.default)({
}, Ve, Be), "function"  ==  typeof Ue ? Ue(Te) : Ue),
Ye = s.createElement(I, (0, o.default)({

    className: (0, f.default)(!Ne  &&  r, S),
    style: M,
    ref: t
}, L), T  &&  s.createElement(v.default, (0, o.default)({
}, Ve, {

responsive: Me,
responsiveDisabled: !Se,
order: -1,
className: "".concat(Oe, "-prefix"),
registerSize: function(e, t) {

    ue(t)
},
display: !0
}), T), je.map(He), De ? ze : null, R  &&  s.createElement(v.default, (0, o.default)({
}, Ve, {

responsive: Me,
responsiveDisabled: !Se,
order: ke,
className: "".concat(Oe, "-suffix"),
registerSize: function(e, t) {

    de(t)
},
display: !0,
style: Fe
}), R));
return Me ? s.createElement(d.default, {

    onResize: function(e, t) {

        z(t.clientWidth)
    },
disabled: !Se
}, Ye) : Ye
}
var x = s.forwardRef(E);
x.displayName = "Overflow",
x.Item = y.default,
x.RESPONSIVE = w,
x.INVALIDATE = k;
t.default = x
}
