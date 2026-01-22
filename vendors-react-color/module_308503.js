/**
 * Module: module_308503
 * Original ID: 308503
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(446170)),
i = r(n(33557)),
l = v(n(304883)),
u = l,
c = r(n(166861)),
s = r(n(730722)),
f = v(n(419382)),
d = r(n(541816)),
p = r(n(607189));

function v(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return (v = function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o, i, l = {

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
})(e, t)
}

function h(e, t) {

    var n = e.prefixCls,
    r = e.id,
    a = e.tabs,
    v = e.locale,
    h = e.mobile,
    y = e.moreIcon,
    m = void 0   == =  y ? "More" : y,
    g = e.moreTransitionName,
    b = e.style,
    w = e.className,
    k = e.editable,
    C = e.tabBarGutter,
    E = e.rtl,
    x = e.onTabClick,
    _ = (0, l.useState)(!1),
    O = (0, i.default)(_, 2),
    P = O[0],
    M = O[1],
    S = (0, l.useState)(null),
    N = (0, i.default)(S, 2),
    D = N[0],
    j = N[1],
    T = "".concat(r, "-more-popup"),
    R = "".concat(n, "-dropdown"),
    A = null  ! ==   D ? "".concat(T, "-").concat(D) : null,
    I = null  ==  v ? void 0 : v.dropdownAriaLabel,
    W = u.createElement(f.default, {

        onClick: function(e) {

            var t = e.key,
            n = e.domEvent;
            x(t, n), M(!1)
        },
    id: T,
    tabIndex: -1,
    role: "listbox",
    "aria-activedescendant": A,
    selectedKeys: [D],
    "aria-label": void 0  ! ==   I ? I : "expanded dropdown"
}, a.map((function(e) {

return u.createElement(f.MenuItem, {

    key: e.key,
    id: "".concat(T, "-").concat(e.key),
    role: "option",
    "aria-controls": r  &&  "".concat(r, "-panel-").concat(e.key),
    disabled: e.disabled
}, e.tab)
})));

function K(e) {

    for (var t = a.filter((function(e) {

        return !e.disabled
    })), n = t.findIndex((function(e) {

    return e.key   == =  D
}))  ||  0, r = t.length, o = 0; o < r; o  +=  1) {

var i = t[n = (n + e + r) % r];
if (!i.disabled) return void j(i.key)
}
}(0, l.useEffect)((function() {

var e = document.getElementById(A);
e  &&  e.scrollIntoView  &&  e.scrollIntoView(!1)
}), [D]),
(0, l.useEffect)((function() {

    P  ||  j(null)
}), [P]);
var L = (0, o.default)({
}, E ? "marginLeft" : "marginRight", C);
a.length  ||  (L.visibility = "hidden", L.order = 1);
var F = (0, c.default)((0, o.default)({
}, "".concat(R, "-rtl"), E)),
V = h ? null : u.createElement(d.default, {

    prefixCls: R,
    overlay: W,
    trigger: ["hover"],
    visible: P,
    transitionName: g,
    onVisibleChange: M,
    overlayClassName: F,
    mouseEnterDelay: .1,
    mouseLeaveDelay: .1
}, u.createElement("button", {

type: "button",
className: "".concat(n, "-nav-more"),
style: L,
tabIndex: -1,
"aria-hidden": "true",
"aria-haspopup": "listbox",
"aria-controls": T,
id: "".concat(r, "-more"),
"aria-expanded": P,
onKeyDown: function(e) {

    var t = e.which;
    if (P) switch (t) {

        case s.default.UP:
        K(-1), e.preventDefault();
        break;
        case s.default.DOWN:
        K(1), e.preventDefault();
        break;
        case s.default.ESC:
        M(!1);
        break;
        case s.default.SPACE:
        case s.default.ENTER:
        null  ! ==   D  &&  x(D, e)
    } else [s.default.DOWN, s.default.SPACE, s.default.ENTER].includes(t)  &&  (M(!0), e.preventDefault())
}
}, m));
return u.createElement("div", {

    className: (0, c.default)("".concat(n, "-nav-operations"), w),
    style: b,
    ref: t
}, V, u.createElement(p.default, {

prefixCls: n,
locale: v,
editable: k
}))
}
t.default = u.forwardRef(h)
}
