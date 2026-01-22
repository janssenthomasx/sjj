/**
 * Module: RemindContent
 * Original ID: 516628
 * Exports: RemindContent
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RemindContent = function(e) {

    var t,
    n = e.type,
    i = e.data,
    r = null   == =  (t = o.contentConfig[n])  ||  void 0   == =  t ? void 0 : t.Component;
    if (!r) return null;
    var l = (0, a.useTheme)();
    return React.createElement("div", {

        className: "remind-content-wrapper ".concat(l)
    }, React.createElement(r, {

    type: n,
    data: i
}))
},
n(484670);
var o = n(685904),
a = n(806794)
}
