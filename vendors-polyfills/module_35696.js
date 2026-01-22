/**
 * Module: module_35696
 * Original ID: 35696
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(564919)),
i = r(t(446170)),
l = function(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = n ? r : t) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, n)
}(t(304883)),
c = r(t(166861)),
s = r(t(482435)),
u = r(t(783195)),
d = t(367524),
f = t(608650);
var p = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
m = function(e) {

    var n,
    t = l.useContext(d.ConfigContext),
    r = t.getPrefixCls,
    a = t.direction,
    m = e.prefixCls,
    h = e.pending,
    b = void 0   == =  h ? null : h,
    g = e.pendingDot,
    v = e.children,
    y = e.className,
    w = e.reverse,
    x = void 0  ! ==   w  &&  w,
    k = e.mode,
    O = void 0   == =  k ? "" : k,
    E = p(e, ["prefixCls", "pending", "pendingDot", "children", "className", "reverse", "mode"]),
    C = r("timeline", m),
    P = "boolean"  ==  typeof b ? null : b,
    _ = b ? l.createElement(u.default, {

        pending: !!b,
        dot: g  ||  l.createElement(s.default, null)
    }, P) : null,
M = l.Children.toArray(v);
M.push(_),
x  &&  M.reverse();
var j = function(e, n) {

    return "alternate"   == =  O ? "right"   == =  e.props.position ? "".concat(C, "-item-right") : "left"   == =  e.props.position ? "".concat(C, "-item-left") : "".concat(C, n % 2  ==  0 ? "-item-left" : "-item-right") : "left"   == =  O ? "".concat(C, "-item-left") : "right"   == =  O  ||  "right"   == =  e.props.position ? "".concat(C, "-item-right") : ""
},
S = M.filter((function(e) {

    return !!e
})),
N = l.Children.count(S),
I = "".concat(C, "-item-last"),
T = l.Children.map(S, (function(e, n) {

    var t = n   == =  N - 2 ? I : "",
    r = n   == =  N - 1 ? I : "";
    return (0, f.cloneElement)(e, {

        className: (0, c.default)([e.props.className, !x  &&  b ? t : r, j(e, n)])
    })
})),
D = M.some((function(e) {

    var n;
    return !!(null   == =  (n = null  ==  e ? void 0 : e.props)  ||  void 0   == =  n ? void 0 : n.label)
})),
R = (0, c.default)(C, (n = {
}, (0, i.default)(n, "".concat(C, "-pending"), !!b), (0, i.default)(n, "".concat(C, "-reverse"), !!x), (0, i.default)(n, "".concat(C, "-").concat(O), !!O  &&  !D), (0, i.default)(n, "".concat(C, "-label"), D), (0, i.default)(n, "".concat(C, "-rtl"), "rtl"   == =  a), n), y);
return l.createElement("ul", (0, o.default)({
}, E, {

className: R
}), T)
};
m.Item = u.default;
n.default = m
}
