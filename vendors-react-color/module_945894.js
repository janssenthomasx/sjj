/**
 * Module: module_945894
 * Original ID: 945894
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(446170)),
l = r(n(34197)),
u = r(n(1244)),
c = r(n(33557)),
s = _(n(304883)),
f = s,
d = r(n(166861)),
p = r(n(967297)),
v = r(n(922411)),
h = _(n(523224)),
y = r(n(23557)),
m = r(n(421921)),
g = r(n(237854)),
b = r(n(308503)),
w = r(n(954151)),
k = r(n(28327)),
C = r(n(484307)),
E = r(n(607189)),
x = r(n(82617));

function _(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return (_ = function(e, t) {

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
var O = function(e) {

    var t,
    n = e.position,
    r = e.prefixCls,
    a = e.extra;
    if (!a) return null;
    var o = a;
    return "right"   == =  n  &&  (t = o.right  ||  !o.left  &&  o  ||  null),
    "left"   == =  n  &&  (t = o.left  ||  null),
    t ? f.createElement("div", {

        className: "".concat(r, "-extra-content")
    }, t) : null
};

function P(e, t) {

    var n,
    r = f.useContext(w.default),
    a = r.prefixCls,
    _ = r.tabs,
    P = e.className,
    M = e.style,
    S = e.id,
    N = e.animated,
    D = e.activeKey,
    j = e.rtl,
    T = e.extra,
    R = e.editable,
    A = e.locale,
    I = e.tabPosition,
    W = e.tabBarGutter,
    K = e.children,
    L = e.onTabClick,
    F = e.onTabScroll,
    V = (0, s.useRef)(),
    H = (0, s.useRef)(),
    B = (0, s.useRef)(),
    U = (0, s.useRef)(),
    z = (0, C.default)(),
    Y = (0, c.default)(z, 2),
    G = Y[0],
    X = Y[1],
    $ = "top"   == =  I  ||  "bottom"   == =  I,
    q = (0, x.default)(0, (function(e, t) {

        $  &&  F  &&  F({

            direction: e > t ? "left" : "right"
        })
})),
Q = (0, c.default)(q, 2),
Z = Q[0],
J = Q[1],
ee = (0, x.default)(0, (function(e, t) {

    !$  &&  F  &&  F({

        direction: e > t ? "top" : "bottom"
    })
})),
te = (0, c.default)(ee, 2),
ne = te[0],
re = te[1],
ae = (0, s.useState)(0),
oe = (0, c.default)(ae, 2),
ie = oe[0],
le = oe[1],
ue = (0, s.useState)(0),
ce = (0, c.default)(ue, 2),
se = ce[0],
fe = ce[1],
de = (0, s.useState)(0),
pe = (0, c.default)(de, 2),
ve = pe[0],
he = pe[1],
ye = (0, s.useState)(0),
me = (0, c.default)(ye, 2),
ge = me[0],
be = me[1],
we = (0, s.useState)(null),
ke = (0, c.default)(we, 2),
Ce = ke[0],
Ee = ke[1],
xe = (0, s.useState)(null),
_e = (0, c.default)(xe, 2),
Oe = _e[0],
Pe = _e[1],
Me = (0, s.useState)(0),
Se = (0, c.default)(Me, 2),
Ne = Se[0],
De = Se[1],
je = (0, s.useState)(0),
Te = (0, c.default)(je, 2),
Re = Te[0],
Ae = Te[1],
Ie = (0, h.useRafState)(new Map),
We = (0, c.default)(Ie, 2),
Ke = We[0],
Le = We[1],
Fe = (0, m.default)(_, Ke, ie),
Ve = "".concat(a, "-nav-operations-hidden"),
He = 0,
Be = 0;

function Ue(e) {

    return e < He ? He : e > Be ? Be : e
}
$ ? j ? (He = 0, Be = Math.max(0, ie - Ce)) : (He = Math.min(0, Ce - ie), Be = 0) : (He = Math.min(0, Oe - se), Be = 0);
var ze = (0, s.useRef)(),
Ye = (0, s.useState)(),
Ge = (0, c.default)(Ye, 2),
Xe = Ge[0],
$e = Ge[1];

function qe() {

    $e(Date.now())
}

function Qe() {

    window.clearTimeout(ze.current)
}

function Ze() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : D,
    t = Fe.get(e)  ||  {

        width: 0,
        height: 0,
        left: 0,
        right: 0,
        top: 0
    };
if ($) {

    var n = Z;
    j ? t.right < Z ? n = t.right : t.right + t.width > Z + Ce  &&  (n = t.right + t.width - Ce) : t.left < -Z ? n = -t.left : t.left + t.width > -Z + Ce  &&  (n = -(t.left + t.width - Ce)),
    re(0),
    J(Ue(n))
} else {

var r = ne;
t.top < -ne ? r = -t.top : t.top + t.height > -ne + Oe  &&  (r = -(t.top + t.height - Oe)),
J(0),
re(Ue(r))
}
}(0, k.default)(V, (function(e, t) {

function n(e, t) {

    e((function(e) {

        return Ue(e + t)
    }))
}
if ($) {

    if (Ce  >=  ie) return !1;
    n(J, e)
} else {

if (Oe  >=  se) return !1;
n(re, t)
}
return Qe(), qe(), !0
})),
(0, s.useEffect)((function() {

    return Qe(), Xe  &&  (ze.current = window.setTimeout((function() {

        $e(0)
    }), 100)), Qe
}), [Xe]);
var Je = (0, g.default)(Fe, {

    width: Ce,
    height: Oe,
    left: Z,
    top: ne
}, {

width: ve,
height: ge
}, {

width: Ne,
height: Re
}, (0, u.default)((0, u.default)({
}, e), {
}, {

tabs: _
})),
et = (0, c.default)(Je, 2),
tt = et[0],
nt = et[1],
rt = _.map((function(e) {

    var t = e.key;
    return f.createElement(y.default, {

        id: S,
        prefixCls: a,
        key: t,
        rtl: j,
        tab: e,
        closable: e.closable,
        editable: R,
        active: t   == =  D,
        tabPosition: I,
        tabBarGutter: W,
        renderWrapper: K,
        removeAriaLabel: null  ==  A ? void 0 : A.removeAriaLabel,
        ref: G(t),
        onClick: function(e) {

            L(t, e)
        },
    onRemove: function() {

        X(t)
    },
onFocus: function() {

    Ze(t), qe(), j  ||  (V.current.scrollLeft = 0), V.current.scrollTop = 0
}
})
})),
at = (0, h.default)((function() {

    var e, t, n, r, a, o, i, l, u, c = (null   == =  (e = V.current)  ||  void 0   == =  e ? void 0 : e.offsetWidth)  ||  0,
    s = (null   == =  (t = V.current)  ||  void 0   == =  t ? void 0 : t.offsetHeight)  ||  0,
    f = (null   == =  (n = U.current)  ||  void 0   == =  n ? void 0 : n.offsetWidth)  ||  0,
    d = (null   == =  (r = U.current)  ||  void 0   == =  r ? void 0 : r.offsetHeight)  ||  0,
    p = (null   == =  (a = B.current)  ||  void 0   == =  a ? void 0 : a.offsetWidth)  ||  0,
    v = (null   == =  (o = B.current)  ||  void 0   == =  o ? void 0 : o.offsetHeight)  ||  0;
    Ee(c), Pe(s), De(f), Ae(d);
    var h = ((null   == =  (i = H.current)  ||  void 0   == =  i ? void 0 : i.offsetWidth)  ||  0) - f,
    y = ((null   == =  (l = H.current)  ||  void 0   == =  l ? void 0 : l.offsetHeight)  ||  0) - d;
    le(h), fe(y);
    var m = null   == =  (u = B.current)  ||  void 0   == =  u ? void 0 : u.className.includes(Ve);
    he(h - (m ? 0 : p)), be(y - (m ? 0 : v)), Le((function() {

        var e = new Map;
        return _.forEach((function(t) {

            var n = t.key,
            r = G(n).current;
            r  &&  e.set(n, {

                width: r.offsetWidth,
                height: r.offsetHeight,
                left: r.offsetLeft,
                top: r.offsetTop
            })
    })), e
}))
})),
ot = _.slice(0, tt),
it = _.slice(nt + 1),
lt = [].concat((0, l.default)(ot), (0, l.default)(it)),
ut = (0, s.useState)(),
ct = (0, c.default)(ut, 2),
st = ct[0],
ft = ct[1],
dt = Fe.get(D),
pt = (0, s.useRef)();

function vt() {

    p.default.cancel(pt.current)
}(0, s.useEffect)((function() {

var e = {
};
return dt  &&  ($ ? (j ? e.right = dt.right : e.left = dt.left, e.width = dt.width) : (e.top = dt.top, e.height = dt.height)), vt(), pt.current = (0, p.default)((function() {

    ft(e)
})), vt
}), [dt, $, j]),
(0, s.useEffect)((function() {

    Ze()
}), [D, dt, Fe, $]),
(0, s.useEffect)((function() {

    at()
}), [j, W, D, _.map((function(e) {

    return e.key
})).join("_")]);
var ht,
yt,
mt,
gt,
bt = !!lt.length,
wt = "".concat(a, "-nav-wrap");
return $ ? j ? (yt = Z > 0, ht = Z + Ce < ie) : (ht = Z < 0, yt = -Z + Ce < ie) : (mt = ne < 0, gt = -ne + Oe < se),
f.createElement("div", {

    ref: t,
    role: "tablist",
    className: (0, d.default)("".concat(a, "-nav"), P),
    style: M,
    onKeyDown: function() {

        qe()
    }
}, f.createElement(O, {

position: "left",
extra: T,
prefixCls: a
}), f.createElement(v.default, {

onResize: at
}, f.createElement("div", {

className: (0, d.default)(wt, (n = {
}, (0, i.default)(n, "".concat(wt, "-ping-left"), ht), (0, i.default)(n, "".concat(wt, "-ping-right"), yt), (0, i.default)(n, "".concat(wt, "-ping-top"), mt), (0, i.default)(n, "".concat(wt, "-ping-bottom"), gt), n)),
ref: V
}, f.createElement(v.default, {

onResize: at
}, f.createElement("div", {

ref: H,
className: "".concat(a, "-nav-list"),
style: {

    transform: "translate(".concat(Z, "px, ").concat(ne, "px)"),
    transition: Xe ? "none" : void 0
}
}, rt, f.createElement(E.default, {

ref: U,
prefixCls: a,
locale: A,
editable: R,
style: {

    visibility: bt ? "hidden" : null
}
}), f.createElement("div", {

className: (0, d.default)("".concat(a, "-ink-bar"), (0, i.default)({
}, "".concat(a, "-ink-bar-animated"), N.inkBar)),
style: st
}))))), f.createElement(b.default, (0, o.default)({
}, e, {

ref: B,
prefixCls: a,
tabs: lt,
className: !bt  &&  Ve
})), f.createElement(O, {

position: "right",
extra: T,
prefixCls: a
}))
}
t.default = f.forwardRef(P)
}
