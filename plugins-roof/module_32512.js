/**
 * Module: module_32512
 * Original ID: 32512
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(304883)),
o = n(500992);
n(953409);
t.default = function(e) {

    var t = e.data,
    n = t.title,
    a = t.className,
    i = t.options,
    s = t.tooltip,
    l = t.editable,
    u = t.suffix,
    c = t.defaultValue,
    d = t.validOptions,
    p = t.disabled,
    f = t.onChange;
    return r.default.createElement("div", {

        className: "property-bar-dropdowninput ".concat(a)
    }, n  &&  r.default.createElement(o.SmartText, {

    placement: "right",
    className: "property-bar-label dropdowninput-label"
}, n), s  &&  r.default.createElement(o.Tooltip, {

placement: "top",
color: "dark",
title: r.default.createElement("div", {

    className: "property-bar-dropdowninpu-label-tooltip"
}, s)
}, r.default.createElement(o.Icons, {

className: "dropdowninput-tooltip",
type: "hs_shuxingmianban_xiangqing"
})), r.default.createElement("div", {

className: "property-bar-comp dropdowninput-comp"
}, r.default.createElement(o.Select, {

defaultValue: c,
suffix: u,
onChange: f,
editable: l,
hideCurrent: !0,
disabled: p,
validOptions: d ? {

    checkValid: function(e) {

        var t = Number(e);
        return !isNaN(t)  &&  d.checkValid(t)
    },
valid: d.valid,
errorTip: d.errorTip
} : void 0
}, i.map((function(e) {

return r.default.createElement(o.Option, {

    key: e.id,
    value: e.id,
    title: e.title
}, e.title)
})))))
}
}
