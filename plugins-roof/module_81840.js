/**
 * Module: module_81840
 * Original ID: 81840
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
}(n(304883));
n(97330);
var s = n(500992);
t.default = function(e) {

    var t = e.data,
    n = t.rows,
    a = void 0   == =  n ? 3 : n,
    r = t.onClick,
    l = t.buttons,
    u = t.className,
    c = t.activedType,
    d = (0, i.useState)(c),
    p = (0, o.default)(d, 2),
    f = p[0],
    g = p[1];
    (0, i.useEffect)((function() {

        t.activedType  ! ==   f  &&  g(c)
    }), [t]);
var h = function(e) {

    var t = e.type;
    g(t),
    r  &&  r(e)
};
return i.default.createElement("div", {

    className: "property-bar-labelbuttons ".concat(u)
}, null  ==  l ? void 0 : l.map((function(e, t) {

return function(e, t) {

    var n = e.icon,
    r = e.tooltip,
    o = e.type,
    l = e.activeIcon,
    u = "property-bar-labelbuttons-item property-bar-labelbuttons-item__".concat(a),
    c = n;
    return f   == =  o  &&  (u  +=  " property-bar-labelbuttons-item-active", c = l), r ? i.default.createElement(s.Tooltip, {

        placement: "top",
        color: "dark",
        title: r
    }, i.default.createElement("div", {

    className: u,
    onClick: function() {

        return h(e)
    }
}, i.default.createElement(s.IconfontView, {

customClass: "property-bar-labelbuttons-item-icon",
showType: c,
customStyle: {

    fontSize: "35px"
}
}))) : i.default.createElement("div", {

className: u,
onClick: function() {

    return h(e)
}
}, i.default.createElement(s.IconfontView, {

customClass: "property-bar-labelbuttons-item-icon",
showType: c,
customStyle: {

    fontSize: "35px"
}
}))
}(e)
})))
}
}
