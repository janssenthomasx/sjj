/**
 * Module: module_478816
 * Original ID: 478816
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(446170)),
i = r(n(33557)),
l = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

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
}(e, t)
}(n(304883)),
u = l,
c = r(n(166861)),
s = r(n(779255)),
f = r(n(563239)),
d = r(n(17965)),
p = r(n(25913)),
v = r(n(924060));
var h = function(e) {

    e.preventDefault(),
    e.stopPropagation()
};
t.default = function(e) {

    var t = e.id,
    n = e.prefixCls,
    r = e.values,
    a = e.open,
    y = e.searchValue,
    m = e.inputRef,
    g = e.placeholder,
    b = e.disabled,
    w = e.mode,
    k = e.showSearch,
    C = e.autoFocus,
    E = e.autoComplete,
    x = e.accessibilityIndex,
    _ = e.tabIndex,
    O = e.removeIcon,
    P = e.maxTagCount,
    M = e.maxTagTextLength,
    S = e.maxTagPlaceholder,
    N = void 0   == =  S ? function(e) {

        return "+ ".concat(e.length, " ...")
    } : S,
D = e.tagRender,
j = e.onToggleOpen,
T = e.onSelect,
R = e.onInputChange,
A = e.onInputPaste,
I = e.onInputKeyDown,
W = e.onInputMouseDown,
K = e.onInputCompositionStart,
L = e.onInputCompositionEnd,
F = u.useRef(null),
V = (0, l.useState)(0),
H = (0, i.default)(V, 2),
B = H[0],
U = H[1],
z = (0, l.useState)(!1),
Y = (0, i.default)(z, 2),
G = Y[0],
X = Y[1],
$ = "".concat(n, "-selection"),
q = a  ||  "tags"   == =  w ? y : "",
Q = "tags"   == =  w  ||  k  &&  (a  ||  G);

function Z(e, t, n, r) {

    return u.createElement("span", {

        className: (0, c.default)("".concat($, "-item"), (0, o.default)({
        }, "".concat($, "-item-disabled"), t))
}, u.createElement("span", {

className: "".concat($, "-item-content")
}, e), n  &&  u.createElement(d.default, {

className: "".concat($, "-item-remove"),
onMouseDown: h,
onClick: r,
customizeIcon: O
}, "×"))
}(0, v.default)((function() {

U(F.current.scrollWidth)
}), [q]);
var J = u.createElement("div", {

    className: "".concat($, "-search"),
    style: {

        width: B
    },
onFocus: function() {

    X(!0)
},
onBlur: function() {

    X(!1)
}
}, u.createElement(p.default, {

ref: m,
open: a,
prefixCls: n,
id: t,
inputElement: null,
disabled: b,
autoFocus: C,
autoComplete: E,
editable: Q,
accessibilityIndex: x,
value: q,
onKeyDown: I,
onMouseDown: W,
onChange: R,
onPaste: A,
onCompositionStart: K,
onCompositionEnd: L,
tabIndex: _,
attrs: (0, s.default)(e, !0)
}), u.createElement("span", {

ref: F,
className: "".concat($, "-search-mirror"),
"aria-hidden": !0
}, q, " ")),
ee = u.createElement(f.default, {

    prefixCls: "".concat($, "-overflow"),
    data: r,
    renderItem: function(e) {

        var t = e.disabled,
        n = e.label,
        r = e.value,
        o = !b  &&  !t,
        i = n;
        if ("number"  ==  typeof M  &&  ("string"  ==  typeof n  ||  "number"  ==  typeof n)) {

            var l = String(i);
            l.length > M  &&  (i = "".concat(l.slice(0, M), "..."))
        }
    var c = function(e) {

        e  &&  e.stopPropagation(), T(r, {

            selected: !1
        })
};
return "function"  ==  typeof D ? function(e, t, n, r, o) {

    return u.createElement("span", {

        onMouseDown: function(e) {

            h(e), j(!a)
        }
}, D({

label: t,
value: e,
disabled: n,
closable: r,
onClose: o
}))
}(r, i, t, o, c) : Z(i, t, o, c)
},
renderRest: function(e) {

    return Z("function"  ==  typeof N ? N(e) : N, !1)
},
suffix: J,
itemKey: "key",
maxCount: P
});
return u.createElement(u.Fragment, null, ee, !r.length  &&  !q  &&  u.createElement("span", {

    className: "".concat($, "-placeholder")
}, g))
}
}
