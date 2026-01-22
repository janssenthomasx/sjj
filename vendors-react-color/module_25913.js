/**
 * Module: module_25913
 * Original ID: 25913
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(1244)),
i = function(e, t) {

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
l = r(n(166861)),
u = n(703701);
var c = function(e, t) {

    var n,
    r,
    a = e.prefixCls,
    c = e.id,
    s = e.inputElement,
    f = e.disabled,
    d = e.tabIndex,
    p = e.autoFocus,
    v = e.autoComplete,
    h = e.editable,
    y = e.accessibilityIndex,
    m = e.value,
    g = e.maxLength,
    b = e.onKeyDown,
    w = e.onMouseDown,
    k = e.onChange,
    C = e.onPaste,
    E = e.onCompositionStart,
    x = e.onCompositionEnd,
    _ = e.open,
    O = e.attrs,
    P = s  ||  i.createElement("input", null),
    M = P,
    S = M.ref,
    N = M.props,
    D = N.onKeyDown,
    j = N.onChange,
    T = N.onMouseDown,
    R = N.onCompositionStart,
    A = N.onCompositionEnd,
    I = N.style;
    return P = i.cloneElement(P, (0, o.default)((0, o.default)({

        id: c,
        ref: (0, u.composeRef)(t, S),
        disabled: f,
        tabIndex: d,
        autoComplete: v  ||  "off",
        type: "search",
        autoFocus: p,
        className: (0, l.default)("".concat(a, "-selection-search-input"), null   == =  (n = P)  ||  void 0   == =  n  ||  null   == =  (r = n.props)  ||  void 0   == =  r ? void 0 : r.className),
        style: (0, o.default)((0, o.default)({
        }, I), {
    }, {

    opacity: h ? null : 0
}),
role: "combobox",
"aria-expanded": _,
"aria-haspopup": "listbox",
"aria-owns": "".concat(c, "_list"),
"aria-autocomplete": "list",
"aria-controls": "".concat(c, "_list"),
"aria-activedescendant": "".concat(c, "_list_").concat(y)
}, O), {
}, {

value: h ? m : "",
maxLength: g,
readOnly: !h,
unselectable: h ? null : "on",
onKeyDown: function(e) {

    b(e), D  &&  D(e)
},
onMouseDown: function(e) {

    w(e), T  &&  T(e)
},
onChange: function(e) {

    k(e), j  &&  j(e)
},
onCompositionStart: function(e) {

    E(e), R  &&  R(e)
},
onCompositionEnd: function(e) {

    x(e), A  &&  A(e)
},
onPaste: C
}))
},
s = i.forwardRef(c);
s.displayName = "Input";
t.default = s
}
