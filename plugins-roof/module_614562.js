/**
 * Module: module_614562
 * Original ID: 614562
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
n(591826);
t.default = function(e) {

    var t = e.data,
    n = t.level,
    a = t.type,
    r = void 0   == =  a ? "normal" : a,
    l = t.label,
    u = t.icon,
    c = t.className,
    d = t.text,
    p = t.hoverColor,
    f = t.disabled,
    g = void 0  ! ==   f  &&  f,
    h = t.labelPosition,
    v = t.onClick,
    m = t.getBenefitAmount,
    y = t.showMarketModal,
    S = (0, i.useState)(!1),
    b = (0, o.default)(S, 2),
    _ = b[0],
    C = b[1],
    k = (0, i.useMemo)((function() {

        return "icon"   == =  r ? "left"   == =  h ? i.default.createElement(i.default.Fragment, null, l, i.default.createElement(s.IconfontView, {

            customClass: "property-bar-button__icon",
            customStyle: _ ? {

                color: p
            } : {
        },
    showType: u
})) : "right"   == =  h ? i.default.createElement(i.default.Fragment, null, i.default.createElement(s.IconfontView, {

customClass: "property-bar-button__icon",
customStyle: _ ? {

    color: p
} : {
},
showType: u
}), l) : i.default.createElement(i.default.Fragment, null, i.default.createElement(s.IconfontView, {

customClass: "property-bar-button__icon",
customStyle: _ ? {

    color: p
} : {
},
showType: u
})) : d
}), [d, l, r, _]),
P = null  ==  m ? void 0 : m(),
w = function(e) {

    null  ==  y  ||  y(),
    e.stopPropagation()
};
return i.default.createElement("div", {

    className: "property-bar-button ".concat(c, " ").concat(P  >=  0 ? "show-vip-icon" : "")
}, i.default.createElement(s.Button, {

disabled: g,
onMouseEnter: function(e) {

    return C(!0)
},
onMouseLeave: function(e) {

    return C(!1)
},
onClick: function(e) {

    return v(e)
},
level: n,
type: r
}, i.default.createElement(s.SmartText, null, k), void 0   == =  P ? null : P > 0 ? i.default.createElement("span", {

className: "freeTrialItem",
onClick: w
}, P, " ", ResourceManager.getString("plugin_structure_free_trial")) : 0   == =  P ? i.default.createElement("span", {

className: "vipIcon",
onClick: w
}, i.default.createElement("img", {

src: "https://img.alicdn.com/imgextra/i1/O1CN01WLxnTI1iQSY9ncMiX_!!6000000004407-2-tps-44-36.png"
})) : null))
}
}
