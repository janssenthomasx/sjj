/**
 * Module: module_837330
 * Original ID: 837330
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(592136)),
o = a(n(304883)),
i = a(n(614562));
n(332813);
var s = ["title"];
t.default = function(e) {

    var t = e.data,
    n = t.title,
    a = (0, r.default)(t, s);
    return o.default.createElement("div", {

        className: "property-bar-labelbutton-wrapper"
    }, o.default.createElement("span", {

    className: "property-bar-labelbutton-label"
}, n), o.default.createElement("div", {

className: "property-bar-labelbutton-button"
}, o.default.createElement(i.default, {

data: a
})))
}
}
