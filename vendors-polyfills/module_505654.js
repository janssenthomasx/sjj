/**
 * Module: module_505654
 * Original ID: 505654
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = n.SpaceContext = void 0;
var o = r(t(564919)),
i = r(t(446170)),
l = r(t(33557)),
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
s = r(t(166861)),
u = r(t(502504)),
d = t(367524),
f = r(t(336847));
var p = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
m = n.SpaceContext = c.createContext({

    latestIndex: 0,
    horizontalSize: 0,
    verticalSize: 0
}),
h = {

    small: 8,
    middle: 16,
    large: 24
};
n.default = function(e) {

    var n,
    t = c.useContext(d.ConfigContext),
    r = t.getPrefixCls,
    a = t.space,
    b = t.direction,
    g = e.size,
    v = void 0   == =  g ? (null  ==  a ? void 0 : a.size)  ||  "small" : g,
    y = e.align,
    w = e.className,
    x = e.children,
    k = e.direction,
    O = void 0   == =  k ? "horizontal" : k,
    E = e.prefixCls,
    C = e.split,
    P = e.style,
    _ = e.wrap,
    M = void 0  ! ==   _  &&  _,
    j = p(e, ["size", "align", "className", "children", "direction", "prefixCls", "split", "style", "wrap"]),
    S = c.useMemo((function() {

        return (Array.isArray(v) ? v : [v, v]).map((function(e) {

            return function(e) {

                return "string"  ==  typeof e ? h[e] : e  ||  0
            }(e)
    }))
}), [v]),
N = (0, l.default)(S, 2),
I = N[0],
T = N[1],
D = (0, u.default)(x, {

    keepEmpty: !0
});
if (0   == =  D.length) return null;
var R = void 0   == =  y  &&  "horizontal"   == =  O ? "center" : y,
z = r("space", E),
A = (0, s.default)(z, "".concat(z, "-").concat(O), (n = {
}, (0, i.default)(n, "".concat(z, "-rtl"), "rtl"   == =  b), (0, i.default)(n, "".concat(z, "-align-").concat(R), R), n), w),
W = "".concat(z, "-item"),
L = "rtl"   == =  b ? "marginLeft" : "marginRight",
F = 0,
B = D.map((function(e, n) {

    return null  !=  e  &&  (F = n), c.createElement(f.default, {

        className: W,
        key: "".concat(W, "-").concat(n),
        direction: O,
        index: n,
        marginDirection: L,
        split: C,
        wrap: M
    }, e)
}));
return c.createElement("div", (0, o.default)({

    className: A,
    style: (0, o.default)((0, o.default)({
    }, M  &&  {

    flexWrap: "wrap",
    marginBottom: -T
}), P)
}, j), c.createElement(m.Provider, {

value: {

    horizontalSize: I,
    verticalSize: T,
    latestIndex: F
}
}, B))
}
}
