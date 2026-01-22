/**
 * Module: module_381886
 * Original ID: 381886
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
l = r(t(33557)),
c = function(e, n) {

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
s = r(t(827035)),
u = r(t(857655)),
d = r(t(493410)),
f = r(t(203495)),
p = r(t(634099)),
m = r(t(50521)),
h = r(t(480280)),
b = r(t(677065)),
g = r(t(44485)),
v = r(t(652917)),
y = r(t(166861)),
w = t(367524),
x = r(t(881315)),
k = r(t(76666)),
O = t(608650);
var E = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
C = {

    success: m.default,
    info: b.default,
    error: g.default,
    warning: h.default
},
P = {

    success: u.default,
    info: f.default,
    error: p.default,
    warning: d.default
},
_ = function(e) {

    var n,
    t = e.description,
    r = e.prefixCls,
    a = e.message,
    u = e.banner,
    d = e.className,
    f = void 0   == =  d ? "" : d,
    p = e.style,
    m = e.onMouseEnter,
    h = e.onMouseLeave,
    b = e.onClick,
    g = e.afterClose,
    k = e.showIcon,
    _ = e.closable,
    M = e.closeText,
    j = e.action,
    S = E(e, ["description", "prefixCls", "message", "banner", "className", "style", "onMouseEnter", "onMouseLeave", "onClick", "afterClose", "showIcon", "closable", "closeText", "action"]),
    N = c.useState(!1),
    I = (0, l.default)(N, 2),
    T = I[0],
    D = I[1],
    R = c.useRef(),
    z = c.useContext(w.ConfigContext),
    A = z.getPrefixCls,
    W = z.direction,
    L = A("alert", r),
    F = function(e) {

        var n;
        D(!0),
        null   == =  (n = S.onClose)  ||  void 0   == =  n  ||  n.call(S, e)
    },
B = !!M  ||  _,
U = function() {

    var e = S.type;
    return void 0  ! ==   e ? e : u ? "warning" : "info"
}(),
H = !(!u  ||  void 0  ! ==   k)  ||  k,
Y = (0, y.default)(L, "".concat(L, "-").concat(U), (n = {
}, (0, i.default)(n, "".concat(L, "-with-description"), !!t), (0, i.default)(n, "".concat(L, "-no-icon"), !H), (0, i.default)(n, "".concat(L, "-banner"), !!u), (0, i.default)(n, "".concat(L, "-rtl"), "rtl"   == =  W), n), f),
X = (0, x.default)(S);
return c.createElement(v.default, {

    visible: !T,
    motionName: "".concat(L, "-motion"),
    motionAppear: !1,
    motionEnter: !1,
    onLeaveStart: function(e) {

        return {

            maxHeight: e.offsetHeight
        }
},
onLeaveEnd: g
}, (function(e) {

var n, r, l = e.className,
u = e.style;
return c.createElement("div", (0, o.default)({

    ref: R,
    "data-show": !T,
    className: (0, y.default)(Y, l),
    style: (0, o.default)((0, o.default)({
    }, p), u),
onMouseEnter: m,
onMouseLeave: h,
onClick: b,
role: "alert"
}, X), H ? (n = S.icon, r = (t ? P : C)[U]  ||  null, n ? (0, O.replaceElement)(n, c.createElement("span", {

className: "".concat(L, "-icon")
}, n), (function() {

return {

    className: (0, y.default)("".concat(L, "-icon"), (0, i.default)({
    }, n.props.className, n.props.className))
}
})) : c.createElement(r, {

className: "".concat(L, "-icon")
})) : null, c.createElement("div", {

className: "".concat(L, "-content")
}, c.createElement("div", {

className: "".concat(L, "-message")
}, a), c.createElement("div", {

className: "".concat(L, "-description")
}, t)), j ? c.createElement("div", {

className: "".concat(L, "-action")
}, j) : null, B ? c.createElement("button", {

type: "button",
onClick: F,
className: "".concat(L, "-close-icon"),
tabIndex: 0
}, M ? c.createElement("span", {

className: "".concat(L, "-close-text")
}, M) : c.createElement(s.default, null)) : null)
}))
};
_.ErrorBoundary = k.default;
n.default = _
}
