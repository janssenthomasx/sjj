/**
 * Module: module_304668
 * Original ID: 304668
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(33557)),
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
l = r(n(779255)),
u = r(n(25913));
t.default = function(e) {

    var t = e.inputElement,
    n = e.prefixCls,
    r = e.id,
    a = e.inputRef,
    c = e.disabled,
    s = e.autoFocus,
    f = e.autoComplete,
    d = e.accessibilityIndex,
    p = e.mode,
    v = e.open,
    h = e.values,
    y = e.placeholder,
    m = e.tabIndex,
    g = e.showSearch,
    b = e.searchValue,
    w = e.activeValue,
    k = e.maxLength,
    C = e.onInputKeyDown,
    E = e.onInputMouseDown,
    x = e.onInputChange,
    _ = e.onInputPaste,
    O = e.onInputCompositionStart,
    P = e.onInputCompositionEnd,
    M = i.useState(!1),
    S = (0, o.default)(M, 2),
    N = S[0],
    D = S[1],
    j = "combobox"   == =  p,
    T = j  ||  g,
    R = h[0],
    A = b  ||  "";
    j  &&  w  &&  !N  &&  (A = w),
    i.useEffect((function() {

        j  &&  D(!1)
    }), [j, w]);
var I = !("combobox"  ! ==   p  &&  !v)  &&  !!A,
W = !R  ||  "string"  !=  typeof R.label  &&  "number"  !=  typeof R.label ? void 0 : R.label.toString();
return i.createElement(i.Fragment, null, i.createElement("span", {

    className: "".concat(n, "-selection-search")
}, i.createElement(u.default, {

ref: a,
prefixCls: n,
id: r,
open: v,
inputElement: t,
disabled: c,
autoFocus: s,
autoComplete: f,
editable: T,
accessibilityIndex: d,
value: A,
onKeyDown: C,
onMouseDown: E,
onChange: function(e) {

    D(!0), x(e)
},
onPaste: _,
onCompositionStart: O,
onCompositionEnd: P,
tabIndex: m,
attrs: (0, l.default)(e, !0),
maxLength: j ? k : void 0
})), !j  &&  R  &&  !I  &&  i.createElement("span", {

className: "".concat(n, "-selection-item"),
title: W
}, R.label), !R  &&  !I  &&  i.createElement("span", {

className: "".concat(n, "-selection-placeholder")
}, y))
}
}
