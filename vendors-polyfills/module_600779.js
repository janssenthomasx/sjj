/**
 * Module: module_600779
 * Original ID: 600779
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(564919)),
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
c = l,
s = r(t(166861)),
u = t(367524),
d = t(608650);
var f = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
};

function p(e) {

    return e ? e.toString().split("").reverse().map((function(e) {

        var n = Number(e);
        return isNaN(n) ? e : n
    })) : []
}
n.default = function(e) {

    var n = e.prefixCls,
    t = e.count,
    r = e.className,
    a = e.style,
    m = e.title,
    h = e.show,
    b = e.component,
    g = void 0   == =  b ? "sup" : b,
    v = e.children,
    y = e.onAnimated,
    w = void 0   == =  y ? function() {
    } : y,
x = f(e, ["prefixCls", "count", "className", "style", "title", "show", "component", "children", "onAnimated"]),
k = (0, l.useState)(!0),
O = (0, i.default)(k, 2),
E = O[0],
C = O[1],
P = (0, l.useState)(t),
_ = (0, i.default)(P, 2),
M = _[0],
j = _[1],
S = (0, l.useState)(t),
N = (0, i.default)(S, 2),
I = N[0],
T = N[1],
D = (0, l.useState)(t),
R = (0, i.default)(D, 2),
z = R[0],
A = R[1],
W = (0, c.useContext(u.ConfigContext).getPrefixCls)("scroll-number", n);
I  ! ==   t  &&  (C(!0), T(t)),
c.useEffect((function() {

    var e;
    return A(M), E  &&  (e = setTimeout((function() {

        C(!1), j(t), w()
    }))),
function() {

    e  &&  clearTimeout(e)
}
}), [E, t, w]);
var L = (0, o.default)((0, o.default)({
}, x), {

"data-show": h,
style: a,
className: (0, s.default)(W, r),
title: m
}),
F = function(e, n) {

    if ("number"  ==  typeof e) {

        var t = function(e, n) {

            var t = Math.abs(Number(M)),
            r = Math.abs(Number(z)),
            a = Math.abs(p(M)[n]),
            o = Math.abs(p(r)[n]);
            return E ? 10 + e : t > r ? a  >=  o ? 10 + e : 20 + e : a  <=  o ? 10 + e : e
        }(e, n),
    r = E  ||  void 0   == =  p(z)[n];
    return c.createElement("span", {

        className: "".concat(W, "-only"),
        style: {

            transition: r ? "none" : void 0,
            msTransform: "translateY(".concat(100 * -t, "%)"),
            WebkitTransform: "translateY(".concat(100 * -t, "%)"),
            transform: "translateY(".concat(100 * -t, "%)")
        },
    key: n
}, function(e, n) {

for (var t = [], r = 0; r < 30; r++) t.push(c.createElement("p", {

    key: r.toString(),
    className: (0, s.default)(n, {

        current: e   == =  r
    })
}, r % 10));
return t
}(t, "".concat(W, "-only-unit")))
}
return c.createElement("span", {

    key: "symbol",
    className: "".concat(W, "-symbol")
}, e)
},
B = M  &&  Number(M) % 1  ==  0 ? p(M).map((function(e, n) {

    return F(e, n)
})).reverse() : M;
return a  &&  a.borderColor  &&  (L.style = (0, o.default)((0, o.default)({
}, a), {

boxShadow: "0 0 0 1px ".concat(a.borderColor, " inset")
})),
v ? (0, d.cloneElement)(v, (function(e) {

    return {

        className: (0, s.default)("".concat(W, "-custom-component"), null  ==  e ? void 0 : e.className)
    }
})) : c.createElement(g, L, B)
}
}
