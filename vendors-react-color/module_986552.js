/**
 * Module: module_986552
 * Original ID: 986552
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = r(n(33557)),
o = r(n(336441)),
i = n(386706),
l = r(n(973924)),
u = r(n(900930)),
c = r(n(535913)),
s = r(n(851395)),
f = n(703701),
d = r(n(304883)),
p = r(n(256831)),
v = n(126249);

function h(e) {

    return "function"  !=  typeof e ? null : e()
}

function y(e) {

    return "object"   == =  (0, o.default)(e)  &&  e ? e : null
}
var m = function(e, t) {

    var n = e.children,
    r = e.disabled,
    o = e.target,
    m = e.align,
    g = e.onAlign,
    b = e.monitorWindowResize,
    w = e.monitorBufferTime,
    k = void 0   == =  w ? 0 : w,
    C = d.default.useRef({
    }),
E = d.default.useRef(),
x = d.default.Children.only(n),
_ = d.default.useRef({
});
_.current.disabled = r,
_.current.target = o,
_.current.align = m,
_.current.onAlign = g;
var O = (0, p.default)((function() {

    var e = _.current,
    t = e.disabled,
    n = e.target,
    r = e.align,
    a = e.onAlign,
    o = E.current;
    if (!t  &&  n  &&  o) {

        var l, u = h(n),
        s = y(n);
        C.current.element = u, C.current.point = s, C.current.align = r;
        var f = document.activeElement;
        return u  &&  (0, c.default)(u) ? l = (0, i.alignElement)(o, u, r) : s  &&  (l = (0, i.alignPoint)(o, s, r)), (0, v.restoreFocus)(f, o), a  &&  l  &&  a(o, l), !0
    }
return !1
}), k),
P = (0, a.default)(O, 2),
M = P[0],
S = P[1],
N = d.default.useState(),
D = (0, a.default)(N, 2),
j = D[0],
T = D[1],
R = d.default.useState(),
A = (0, a.default)(R, 2),
I = A[0],
W = A[1];
return (0, s.default)((function() {

    T(h(o)), W(y(o))
})),
d.default.useEffect((function() {

    C.current.element   == =  j  &&  (0, v.isSamePoint)(C.current.point, I)  &&  (0, l.default)(C.current.align, m)  ||  M()
})),
d.default.useEffect((function() {

    return (0, v.monitorResize)(E.current, M)
}), [E.current]),
d.default.useEffect((function() {

    return (0, v.monitorResize)(j, M)
}), [j]),
d.default.useEffect((function() {

    r ? S() : M()
}), [r]),
d.default.useEffect((function() {

    if (b) return (0, u.default)(window, "resize", M).remove
}), [b]),
d.default.useEffect((function() {

    return function() {

        S()
    }
}), []),
d.default.useImperativeHandle(t, (function() {

    return {

        forceAlign: function() {

            return M(!0)
        }
}
})),
d.default.isValidElement(x)  &&  (x = d.default.cloneElement(x, {

    ref: (0, f.composeRef)(x.ref, E)
})),
x
},
g = d.default.forwardRef(m);
g.displayName = "Align";
t.default = g
}
