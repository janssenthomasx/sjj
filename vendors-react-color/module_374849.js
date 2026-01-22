/**
 * Module: module_374849
 * Original ID: 374849
 */

(e, t, n) => {

    var r = n(283673),
    a = n(836596);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(332541)),
i = r(n(254694)),
l = r(n(416996)),
u = r(n(592136)),
c = a(n(304883)),
s = r(n(76041)),
f = r(n(743381)),
d = r(n(757219)),
p = r(n(63953)),
v = ["visible",
    "mobile"],
h = c.forwardRef((function(e, t) {

    var n = e.visible,
    r = e.mobile,
    a = (0, u.default)(e, v),
    h = (0, c.useState)(n),
    y = (0, l.default)(h, 2),
    m = y[0],
    g = y[1],
    b = (0, c.useState)(!1),
    w = (0, l.default)(b, 2),
    k = w[0],
    C = w[1],
    E = (0, i.default)((0, i.default)({
    }, a), {
}, {

visible: m
});
(0, c.useEffect)((function() {

    g(n), n  &&  r  &&  C((0, s.default)())
}), [n, r]);
var x = k ? c.createElement(p.default, (0, o.default)({
}, E, {

mobile: r,
ref: t
})) : c.createElement(d.default, (0, o.default)({
}, E, {

ref: t
}));
return c.createElement("div", null, c.createElement(f.default, E), x)
}));
h.displayName = "Popup";
var y = h;
t.default = y
}
