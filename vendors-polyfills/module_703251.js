/**
 * Module: module_703251
 * Original ID: 703251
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
i = r(t(336441)),
l = r(t(564919)),
c = function(e, n) {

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
s = c,
u = r(t(652917)),
d = r(t(166861)),
f = r(t(600779)),
p = r(t(874263)),
m = t(367524),
h = t(608650),
b = t(322638);
var g = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
v = function(e) {

    var n,
    t,
    r = e.prefixCls,
    a = e.scrollNumberPrefixCls,
    p = e.children,
    v = e.status,
    y = e.text,
    w = e.color,
    x = e.count,
    k = void 0   == =  x ? null : x,
    O = e.overflowCount,
    E = void 0   == =  O ? 99 : O,
    C = e.dot,
    P = void 0  ! ==   C  &&  C,
    _ = e.size,
    M = void 0   == =  _ ? "default" : _,
    j = e.title,
    S = e.offset,
    N = e.style,
    I = e.className,
    T = e.showZero,
    D = void 0  ! ==   T  &&  T,
    R = g(e, ["prefixCls", "scrollNumberPrefixCls", "children", "status", "text", "color", "count", "overflowCount", "dot", "size", "title", "offset", "style", "className", "showZero"]),
    z = s.useContext(m.ConfigContext),
    A = z.getPrefixCls,
    W = z.direction,
    L = A("badge", r),
    F = k > E ? "".concat(E, "+") : k,
    B = null  !=  v  ||  null  !=  w,
    U = "0"   == =  F  ||  0   == =  F,
    H = P  &&  !U  ||  B,
    Y = H ? "" : F,
    X = (0, c.useMemo)((function() {

        return (null  ==  Y  ||  ""   == =  Y  ||  U  &&  !D)  &&  !H
    }), [Y, U, D, H]),
q = (0, c.useRef)(Y);
X  ||  (q.current = Y);
var V = q.current,
K = (0, c.useRef)(H);
X  ||  (K.current = H);
var $ = (0, c.useMemo)((function() {

    if (!S) return (0, l.default)({
    }, N);
var e = {

    marginTop: S[1]
};
return "rtl"   == =  W ? e.left = parseInt(S[0], 10) : e.right = -parseInt(S[0], 10), (0, l.default)((0, l.default)({
}, e), N)
}), [W, S, N]),
Z = null  !=  j ? j : "string"  ==  typeof k  ||  "number"  ==  typeof k ? k : void 0,
G = X  ||  !y ? null : s.createElement("span", {

    className: "".concat(L, "-status-text")
}, y),
J = k  &&  "object"   == =  (0, i.default)(k) ? (0, h.cloneElement)(k, (function(e) {

    return {

        style: (0, l.default)((0, l.default)({
        }, $), e.style)
}
})) : void 0,
Q = (0, d.default)((n = {
}, (0, o.default)(n, "".concat(L, "-status-dot"), B), (0, o.default)(n, "".concat(L, "-status-").concat(v), !!v), (0, o.default)(n, "".concat(L, "-status-").concat(w), (0, b.isPresetColor)(w)), n)),
ee = {
};
w  &&  !(0, b.isPresetColor)(w)  &&  (ee.background = w);
var ne = (0, d.default)(L, (t = {
}, (0, o.default)(t, "".concat(L, "-status"), B), (0, o.default)(t, "".concat(L, "-not-a-wrapper"), !p), (0, o.default)(t, "".concat(L, "-rtl"), "rtl"   == =  W), t), I);
if (!p  &&  B) {

    var te = $.color;
    return s.createElement("span", (0, l.default)({
    }, R, {

    className: ne,
    style: $
}), s.createElement("span", {

className: Q,
style: ee
}), s.createElement("span", {

style: {

    color: te
},
className: "".concat(L, "-status-text")
}, y))
}
return s.createElement("span", (0, l.default)({
}, R, {

className: ne
}), p, s.createElement(u.default, {

visible: !X,
motionName: "".concat(L, "-zoom"),
motionAppear: !1
}, (function(e) {

var n, t = e.className,
r = A("scroll-number", a),
i = K.current,
c = (0, d.default)((n = {
}, (0, o.default)(n, "".concat(L, "-dot"), i), (0, o.default)(n, "".concat(L, "-count"), !i), (0, o.default)(n, "".concat(L, "-count-sm"), "small"   == =  M), (0, o.default)(n, "".concat(L, "-multiple-words"), !i  &&  V  &&  (null  ==  V ? void 0 : V.toString().length) > 1), (0, o.default)(n, "".concat(L, "-status-").concat(v), !!v), (0, o.default)(n, "".concat(L, "-status-").concat(w), (0, b.isPresetColor)(w)), n)),
u = (0, l.default)({
}, $);
return w  &&  !(0, b.isPresetColor)(w)  &&  ((u = u  ||  {
}).background = w), s.createElement(f.default, {

prefixCls: r,
show: !X,
className: (0, d.default)(t, c),
count: V,
title: Z,
style: u,
key: "scrollNumber"
}, J)
})), G)
};
v.Ribbon = p.default;
n.default = v
}
