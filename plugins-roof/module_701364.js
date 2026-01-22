/**
 * Module: module_701364
 * Original ID: 701364
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(332541)),
o = a(n(592136)),
i = a(n(304883)),
s = n(500992),
l = n(678797);
n(320407);
var u = ["label",
    "className",
    "disabled",
    "icon"];
t.default = function(e) {

    var t,
    n,
    a = e.data,
    c = e.id,
    d = a.label,
    p = a.className,
    f = a.disabled,
    g = void 0  ! ==   f  &&  f,
    h = a.icon,
    v = (0, o.default)(a, u),
    m = null  ! ==   (t = null  ==  h ? void 0 : h.type)  &&  void 0  ! ==   t ? t : "hs_shuxingmianban_xiangqing",
    y = null  ! ==   (n = null  ==  h ? void 0 : h.tooltip)  &&  void 0  ! ==   n ? n : "";
    return i.default.createElement("div", {

        id: c,
        className: "property-bar-switch ".concat(p).concat(g ? " disabled" : "")
    }, i.default.createElement("div", {

    className: "property-bar-label switch-label"
}, d  &&  i.default.createElement(s.SmartText, {

className: "property-bar-label-text"
}, d), h  &&  i.default.createElement(s.Tooltip, {

placement: "top",
title: i.default.createElement("div", {

    className: "property-bar-switch-label-tooltip"
}, y),
color: "dark"
}, i.default.createElement(l.Icons, {

className: "property-bar-label-icon",
type: m
}))), i.default.createElement("div", {

className: "property-bar-switch-button"
}, i.default.createElement(s.Switch, (0, r.default)({
}, v, {

disabled: g
}))))
}
}
