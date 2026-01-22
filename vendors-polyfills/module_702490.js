/**
 * Module: module_702490
 * Original ID: 702490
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
s = t(703701),
u = r(t(857743)),
d = r(t(566576)),
f = r(t(722592)),
p = r(t(552160)),
m = t(367524),
h = t(608650);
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
g = l.forwardRef((function(e, n) {

    var t, r, a = e.prefixCls,
    g = e.inputPrefixCls,
    v = e.className,
    y = e.size,
    w = e.suffix,
    x = e.enterButton,
    k = void 0  ! ==   x  &&  x,
    O = e.addonAfter,
    E = e.loading,
    C = e.disabled,
    P = e.onSearch,
    _ = e.onChange,
    M = b(e, ["prefixCls", "inputPrefixCls", "className", "size", "suffix", "enterButton", "addonAfter", "loading", "disabled", "onSearch", "onChange"]),
    j = l.useContext(m.ConfigContext),
    S = j.getPrefixCls,
    N = j.direction,
    I = l.useContext(p.default),
    T = y  ||  I,
    D = l.useRef(null),
    R = function(e) {

        var n;
        document.activeElement   == =  (null   == =  (n = D.current)  ||  void 0   == =  n ? void 0 : n.input)  &&  e.preventDefault()
    },
z = function(e) {

    var n;
    P  &&  P(null   == =  (n = D.current)  ||  void 0   == =  n ? void 0 : n.input.value, e)
},
A = S("input-search", a),
W = S("input", g),
L = "boolean"  ==  typeof k  ||  void 0   == =  k ? l.createElement(u.default, null) : null,
F = "".concat(A, "-button"),
B = k  ||  {
},
U = B.type  &&  !0   == =  B.type.__ANT_BUTTON;
r = U  ||  "button"   == =  B.type ? (0, h.cloneElement)(B, (0, i.default)({

    onMouseDown: R,
    onClick: z,
    key: "enterButton"
}, U ? {

className: F,
size: T
} : {
})) : l.createElement(f.default, {

className: F,
type: k ? "primary" : void 0,
size: T,
disabled: C,
key: "enterButton",
onMouseDown: R,
onClick: z,
loading: E,
icon: L
}, k), O  &&  (r = [r, (0, h.cloneElement)(O, {

    key: "addonAfter"
})]);
var H = (0, c.default)(A, (t = {
}, (0, o.default)(t, "".concat(A, "-rtl"), "rtl"   == =  N), (0, o.default)(t, "".concat(A, "-").concat(T), !!T), (0, o.default)(t, "".concat(A, "-with-button"), !!k), t), v);
return l.createElement(d.default, (0, i.default)({

    ref: (0, s.composeRef)(D, n),
    onPressEnter: z
}, M, {

size: T,
prefixCls: W,
addonAfter: r,
suffix: w,
onChange: function(e) {

    e  &&  e.target  &&  "click"   == =  e.type  &&  P  &&  P(e.target.value, e), _  &&  _(e)
},
className: H,
disabled: C
}))
}));
g.displayName = "Search";
n.default = g
}
