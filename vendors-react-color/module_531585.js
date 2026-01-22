/**
 * Module: module_531585
 * Original ID: 531585
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = e.cellPrefixCls,
    n = e.generateConfig,
    r = e.rangedValue,
    l = e.hoverRangedValue,
    u = e.isInView,
    c = e.isSameCell,
    s = e.offsetCell,
    f = e.today,
    d = e.value;
    return function(e) {

        var p,
        v = s(e, -1),
        h = s(e, 1),
        y = (0, i.getValue)(r, 0),
        m = (0, i.getValue)(r, 1),
        g = (0, i.getValue)(l, 0),
        b = (0, i.getValue)(l, 1),
        w = (0, o.isInRange)(n, g, b, e);

        function k(e) {

            return c(y, e)
        }

    function C(e) {

        return c(m, e)
    }
var E = c(g, e),
x = c(b, e),
_ = (w  ||  x)  &&  (!u(v)  ||  C(v)),
O = (w  ||  E)  &&  (!u(h)  ||  k(h));
return p = {
},
(0, a.default)(p, "".concat(t, "-in-view"), u(e)),
(0, a.default)(p, "".concat(t, "-in-range"), (0, o.isInRange)(n, y, m, e)),
(0, a.default)(p, "".concat(t, "-range-start"), k(e)),
(0, a.default)(p, "".concat(t, "-range-end"), C(e)),
(0, a.default)(p, "".concat(t, "-range-start-single"), k(e)  &&  !m),
(0, a.default)(p, "".concat(t, "-range-end-single"), C(e)  &&  !y),
(0, a.default)(p, "".concat(t, "-range-start-near-hover"), k(e)  &&  (c(v, g)  ||  (0, o.isInRange)(n, g, b, v))),
(0, a.default)(p, "".concat(t, "-range-end-near-hover"), C(e)  &&  (c(h, b)  ||  (0, o.isInRange)(n, g, b, h))),
(0, a.default)(p, "".concat(t, "-range-hover"), w),
(0, a.default)(p, "".concat(t, "-range-hover-start"), E),
(0, a.default)(p, "".concat(t, "-range-hover-end"), x),
(0, a.default)(p, "".concat(t, "-range-hover-edge-start"), _),
(0, a.default)(p, "".concat(t, "-range-hover-edge-end"), O),
(0, a.default)(p, "".concat(t, "-range-hover-edge-start-near-range"), _  &&  c(v, m)),
(0, a.default)(p, "".concat(t, "-range-hover-edge-end-near-range"), O  &&  c(h, y)),
(0, a.default)(p, "".concat(t, "-today"), c(f, e)),
(0, a.default)(p, "".concat(t, "-selected"), c(d, e)),
p
}
};
var a = r(n(446170)),
o = n(458880),
i = n(465792)
}
