/**
 * Module: module_913086
 * Original ID: 913086
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
Object.defineProperty(n, "List", {

    enumerable: !0,
    get: function() {

        return f.List
    }
}),
n.default = void 0,
Object.defineProperty(n, "useForm", {

    enumerable: !0,
    get: function() {

        return h.default
    }
});
var o = r(t(564919)),
i = r(t(336441)),
l = r(t(33557)),
c = r(t(446170)),
s = g(t(304883)),
u = s,
d = r(t(166861)),
f = g(t(426206)),
p = t(367524),
m = t(650081),
h = r(t(233604)),
b = g(t(552160));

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
    r = u.useContext(b.default),
    a = u.useContext(p.ConfigContext),
    g = a.getPrefixCls,
    y = a.direction,
    w = a.form,
    x = e.prefixCls,
    k = e.className,
    O = void 0   == =  k ? "" : k,
    E = e.size,
    C = void 0   == =  E ? r : E,
    P = e.form,
    _ = e.colon,
    M = e.labelAlign,
    j = e.labelCol,
    S = e.wrapperCol,
    N = e.hideRequiredMark,
    I = e.layout,
    T = void 0   == =  I ? "horizontal" : I,
    D = e.scrollToFirstError,
    R = e.requiredMark,
    z = e.onFinishFailed,
    A = e.name,
    W = v(e, ["prefixCls", "className", "size", "form", "colon", "labelAlign", "labelCol", "wrapperCol", "hideRequiredMark", "layout", "scrollToFirstError", "requiredMark", "onFinishFailed", "name"]),
    L = (0, s.useMemo)((function() {

        return void 0  ! ==   R ? R : w  &&  void 0  ! ==   w.requiredMark ? w.requiredMark : !N
    }), [N, R, w]),
F = g("form", x),
B = (0, d.default)(F, (t = {
}, (0, c.default)(t, "".concat(F, "-").concat(T), !0), (0, c.default)(t, "".concat(F, "-hide-required-mark"), !1   == =  L), (0, c.default)(t, "".concat(F, "-rtl"), "rtl"   == =  y), (0, c.default)(t, "".concat(F, "-").concat(C), C), t), O),
U = (0, h.default)(P),
H = (0, l.default)(U, 1)[0],
Y = H.__INTERNAL__;
Y.name = A;
var X = (0, s.useMemo)((function() {

    return {

        name: A,
        labelAlign: M,
        labelCol: j,
        wrapperCol: S,
        vertical: "vertical"   == =  T,
        colon: _,
        requiredMark: L,
        itemRef: Y.itemRef
    }
}), [A, M, j, S, T, _, L]);
u.useImperativeHandle(n, (function() {

    return H
}));
return u.createElement(b.SizeContextProvider, {

    size: C
}, u.createElement(m.FormContext.Provider, {

value: X
}, u.createElement(f.default, (0, o.default)({

id: A
}, W, {

name: A,
onFinishFailed: function(e) {

    z  &&  z(e);
    var n = {

        block: "nearest"
    };
D  &&  e.errorFields.length  &&  ("object"   == =  (0, i.default)(D)  &&  (n = D), H.scrollToField(e.errorFields[0].name, n))
},
form: H,
className: B
}))))
},
w = u.forwardRef(y);
n.default = w
}
