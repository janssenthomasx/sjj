/**
 * Module: module_288824
 * Original ID: 288824
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getLabelInputDisabledCom = void 0;
var o = a(n(304883));
n(346395);
var i = function(e) {

    var t = e.label,
    n = e.value;
    return o.default.createElement("div", {

        className: "property-string-disabled"
    }, o.default.createElement("span", {

    className: "property-string-disabled-label"
}, t), o.default.createElement("input", {

className: "property-string-disabled-input",
type: "text",
value: n,
disabled: !0
}))
};
t.getLabelInputDisabledCom = function(e) {

    var t = e.label,
    n = e.value;
    return o.default.createElement(i, {

        label: t,
        value: n
    })
}
}
