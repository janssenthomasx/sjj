/**
 * Module: module_839071
 * Original ID: 839071
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(420799)),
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
n(703122);
t.default = function(e) {

    var t = e.data,
    n = t.label,
    a = t.className,
    r = t.disabled,
    u = t.onChange,
    c = (0, s.useState)(e.data.blocks),
    d = (0, i.default)(c, 2),
    p = d[0],
    f = d[1];
    return (0, s.useEffect)((function() {

        f(e.data.blocks)
    }), [e.data.blocks]),
s.default.createElement("div", {

    className: "property-bar-checkblock-wrapper ".concat(a).concat(r ? " disabled" : "")
}, s.default.createElement("span", {

className: "property-bar-label checkblock-label"
}, n), s.default.createElement("div", {

className: "property-bar-checkblock-blocks"
}, p.map((function(e, t) {

return s.default.createElement(l.Button, {

    disabled: r,
    className: "property-bar-checkblock-block ".concat(e.checked ? "selected" : ""),
    onClick: function() {

        return function(e) {

            var t = (0, o.default)(p);
            t[e].checked = !t[e].checked, f(t), u  &&  u(e, t[e].checked)
        }(t)
},
level: "forth",
type: "icon",
icon: s.default.createElement(l.IconfontView, {

    showType: e.icon,
    customStyle: {

        color: e.checked ? "#396EFE" : "#33353b"
    }
})
}, e.label)
}))))
}
}
