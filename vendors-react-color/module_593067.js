/**
 * Module: module_593067
 * Original ID: 593067
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(33557)),
l = r(n(103002)),
u = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? r : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(304883)),
c = r(n(166861)),
s = n(469756);
var f = function(e) {

    var t = e.className,
    n = e.percent,
    r = e.prefixCls,
    a = e.strokeColor,
    f = e.strokeLinecap,
    d = e.strokeWidth,
    p = e.style,
    v = e.trailColor,
    h = e.trailWidth,
    y = e.transition,
    m = (0, l.default)(e, ["className", "percent", "prefixCls", "strokeColor", "strokeLinecap", "strokeWidth", "style", "trailColor", "trailWidth", "transition"]);
    delete m.gapPosition;
    var g = Array.isArray(n) ? n : [n],
    b = Array.isArray(a) ? a : [a],
    w = (0, s.useTransitionDuration)(g),
    k = (0, i.default)(w, 1)[0],
    C = d / 2,
    E = 100 - d / 2,
    x = "M ".concat("round"   == =  f ? C : 0, ", ").concat(C, "\n L ").concat("round"   == =  f ? E : 100, ", ").concat(C),
    _ = "0 0 100 ".concat(d),
    O = 0;
    return u.createElement("svg", (0, o.default)({

        className: (0, c.default)("".concat(r, "-line"), t),
        viewBox: _,
        preserveAspectRatio: "none",
        style: p
    }, m), u.createElement("path", {

    className: "".concat(r, "-line-trail"),
    d: x,
    strokeLinecap: f,
    stroke: v,
    strokeWidth: h  ||  d,
    fillOpacity: "0"
}), g.map((function(e, t) {

var n = 1;
switch (f) {

    case "round":
    n = 1 - d / 100;
    break;
    case "square":
    n = 1 - d / 2 / 100;
    break;
    default:
    n = 1
}
var a = {

    strokeDasharray: "".concat(e * n, "px, 100px"),
    strokeDashoffset: "-".concat(O, "px"),
    transition: y  ||  "stroke-dashoffset 0.3s ease 0s, stroke-dasharray .3s ease 0s, stroke 0.3s linear"
},
o = b[t]  ||  b[b.length - 1];
return O  +=  e, u.createElement("path", {

    key: t,
    className: "".concat(r, "-line-path"),
    d: x,
    strokeLinecap: f,
    stroke: o,
    strokeWidth: d,
    fillOpacity: "0",
    ref: k[t],
    style: a
})
})))
};
f.defaultProps = s.defaultProps,
f.displayName = "Line";
t.default = f
}
