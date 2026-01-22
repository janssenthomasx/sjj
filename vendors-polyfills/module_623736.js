/**
 * Module: module_623736
 * Original ID: 623736
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function(e) {

    var n,
    t = e.dropPosition,
    r = e.dropLevelOffset,
    l = e.prefixCls,
    c = e.indent,
    s = e.direction,
    u = void 0   == =  s ? "ltr" : s,
    d = "ltr"   == =  u ? "left" : "right",
    f = "ltr"   == =  u ? "right" : "left",
    p = (n = {
    }, (0, a.default)(n, d, -r * c + i), (0, a.default)(n, f, 0), n);
switch (t) {

    case -1:
    p.top = -3;
    break;
    case 1:
    p.bottom = -3;
    break;
    default:
    p.bottom = -3,
    p[d] = c + i
}
return o.default.createElement("div", {

    style: p,
    className: "".concat(l, "-drop-indicator")
})
},
n.offset = void 0;
var a = r(t(446170)),
o = r(t(304883)),
i = n.offset = 4
}
