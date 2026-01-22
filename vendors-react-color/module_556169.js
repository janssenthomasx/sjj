/**
 * Module: module_556169
 * Original ID: 556169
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
var f = 0;

function d(e) {

    return +e.replace("%", "")
}

function p(e) {

    return Array.isArray(e) ? e : [e]
}

function v(e, t, n, r) {

    var a = arguments.length > 4  &&  void 0  ! ==   arguments[4] ? arguments[4] : 0,
    o = 50 - r / 2,
    i = 0,
    l = -o,
    u = 0,
    c = -2 * o;
    switch (arguments.length > 5 ? arguments[5] : void 0) {

        case "left":
        i = -o,
        l = 0,
        u = 2 * o,
        c = 0;
        break;
        case "right":
        i = o,
        l = 0,
        u = -2 * o,
        c = 0;
        break;
        case "bottom":
        l = o,
        c = 2 * o
    }
var s = "M 50, 50 m ".concat(i, ", ").concat(l, "\n a ").concat(o, ", ").concat(o, " 0 1 1 ").concat(u, ", ").concat(-c, "\n a ").concat(o, ", ").concat(o, " 0 1 1 ").concat(-u, ", ").concat(c),
f = 2 * Math.PI * o;
return {

    pathString: s,
    pathStyle: {

        stroke: "string"  ==  typeof n ? n : void 0,
        strokeDasharray: "".concat(t / 100 * (f - a), "px ").concat(f, "px"),
        strokeDashoffset: "-".concat(a / 2 + e / 100 * (f - a), "px"),
        transition: "stroke-dashoffset .3s ease 0s, stroke-dasharray .3s ease 0s, stroke .3s, stroke-width .06s ease .3s, opacity .3s ease 0s"
    }
}
}
var h = function(e) {

    var t,
    n = e.prefixCls,
    r = e.strokeWidth,
    a = e.trailWidth,
    h = e.gapDegree,
    y = e.gapPosition,
    m = e.trailColor,
    g = e.strokeLinecap,
    b = e.style,
    w = e.className,
    k = e.strokeColor,
    C = e.percent,
    E = (0, l.default)(e, ["prefixCls", "strokeWidth", "trailWidth", "gapDegree", "gapPosition", "trailColor", "strokeLinecap", "style", "className", "strokeColor", "percent"]),
    x = u.useMemo((function() {

        return f  +=  1
    }), []),
_ = v(0, 100, m, r, h, y),
O = _.pathString,
P = _.pathStyle,
M = p(C),
S = p(k),
N = S.find((function(e) {

    return "[object Object]"   == =  Object.prototype.toString.call(e)
})),
D = (0, s.useTransitionDuration)(M),
j = (0, i.default)(D, 1)[0];
return u.createElement("svg", (0, o.default)({

    className: (0, c.default)("".concat(n, "-circle"), w),
    viewBox: "0 0 100 100",
    style: b
}, E), N  &&  u.createElement("defs", null, u.createElement("linearGradient", {

id: "".concat(n, "-gradient-").concat(x),
x1: "100%",
y1: "0%",
x2: "0%",
y2: "0%"
}, Object.keys(N).sort((function(e, t) {

return d(e) - d(t)
})).map((function(e, t) {

return u.createElement("stop", {

    key: t,
    offset: e,
    stopColor: N[e]
})
})))), u.createElement("path", {

className: "".concat(n, "-circle-trail"),
d: O,
stroke: m,
strokeLinecap: g,
strokeWidth: a  ||  r,
fillOpacity: "0",
style: P
}), (t = 0, M.map((function(e, a) {

var o = S[a]  ||  S[S.length - 1],
i = "[object Object]"   == =  Object.prototype.toString.call(o) ? "url(#".concat(n, "-gradient-").concat(x, ")") : "",
l = v(t, e, o, r, h, y);
return t  +=  e, u.createElement("path", {

    key: a,
    className: "".concat(n, "-circle-path"),
    d: l.pathString,
    stroke: i,
    strokeLinecap: g,
    strokeWidth: r,
    opacity: 0   == =  e ? 0 : 1,
    fillOpacity: "0",
    style: l.pathStyle,
    ref: j[a]
})
}))).reverse())
};
h.defaultProps = s.defaultProps,
h.displayName = "Circle";
t.default = h
}
