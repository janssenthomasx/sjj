/**
 * Module: module_582924
 * Original ID: 582924
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(194243)),
i = a(n(416996)),
s = function(e, t) {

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
l = n(500992);
n(294679);
t.default = function(e) {

    var t = e.data,
    n = t.value,
    a = t.classname,
    r = (t.tooltip, t.format),
    u = void 0   == =  r ? 16 : r,
    c = t.label,
    d = t.labelType,
    p = t.status,
    f = t.disabled,
    g = t.presetColors,
    h = t.onClose,
    v = t.onValueChange,
    m = t.onStatusChange,
    y = (0, s.useState)("checked"   == =  p),
    S = (0, i.default)(y, 2),
    b = S[0],
    _ = S[1];
    (0, s.useEffect)((function() {

        return h  &&  h
    }), []),
(0, s.useEffect)((function() {

    _("checked"   == =  p)
}), [p]);
var C = a,
k = function(e) {

    if ((e  ||  0   == =  e)  &&  "object"  ! ==   (0, o.default)(e)) {

        var t = e.toString(16);
        return t = "#".concat(new Array(Math.abs(6 - t.length + 1)).join("0")).concat(t)
    }
};
"switch"   == =  d  &&  (C  +=  " property-bar-colorpicker__switch");
var P;
return s.default.createElement("div", {

    className: "property-bar-colorpicker ".concat(C)
}, c ? s.default.createElement(l.SmartText, {

className: "property-bar-label switch-label"
}, c) : s.default.createElement("div", null), "switch"   == =  d  &&  s.default.createElement("div", {

className: "property-bar-switch-button"
}, s.default.createElement(l.Switch, {

disabled: f,
checked: b,
onChange: function(e) {

    _(e), m  &&  m(e)
}
})), s.default.createElement(l.Select, {

value: (P = n, P  ||  (P = 0), P.toString().match("#") ? parseInt(P.split("#")[1], 16) : k(P)),
size: "middle",
onChange: function(e) {

    var t = e;
    16   == =  u  &&  (t = parseInt(e.split("#")[1], 16)), v  &&  v(t)
},
position: "right",
mode: "color",
presetColors: g
}))
}
}
