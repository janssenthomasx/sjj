/**
 * Module: module_856619
 * Original ID: 856619
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = r(n(1244)),
o = r(n(446170)),
i = r(n(304883));
t.default = function(e) {

    var t,
    n,
    r = e.className,
    l = e.included,
    u = e.vertical,
    c = e.style,
    s = e.length,
    f = e.offset,
    d = e.reverse;
    s < 0  &&  (d = !d, s = Math.abs(s), f = 100 - f);
    var p = u ? (t = {
    }, (0, o.default)(t, d ? "top" : "bottom", "".concat(f, "%")), (0, o.default)(t, d ? "bottom" : "top", "auto"), (0, o.default)(t, "height", "".concat(s, "%")), t) : (n = {
}, (0, o.default)(n, d ? "right" : "left", "".concat(f, "%")), (0, o.default)(n, d ? "left" : "right", "auto"), (0, o.default)(n, "width", "".concat(s, "%")), n),
v = (0, a.default)((0, a.default)({
}, c), p);
return l ? i.default.createElement("div", {

    className: r,
    style: v
}) : null
}
}
