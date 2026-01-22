/**
 * Module: module_796884
 * Original ID: 796884
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(420799)),
o = a(n(304883)),
i = n(500992);
n(352731);
t.default = function(e) {

    var t = e.data,
    n = t.defaultKey,
    a = t.title,
    s = t.options,
    l = t.popWidth,
    u = t.className,
    c = t.tooltip,
    d = t.onFocus,
    p = t.onBlur,
    f = t.size,
    g = void 0   == =  f ? "large" : f,
    h = t.onChange,
    v = t.mode,
    m = void 0   == =  v ? "single" : v,
    y = t.hideCurrent,
    S = void 0   == =  y  ||  y,
    b = t.bindSelf,
    _ = t.disabled,
    C = t.dropdownClassName,
    k = t.onClose,
    P = t.placeholder;
    return o.default.createElement("div", {

        className: "property-bar-dropdownlist ".concat(u)
    }, a  &&  function() {

    var t = e.data.icon,
    n = !1,
    r = !1,
    s = null,
    l = "property-bar-label dropdownlist-label dropdownlist-label-".concat(g);
    if (t) {

        var u = t.type,
        c = t.iconPosition,
        d = void 0   == =  c ? "left" : c,
        p = t.iconColor;
        n = !0, r = "left"   == =  d;
        var f = {

            color: void 0   == =  p ? "#f5aea3" : p
        };
    l  +=  " dropdownlist-label__hasicon", s = o.default.createElement(i.Icons, {

        className: "property-bar-dropdownlist-title__icon",
        style: f,
        type: u
    })
}
return o.default.createElement("div", {

    className: l
}, n  &&  r  &&  s, o.default.createElement(i.SmartText, {

className: "hasicon",
placement: "right"
}, a), n  &&  !r  &&  s)
}(), c  &&  o.default.createElement(i.Tooltip, {

placement: "top",
color: "dark",
title: c
}, o.default.createElement(i.Icons, {

className: "dropdownlist-label-tooltip",
type: "hs_shuxingmianban_xiangqing"
})), o.default.createElement("div", {

className: "property-bar-comp dropdownlist-comp-".concat(g)
}, o.default.createElement(i.Select, {

placeholder: P,
disabled: _,
dropdownClassName: (C ? C + " " : "") + "dropdownlist-popdom",
mode: m,
popWidth: l,
size: g,
position: "right",
onBlur: p,
onFocus: d,
onClose: function(e) {

    k  &&  k(e)
},
onChange: function(e) {

    h  &&  h(e)
},
hideCurrent: S,
bindSelf: b,
value: n
}, s  &&  (0, r.default)(s).map((function(e) {

return function(e) {

    var t = e.icon,
    n = e.label,
    a = e.id,
    r = "dropdownlist-label-".concat(g, "__text");
    t  &&  (r  +=  "__hasicon");
    var s = o.default.createElement(o.default.Fragment, null, t  &&  o.default.createElement("img", {

        className: "dropdownlist-label-".concat(g, "__icon"),
        src: t,
        alt: ""
    }), o.default.createElement(i.SmartText, {

    placement: "right",
    className: r
}, n));
return "multiple"   == =  m  &&  (s = n), o.default.createElement(i.Option, {

    key: a,
    value: a,
    title: s
}, t  &&  o.default.createElement("img", {

className: "dropdownlist-label-".concat(g, "__icon"),
src: t,
alt: ""
}), o.default.createElement(i.SmartText, {

placement: "right",
className: r
}, n))
}(e)
})))))
}
}
