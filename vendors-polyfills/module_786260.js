/**
 * Module: module_786260
 * Original ID: 786260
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
i = r(t(446170)),
l = r(t(336441)),
c = r(t(33557)),
s = function(e, n) {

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
u = r(t(166861)),
d = r(t(922411)),
f = t(703701),
p = t(367524),
m = r(t(420020)),
h = t(151191),
b = r(t(566295)),
g = r(t(865537));
var v = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
y = function(e, n) {

    var t,
    r,
    a = s.useContext(g.default),
    y = s.useState(1),
    w = (0, c.default)(y, 2),
    x = w[0],
    k = w[1],
    O = s.useState(!1),
    E = (0, c.default)(O, 2),
    C = E[0],
    P = E[1],
    _ = s.useState(!0),
    M = (0, c.default)(_, 2),
    j = M[0],
    S = M[1],
    N = s.useRef(),
    I = s.useRef(),
    T = (0, f.composeRef)(n, N),
    D = s.useContext(p.ConfigContext).getPrefixCls,
    R = function() {

        if (I.current  &&  N.current) {

            var n = I.current.offsetWidth,
            t = N.current.offsetWidth;
            if (0  ! ==   n  &&  0  ! ==   t) {

                var r = e.gap,
                a = void 0   == =  r ? 4 : r;
                2 * a < t  &&  k(t - 2 * a < n ? (t - 2 * a) / n : 1)
            }
    }
};
s.useEffect((function() {

    P(!0)
}), []),
s.useEffect((function() {

    S(!0), k(1)
}), [e.src]),
s.useEffect((function() {

    R()
}), [e.gap]);
var z = e.prefixCls,
A = e.shape,
W = e.size,
L = e.src,
F = e.srcSet,
B = e.icon,
U = e.className,
H = e.alt,
Y = e.draggable,
X = e.children,
q = v(e, ["prefixCls", "shape", "size", "src", "srcSet", "icon", "className", "alt", "draggable", "children"]),
V = "default"   == =  W ? a : W,
K = (0, b.default)(),
$ = s.useMemo((function() {

    if ("object"  ! ==   (0, l.default)(V)) return {
    };
var e = h.responsiveArray.find((function(e) {

    return K[e]
})),
n = V[e];
return n ? {

    width: n,
    height: n,
    lineHeight: "".concat(n, "px"),
    fontSize: B ? n / 2 : 18
} : {
}
}), [K, V]);
(0, m.default)(!("string"  ==  typeof B  &&  B.length > 2), "Avatar", "`icon` is using ReactNode instead of string naming in v4. Please check `".concat(B, "` at https://ant.design/components/icon"));
var Z,
G = D("avatar", z),
J = (0, u.default)((t = {
}, (0, i.default)(t, "".concat(G, "-lg"), "large"   == =  V), (0, i.default)(t, "".concat(G, "-sm"), "small"   == =  V), t)),
Q = s.isValidElement(L),
ee = (0, u.default)(G, J, (r = {
}, (0, i.default)(r, "".concat(G, "-").concat(A), A), (0, i.default)(r, "".concat(G, "-image"), Q  ||  L  &&  j), (0, i.default)(r, "".concat(G, "-icon"), B), r), U),
ne = "number"  ==  typeof V ? {

    width: V,
    height: V,
    lineHeight: "".concat(V, "px"),
    fontSize: B ? V / 2 : 18
} : {
};
if ("string"  ==  typeof L  &&  j) Z = s.createElement("img", {

    src: L,
    draggable: Y,
    srcSet: F,
    onError: function() {

        var n = e.onError;
        !1  ! ==   (n ? n() : void 0)  &&  S(!1)
    },
alt: H
});
else if (Q) Z = L;
else if (B) Z = B;
else if (C  ||  1  ! ==   x) {

    var te = "scale(".concat(x, ") translateX(-50%)"),
    re = {

        msTransform: te,
        WebkitTransform: te,
        transform: te
    },
ae = "number"  ==  typeof V ? {

    lineHeight: "".concat(V, "px")
} : {
};
Z = s.createElement(d.default, {

    onResize: R
}, s.createElement("span", {

className: "".concat(G, "-string"),
ref: function(e) {

    I.current = e
},
style: (0, o.default)((0, o.default)({
}, ae), re)
}, X))
} else Z = s.createElement("span", {

className: "".concat(G, "-string"),
style: {

    opacity: 0
},
ref: function(e) {

    I.current = e
}
}, X);
return delete q.onError,
delete q.gap,
s.createElement("span", (0, o.default)({
}, q, {

style: (0, o.default)((0, o.default)((0, o.default)({
}, ne), $), q.style),
className: ee,
ref: T
}), Z)
},
w = s.forwardRef(y);
w.displayName = "Avatar",
w.defaultProps = {

    shape: "circle",
    size: "default"
};
n.default = w
}
