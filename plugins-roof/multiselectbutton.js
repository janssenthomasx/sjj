/**
 * Module: MultiSelectButton
 * Original ID: 176571
 * Exports: MultiSelectButton
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MultiSelectButton = void 0;
var r = a(n(304883)),
o = n(500992);
n(482386);
t.MultiSelectButton = function(e) {

    var t = e.data,
    n = e.id,
    a = t.type,
    i = t.list,
    s = t.theme,
    l = t.className,
    u = t.placement;
    return r.default.createElement("div", {

        id: n,
        className: "property-bar-multiselectbutton ".concat(l)
    }, r.default.createElement(o.MultiSelect, {

    className: "property-bar-multiselectbutton-button",
    type: a,
    list: i,
    theme: s,
    placement: u
}))
}
}
