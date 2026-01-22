/**
 * Module: module_523592
 * Original ID: 523592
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
n(440739);
t.default = function(e) {

    var t = e.data,
    n = (t.tooltip, t.text),
    a = t.status,
    r = t.className,
    l = t.disabled,
    u = t.onClick,
    c = void 0   == =  u ? function(e) {

        return console.log(e)
    } : u,
d = (t.onStatusChange, (0, i.useState)("checked"   == =  a)),
p = (0, o.default)(d, 2),
f = p[0],
g = p[1];
(0, i.useEffect)((function() {

    g("checked"   == =  a)
}), [a]);
return i.default.createElement("div", {

    className: "property-bar-checkbox ".concat(r)
}, i.default.createElement(s.CheckBox, {

className: "property-bar-checkbox-box",
onChange: function(e) {

    g(e), c  &&  c({

        target: {

            checked: e
        }
})
},
checked: f,
disabled: l
}, n))
}
}
