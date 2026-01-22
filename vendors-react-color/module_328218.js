/**
 * Module: module_328218
 * Original ID: 328218
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = r(n(1244)),
o = r(n(446170)),
i = r(n(336441)),
l = r(n(304883)),
u = r(n(166861));
t.default = function(e) {

    var t = e.className,
    n = e.vertical,
    r = e.reverse,
    c = e.marks,
    s = e.included,
    f = e.upperBound,
    d = e.lowerBound,
    p = e.max,
    v = e.min,
    h = e.onClickLabel,
    y = Object.keys(c),
    m = p - v,
    g = y.map(parseFloat).sort((function(e, t) {

        return e - t
    })).map((function(e) {

    var p, y = c[e],
    g = "object"   == =  (0, i.default)(y)  &&  !l.default.isValidElement(y),
    b = g ? y.label : y;
    if (!b  &&  0  ! ==   b) return null;
    var w = !s  &&  e   == =  f  ||  s  &&  e  <=  f  &&  e  >=  d,
    k = (0, u.default)((p = {
    }, (0, o.default)(p, "".concat(t, "-text"), !0), (0, o.default)(p, "".concat(t, "-text-active"), w), p)),
C = (0, o.default)({

    marginBottom: "-50%"
}, r ? "top" : "bottom", "".concat((e - v) / m * 100, "%")),
E = (0, o.default)({

    transform: "translateX(".concat(r ? "50%" : "-50%", ")"),
    msTransform: "translateX(".concat(r ? "50%" : "-50%", ")")
}, r ? "right" : "left", "".concat((e - v) / m * 100, "%")),
x = n ? C : E,
_ = g ? (0, a.default)((0, a.default)({
}, x), y.style) : x;
return l.default.createElement("span", {

    className: k,
    style: _,
    key: e,
    onMouseDown: function(t) {

        return h(t, e)
    },
onTouchStart: function(t) {

    return h(t, e)
}
}, b)
}));
return l.default.createElement("div", {

    className: t
}, g)
}
}
