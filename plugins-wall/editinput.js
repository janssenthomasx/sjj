/**
 * Module: EditInput
 * Original ID: 643083
 * Exports: EditInput
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EditInput = void 0;
var o = i(n(416996)),
r = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? i : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? o(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883)),
l = n(538639),
s = n(678797);
n(260431);
t.EditInput = function(e) {

    var t = e.className,
    n = void 0   == =  t ? "" : t,
    i = e.defaultValue,
    a = e.onSubmit,
    c = e.placeholder,
    u = e.enableEdit,
    d = void 0  ! ==   u  &&  u,
    p = e.isValid,
    g = void 0   == =  p ? function(e) {

        return !0
    } : p,
h = e.resetAfterSubmit,
f = void 0  ! ==   h  &&  h,
m = e.onBlur,
v = void 0   == =  m ? function() {
} : m,
y = (0, r.useState)(!0),
A = (0, o.default)(y, 2),
C = A[0],
S = A[1],
w = (0, r.useState)(!1),
_ = (0, o.default)(w, 2),
M = _[0],
b = _[1],
P = (0, r.useState)(i  ||  ""),
x = (0, o.default)(P, 2),
E = x[0],
k = x[1];
(0, r.useEffect)((function() {

    k(i)
}), [i]);
var H = function() {

    C  &&  (a(E), f  &&  k(""))
};
return r.default.createElement("div", {

    className: "opendesign-input-body ".concat(n, " ").concat(d ? "" : "disable-edit", " ").concat(M ? ""   == =  E ? "gray" : C ? "success" : "failed" : "not-focus")
}, r.default.createElement(l.Input, {

className: "edit-input",
placeholder: c  ||  "input text",
value: E,
onChange: function(e) {

    var t = e.target.value;
    k(t);
    var n = g  &&  g(t);
    S(n)
},
onPressEnter: H,
onFocus: function() {

    b(!0)
},
onBlur: function() {

    b(!1), v()
}
}), r.default.createElement("div", {

className: "icon-clear",
onClick: function() {

    k("")
}
}), r.default.createElement("div", {

className: "icon-wrapper",
onMouseDown: H
}, r.default.createElement(s.Icons, {

type: "hs_mian_gou"
})))
}
}
