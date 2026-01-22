/**
 * Module: module_462958
 * Original ID: 462958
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
i = r(t(564919)),
l = r(t(336441)),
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
u = r(t(604089)),
d = t(367524);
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
var p = ["xs",
    "sm",
    "md",
    "lg",
    "xl",
    "xxl"],
m = c.forwardRef((function(e, n) {

    var t, r = c.useContext(d.ConfigContext),
    a = r.getPrefixCls,
    m = r.direction,
    h = c.useContext(u.default),
    b = h.gutter,
    g = h.wrap,
    v = e.prefixCls,
    y = e.span,
    w = e.order,
    x = e.offset,
    k = e.push,
    O = e.pull,
    E = e.className,
    C = e.children,
    P = e.flex,
    _ = e.style,
    M = f(e, ["prefixCls", "span", "order", "offset", "push", "pull", "className", "children", "flex", "style"]),
    j = a("col", v),
    S = {
    };
p.forEach((function(n) {

    var t, r = {
    },
a = e[n];
"number"  ==  typeof a ? r.span = a : "object"   == =  (0, l.default)(a)  &&  (r = a  ||  {
}), delete M[n], S = (0, i.default)((0, i.default)({
}, S), (t = {
}, (0, o.default)(t, "".concat(j, "-").concat(n, "-").concat(r.span), void 0  ! ==   r.span), (0, o.default)(t, "".concat(j, "-").concat(n, "-order-").concat(r.order), r.order  ||  0   == =  r.order), (0, o.default)(t, "".concat(j, "-").concat(n, "-offset-").concat(r.offset), r.offset  ||  0   == =  r.offset), (0, o.default)(t, "".concat(j, "-").concat(n, "-push-").concat(r.push), r.push  ||  0   == =  r.push), (0, o.default)(t, "".concat(j, "-").concat(n, "-pull-").concat(r.pull), r.pull  ||  0   == =  r.pull), (0, o.default)(t, "".concat(j, "-rtl"), "rtl"   == =  m), t))
}));
var N = (0, s.default)(j, (t = {
}, (0, o.default)(t, "".concat(j, "-").concat(y), void 0  ! ==   y), (0, o.default)(t, "".concat(j, "-order-").concat(w), w), (0, o.default)(t, "".concat(j, "-offset-").concat(x), x), (0, o.default)(t, "".concat(j, "-push-").concat(k), k), (0, o.default)(t, "".concat(j, "-pull-").concat(O), O), t), E, S),
I = (0, i.default)({
}, _);
return b  &&  (I = (0, i.default)((0, i.default)((0, i.default)({
}, b[0] > 0 ? {

paddingLeft: b[0] / 2,
paddingRight: b[0] / 2
} : {
}), b[1] > 0 ? {

paddingTop: b[1] / 2,
paddingBottom: b[1] / 2
} : {
}), I)), P  &&  (I.flex = function(e) {

return "number"  ==  typeof e ? "".concat(e, " ").concat(e, " auto") : /^\d+(\.\d+)?(px|em|rem|%)$/.test(e) ? "0 0 ".concat(e) : e
}(P), "auto"  ! ==   P  ||  !1  ! ==   g  ||  I.minWidth  ||  (I.minWidth = 0)), c.createElement("div", (0, i.default)({
}, M, {

style: I,
className: N,
ref: n
}), C)
}));
m.displayName = "Col";
n.default = m
}
