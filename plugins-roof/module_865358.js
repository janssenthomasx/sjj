/**
 * Module: module_865358
 * Original ID: 865358
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(416996)),
i = function(e, t) {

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
s = n(500992);
n(585966);
t.default = function(e) {

    var t = e.data,
    n = t.defaultKey,
    a = t.items,
    r = t.className,
    l = t.onChange,
    u = t.unit,
    c = t.tooltip,
    d = t.precisionDigits,
    p = r,
    f = (0, i.useState)(!1),
    g = (0, o.default)(f, 2),
    h = g[0],
    v = g[1];
    u  &&  !h  &&  (p  +=  " property-bar-dropdownnumber-unit");
    var m = function(e) {

        var t = "dropdownnumber-label__text";
        return i.default.createElement(s.Option, {

            key: e,
            value: e,
            title: i.default.createElement(s.SmartText, {

                className: t
            }, HSApp.Util.UnitFormater.toLengthDisplayString(e, u, d))
    }, i.default.createElement(s.SmartText, {

    className: t
}, e))
},
y = function(e) {

    l  &&  l(e)
};
return i.default.createElement("div", {

    className: "property-bar-dropdownnumber ".concat(p),
    onMouseOverCapture: function() {

        v(!0)
    },
onMouseOutCapture: function() {

    v(!1)
}
}, c ? i.default.createElement(s.Tooltip, {

placement: "top",
color: "dark",
title: c
}, i.default.createElement("div", null, i.default.createElement(s.Select, {

dropdownClassName: "dropdownnumber-popdom",
size: "small",
position: "right",
onChange: y,
hideCurrent: !0,
value: n
}, a  &&  a.map((function(e) {

return m(e)
}))))) : i.default.createElement(s.Select, {

dropdownClassName: "dropdownnumber-popdom",
size: "small",
position: "right",
onChange: y,
hideCurrent: !0,
bindSelf: !0,
value: n
}, a  &&  a.map((function(e) {

return m(e)
}))), !h  &&  u  &&  i.default.createElement("div", {

className: "property-bar-dropdownnumber-unit"
}, u))
}
}
