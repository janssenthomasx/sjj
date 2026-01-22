/**
 * Module: Dropdown
 * Original ID: 410791
 * Exports: Dropdown
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Dropdown = void 0;
var o = i(n(304883));
n(293623);
t.Dropdown = function(e) {

    var t = e.items;
    return o.default.createElement("div", {

        className: "dropdown-container"
    }, t.map((function(e, t) {

    return o.default.createElement("div", {

        key: t,
        className: "dropdown-item"
    }, o.default.createElement("label", {

    htmlFor: "toggle".concat(t)
}, "".concat(t + 1, ". ").concat(e.label)), o.default.createElement("div", {

className: "dropdown-arrow"
}), o.default.createElement("div", {

className: "dropdown-content"
}, o.default.createElement("p", null, e.content)))
})))
}
}
