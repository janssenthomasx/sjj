/**
 * Module: module_955773
 * Original ID: 955773
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = e.onClick,
    n = void 0   == =  t ? function() {
    } : t,
i = e.className,
r = e.text,
l = (0, a.useTheme)();
return React.createElement("div", {

    className: "".concat(i  ||  "", " round-icon ").concat(l),
    onClick: n
}, React.createElement(o.Icons, {

className: "icon",
type: e.type
}), r  &&  React.createElement("span", {

className: "text"
}, r))
},
n(179709);
var o = n(500992),
a = n(806794)
}
