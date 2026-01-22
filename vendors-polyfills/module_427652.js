/**
 * Module: module_427652
 * Original ID: 427652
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
s = h(t(304883)),
u = r(t(166861)),
d = t(367524),
f = r(t(604089)),
p = t(784745),
m = h(t(151191));

function h(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return (h = function(e, n) {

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
var b = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
g = ((0, p.tuple)("top", "middle", "bottom", "stretch"), (0, p.tuple)("start", "end", "center", "space-around", "space-between"), s.forwardRef((function(e, n) {

    var t, r = e.prefixCls,
    a = e.justify,
    p = e.align,
    h = e.className,
    g = e.style,
    v = e.children,
    y = e.gutter,
    w = void 0   == =  y ? 0 : y,
    x = e.wrap,
    k = b(e, ["prefixCls", "justify", "align", "className", "style", "children", "gutter", "wrap"]),
    O = s.useContext(d.ConfigContext),
    E = O.getPrefixCls,
    C = O.direction,
    P = s.useState({

        xs: !0,
        sm: !0,
        md: !0,
        lg: !0,
        xl: !0,
        xxl: !0
    }),
_ = (0, c.default)(P, 2),
M = _[0],
j = _[1],
S = s.useRef(w);
s.useEffect((function() {

    var e = m.default.subscribe((function(e) {

        var n = S.current  ||  0;
        (!Array.isArray(n)  &&  "object"   == =  (0, l.default)(n)  ||  Array.isArray(n)  &&  ("object"   == =  (0, l.default)(n[0])  ||  "object"   == =  (0, l.default)(n[1])))  &&  j(e)
    }));
return function() {

    return m.default.unsubscribe(e)
}
}), []);
var N, I = E("row", r),
T = (N = [0, 0], (Array.isArray(w) ? w : [w, 0]).forEach((function(e, n) {

    if ("object"   == =  (0, l.default)(e))
    for (var t = 0; t < m.responsiveArray.length; t++) {

        var r = m.responsiveArray[t];
        if (M[r]  &&  void 0  ! ==   e[r]) {

            N[n] = e[r];
            break
        }
} else N[n] = e  ||  0
})), N),
D = (0, u.default)(I, (t = {
}, (0, i.default)(t, "".concat(I, "-no-wrap"), !1   == =  x), (0, i.default)(t, "".concat(I, "-").concat(a), a), (0, i.default)(t, "".concat(I, "-").concat(p), p), (0, i.default)(t, "".concat(I, "-rtl"), "rtl"   == =  C), t), h),
R = (0, o.default)((0, o.default)((0, o.default)({
}, T[0] > 0 ? {

marginLeft: T[0] / -2,
marginRight: T[0] / -2
} : {
}), T[1] > 0 ? {

marginTop: T[1] / -2,
marginBottom: T[1] / 2
} : {
}), g);
return s.createElement(f.default.Provider, {

    value: {

        gutter: T,
        wrap: x
    }
}, s.createElement("div", (0, o.default)({
}, k, {

className: D,
style: R,
ref: n
}), v))
})));
g.displayName = "Row";
n.default = g
}
