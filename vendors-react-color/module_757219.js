/**
 * Module: module_757219
 * Original ID: 757219
 */

(e, t, n) => {

    var r = n(836596),
    a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(332541)),
i = a(n(254694)),
l = a(n(416996)),
u = r(n(304883)),
c = a(n(679841)),
s = a(n(934492)),
f = a(n(652917)),
d = a(n(166861)),
p = a(n(627496)),
v = n(663707),
h = a(n(820340)),
y = u.forwardRef((function(e, t) {

    var n = e.visible,
    r = e.prefixCls,
    a = e.className,
    y = e.style,
    m = e.children,
    g = e.zIndex,
    b = e.stretch,
    w = e.destroyPopupOnHide,
    k = e.forceRender,
    C = e.align,
    E = e.point,
    x = e.getRootDomNode,
    _ = e.getClassNameFromAlign,
    O = e.onAlign,
    P = e.onMouseEnter,
    M = e.onMouseLeave,
    S = e.onMouseDown,
    N = e.onTouchStart,
    D = (0, u.useRef)(),
    j = (0, u.useRef)(),
    T = (0, u.useState)(),
    R = (0, l.default)(T, 2),
    A = R[0],
    I = R[1],
    W = (0, h.default)(b),
    K = (0, l.default)(W, 2),
    L = K[0],
    F = K[1];
    var V = (0, p.default)(n, (function() {

        b  &&  F(x())
    })),
H = (0, l.default)(V, 2),
B = H[0],
U = H[1],
z = (0, u.useState)(0),
Y = (0, l.default)(z, 2),
G = Y[0],
X = Y[1],
$ = (0, u.useRef)();

function q() {

    var e;
    null   == =  (e = D.current)  ||  void 0   == =  e  ||  e.forceAlign()
}

function Q(e, t) {

    var n = _(t);
    A  ! ==   n  &&  I(n), X((function(e) {

        return e + 1
    })), "align"   == =  B  &&  (null  ==  O  ||  O(e, t))
}(0, s.default)((function() {

"alignPre"   == =  B  &&  X(0)
}), [B]), (0, s.default)((function() {

"align"   == =  B  &&  (G < 2 ? q() : U((function() {

    var e;
    null   == =  (e = $.current)  ||  void 0   == =  e  ||  e.call($)
})))
}), [G]);
var Z = (0, i.default)({
}, (0, v.getMotion)(e));

function J() {

    return new Promise((function(e) {

        $.current = e
    }))
}["onAppearEnd", "onEnterEnd", "onLeaveEnd"].forEach((function(e) {

var t = Z[e];
Z[e] = function(e, n) {

    return U(), null  ==  t ? void 0 : t(e, n)
}
})), u.useEffect((function() {

Z.motionName  ||  "motion"  ! ==   B  ||  U()
}), [Z.motionName, B]), u.useImperativeHandle(t, (function() {

return {

    forceAlign: q,
    getElement: function() {

        return j.current
    }
}
}));
var ee = (0, i.default)((0, i.default)({
}, L), {
}, {

zIndex: g,
opacity: "motion"  ! ==   B  &&  "stable"  ! ==   B  &&  n ? 0 : void 0,
pointerEvents: n  ||  "stable"   == =  B ? void 0 : "none"
}, y),
te = !0;
!(null  ==  C ? void 0 : C.points)  ||  "align"  ! ==   B  &&  "stable"  ! ==   B  ||  (te = !1);
var ne = m;
return u.Children.count(m) > 1  &&  (ne = u.createElement("div", {

    className: "".concat(r, "-content")
}, m)), u.createElement(f.default, (0, o.default)({

visible: n,
ref: j,
leavedClassName: "".concat(r, "-hidden")
}, Z, {

onAppearPrepare: J,
onEnterPrepare: J,
removeOnLeave: w,
forceRender: k
}), (function(e, t) {

var n = e.className,
o = e.style,
l = (0, d.default)(r, a, A, n);
return u.createElement(c.default, {

    target: E  ||  x,
    key: "popup",
    ref: D,
    monitorWindowResize: !0,
    disabled: te,
    align: C,
    onAlign: Q
}, u.createElement("div", {

ref: t,
className: l,
onMouseEnter: P,
onMouseLeave: M,
onMouseDownCapture: S,
onTouchStartCapture: N,
style: (0, i.default)((0, i.default)({
}, o), ee)
}, ne))
}))
}));
y.displayName = "PopupInner";
var m = y;
t.default = m
}
