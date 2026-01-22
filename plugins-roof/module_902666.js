/**
 * Module: module_902666
 * Original ID: 902666
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(304883));
n(388892);
t.default = function(e) {

    var t = e.data,
    n = t.className,
    a = void 0   == =  n ? "" : n,
    o = t.hint,
    i = void 0   == =  o ? "No Result" : o,
    s = t.src,
    l = void 0   == =  s ? "" : s;
    return r.default.createElement("div", {

        className: "noChoiceView " + a
    }, r.default.createElement("img", {

    src: l
}), r.default.createElement("div", {

className: "hintText"
}, r.default.createElement("span", null, i)))
}
}
