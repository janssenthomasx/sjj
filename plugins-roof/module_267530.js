/**
 * Module: module_267530
 * Original ID: 267530
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(332541)),
i = a(n(416996)),
s = a(n(592136)),
l = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return s;
    if (o = t ? a : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (i.get  ||  i.set) ? o(s, l, i) : s[l] = e[l]);
return s
}(e, t)
}(n(304883)),
u = n(500992);
n(513849);
var c = ["className",
    "label",
    "placeholder",
    "checkboxOptions",
    "tooltip",
    "disableChange",
    "value",
    "maxLength",
    "type",
    "onBlur",
    "onFocus",
    "onChangeEnd"];
t.default = function(e) {

    var t = e.data,
    n = t.className,
    a = t.label,
    r = t.placeholder,
    d = t.checkboxOptions,
    p = t.tooltip,
    f = t.disableChange,
    g = t.value,
    h = t.maxLength,
    v = t.type,
    m = t.onBlur,
    y = t.onFocus,
    S = t.onChangeEnd,
    b = (0, s.default)(t, c),
    _ = (0, l.useState)(g),
    C = (0, i.default)(_, 2),
    k = C[0],
    P = C[1],
    w = function(e) {

        var t = e.target.value;
        P(t)
    },
M = function(e) {

    m  &&  m(e),
    S  &&  S(k)
},
x = function(e) {

    y  &&  y(e)
};
(0, l.useEffect)((function() {

    P(g)
}), [g]);
var H = l.default.createElement("div", {

    className: "propertybar-labelinput-wrapper ".concat(n)
}, d  &&  d.label  &&  l.default.createElement("div", {

className: "propertybar-labelinput-checkbox"
}, l.default.createElement(u.CheckBox, {

checked: d.checked,
onChange: function() {

    return e = "1", void(d  &&  d.onChange  &&  d.onChange(e));
    var e
},
disabled: d.disabled
}, d.label)), l.default.createElement("div", {

className: "propertybar-labelinput"
}, l.default.createElement("span", {

className: "propertybar-labelinput-label"
}, a), "textarea"   == =  v ? l.default.createElement(u.Input.TextArea, (0, o.default)({

autoSize: {

    maxRows: 3,
    minRows: 1
},
maxLength: h,
placeholder: r,
disabled: f,
className: "propertybar-labelinput-textarea",
onChange: w,
value: k,
onBlur: M,
onFocus: x
}, b)) : l.default.createElement(u.Input, (0, o.default)({
}, b, {

maxLength: h,
placeholder: r,
disabled: f,
className: "propertybar-labelinput-input",
onChange: w,
onBlur: M,
onFocus: x,
value: k
}))));
return p ? l.default.createElement(u.Tooltip, {

    placement: "top",
    title: p,
    color: "dark"
}, H) : H
}
}
