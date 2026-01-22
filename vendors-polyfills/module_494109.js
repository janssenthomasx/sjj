/**
 * Module: module_494109
 * Original ID: 494109
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = n.SiderContext = void 0;
var o = r(t(446170)),
i = r(t(564919)),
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
s = c,
u = r(t(166861)),
d = r(t(606595)),
f = r(t(705113)),
p = r(t(773105)),
m = r(t(896806)),
h = t(952198),
b = t(367524),
g = r(t(936566));
var v,
y = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
w = {

    xs: "479.98px",
    sm: "575.98px",
    md: "767.98px",
    lg: "991.98px",
    xl: "1199.98px",
    xxl: "1599.98px"
},
x = n.SiderContext = s.createContext({
}),
k = (v = 0, function() {

    return v  +=  1, "".concat(arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "").concat(v)
});
n.default = function(e) {

    var n = e.prefixCls,
    t = e.className,
    r = e.trigger,
    a = e.children,
    v = e.defaultCollapsed,
    O = void 0  ! ==   v  &&  v,
    E = e.theme,
    C = void 0   == =  E ? "dark" : E,
    P = e.style,
    _ = void 0   == =  P ? {
    } : P,
M = e.collapsible,
j = void 0  ! ==   M  &&  M,
S = e.reverseArrow,
N = void 0  ! ==   S  &&  S,
I = e.width,
T = void 0   == =  I ? 200 : I,
D = e.collapsedWidth,
R = void 0   == =  D ? 80 : D,
z = e.zeroWidthTriggerStyle,
A = e.breakpoint,
W = e.onCollapse,
L = e.onBreakpoint,
F = y(e, ["prefixCls", "className", "trigger", "children", "defaultCollapsed", "theme", "style", "collapsible", "reverseArrow", "width", "collapsedWidth", "zeroWidthTriggerStyle", "breakpoint", "onCollapse", "onBreakpoint"]),
B = (0, c.useContext)(h.LayoutContext).siderHook,
U = (0, c.useState)("collapsed" in F ? F.collapsed : O),
H = (0, l.default)(U, 2),
Y = H[0],
X = H[1],
q = (0, c.useState)(!1),
V = (0, l.default)(q, 2),
K = V[0],
$ = V[1];
(0, c.useEffect)((function() {

    "collapsed" in F  &&  X(F.collapsed)
}), [F.collapsed]);
var Z = function(e, n) {

    "collapsed" in F  ||  X(e),
    W  &&  W(e, n)
},
G = (0, c.useRef)();
G.current = function(e) {

    $(e.matches),
    L  &&  L(e.matches),
    Y  ! ==   e.matches  &&  Z(e.matches, "responsive")
},
(0, c.useEffect)((function() {

    function e(e) {

        return G.current(e)
    }
var n;
if ("undefined"  !=  typeof window) {

    var t = window.matchMedia;
    if (t  &&  A  &&  A in w) {

        n = t("(max-width: ".concat(w[A], ")"));
        try {

            n.addEventListener("change", e)
        } catch (t) {

        n.addListener(e)
    }
e(n)
}
}
return function() {

    try {

        null  ==  n  ||  n.removeEventListener("change", e)
    } catch (t) {

    null  ==  n  ||  n.removeListener(e)
}
}
}), []),
(0, c.useEffect)((function() {

    var e = k("ant-sider-");
    return B.addSider(e),
    function() {

        return B.removeSider(e)
    }
}), []);
var J,
Q,
ee,
ne,
te,
re,
ae,
oe,
ie,
le,
ce = function() {

    Z(!Y, "clickTrigger")
},
se = (0, c.useContext)(b.ConfigContext).getPrefixCls;
return s.createElement(x.Provider, {

    value: {

        siderCollapsed: Y,
        collapsedWidth: R
    }
}, (Q = se("layout-sider", n), ee = (0, d.default)(F, ["collapsed"]), ne = Y ? R : T, te = (0, g.default)(ne) ? "".concat(ne, "px") : String(ne), re = 0   == =  parseFloat(String(R  ||  0)) ? s.createElement("span", {

onClick: ce,
className: (0, u.default)("".concat(Q, "-zero-width-trigger"), "".concat(Q, "-zero-width-trigger-").concat(N ? "right" : "left")),
style: z
}, r  ||  s.createElement(f.default, null)) : null, ae = {

expanded: N ? s.createElement(p.default, null) : s.createElement(m.default, null),
collapsed: N ? s.createElement(m.default, null) : s.createElement(p.default, null)
}[Y ? "collapsed" : "expanded"], oe = null  ! ==   r ? re  ||  s.createElement("div", {

className: "".concat(Q, "-trigger"),
onClick: ce,
style: {

    width: te
}
}, r  ||  ae) : null, ie = (0, i.default)((0, i.default)({
}, _), {

flex: "0 0 ".concat(te),
maxWidth: te,
minWidth: te,
width: te
}), le = (0, u.default)(Q, "".concat(Q, "-").concat(C), (J = {
}, (0, o.default)(J, "".concat(Q, "-collapsed"), !!Y), (0, o.default)(J, "".concat(Q, "-has-trigger"), j  &&  null  ! ==   r  &&  !re), (0, o.default)(J, "".concat(Q, "-below"), !!K), (0, o.default)(J, "".concat(Q, "-zero-width"), 0   == =  parseFloat(te)), J), t), s.createElement("aside", (0, i.default)({

className: le
}, ee, {

style: ie
}), s.createElement("div", {

className: "".concat(Q, "-children")
}, a), j  ||  K  &&  re ? oe : null)))
}
}
