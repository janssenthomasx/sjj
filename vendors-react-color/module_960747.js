/**
 * Module: module_960747
 * Original ID: 960747
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = r(n(446170)),
o = r(n(1244)),
i = r(n(304883)),
l = r(n(166861)),
u = r(n(948284));
t.default = function(e) {

    var t = e.prefixCls,
    n = e.vertical,
    r = e.reverse,
    c = e.marks,
    s = e.dots,
    f = e.step,
    d = e.included,
    p = e.lowerBound,
    v = e.upperBound,
    h = e.max,
    y = e.min,
    m = e.dotStyle,
    g = e.activeDotStyle,
    b = h - y,
    w = function(e, t, n, r, a, o) {

        (0, u.default)(!n  ||  r > 0, "`Slider[step]` should be a positive number in order to make Slider[dots] work.");
        var i = Object.keys(t).map(parseFloat).sort((function(e, t) {

            return e - t
        }));
    if (n  &&  r)
    for (var l = a; l  <=  o; l  +=  r) - 1   == =  i.indexOf(l)  &&  i.push(l);
    return i
}(0, c, s, f, y, h).map((function(e) {

var u, c = "".concat(Math.abs(e - y) / b * 100, "%"),
s = !d  &&  e   == =  v  ||  d  &&  e  <=  v  &&  e  >=  p,
f = n ? (0, o.default)((0, o.default)({
}, m), {
}, (0, a.default)({
}, r ? "top" : "bottom", c)) : (0, o.default)((0, o.default)({
}, m), {
}, (0, a.default)({
}, r ? "right" : "left", c));
s  &&  (f = (0, o.default)((0, o.default)({
}, f), g));
var h = (0, l.default)((u = {
}, (0, a.default)(u, "".concat(t, "-dot"), !0), (0, a.default)(u, "".concat(t, "-dot-active"), s), (0, a.default)(u, "".concat(t, "-dot-reverse"), r), u));
return i.default.createElement("span", {

    className: h,
    style: f,
    key: e
})
}));
return i.default.createElement("div", {

    className: "".concat(t, "-step")
}, w)
}
}
