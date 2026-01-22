/**
 * Module: module_203935
 * Original ID: 203935
 */

(e, t, r) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.toMsFilter = function(e, t) {

    var r = new n.TinyColor(e),
    o = "#" + (0, a.rgbaToArgbHex)(r.r, r.g, r.b, r.a),
    u = o,
    i = r.gradientType ? "GradientType = 1, " : "";
    if (t) {

        var l = new n.TinyColor(t);
        u = "#" + (0, a.rgbaToArgbHex)(l.r, l.g, l.b, l.a)
    }
return "progid:DXImageTransform.Microsoft.gradient(".concat(i, "startColorstr=").concat(o, ", endColorstr=").concat(u, ")")
};
var a = r(266874),
n = r(710308)
}
