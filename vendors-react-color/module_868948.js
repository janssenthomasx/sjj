/**
 * Module: module_868948
 * Original ID: 868948
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(1244)),
i = r(n(446170)),
l = r(n(33557)),
u = r(n(166861)),
c = r(n(967297)),
s = function(e, t) {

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
f = n(30953);
var d = s.forwardRef((function(e, t) {

    var n = e.prefixCls,
    r = e.rtl,
    a = e.scrollOffset,
    d = e.scrollRange,
    p = e.onStartMove,
    v = e.onStopMove,
    h = e.onScroll,
    y = e.horizontal,
    m = e.spinSize,
    g = e.containerSize,
    b = e.style,
    w = e.thumbStyle,
    k = e.showScrollBar,
    C = s.useState(!1),
    E = (0, l.default)(C, 2),
    x = E[0],
    _ = E[1],
    O = s.useState(null),
    P = (0, l.default)(O, 2),
    M = P[0],
    S = P[1],
    N = s.useState(null),
    D = (0, l.default)(N, 2),
    j = D[0],
    T = D[1],
    R = !r,
    A = s.useRef(),
    I = s.useRef(),
    W = s.useState(k),
    K = (0, l.default)(W, 2),
    L = K[0],
    F = K[1],
    V = s.useRef(),
    H = function() {

        !0  ! ==   k  &&  !1  ! ==   k  &&  (clearTimeout(V.current), F(!0), V.current = setTimeout((function() {

            F(!1)
        }), 3e3))
},
B = d - g  ||  0,
U = g - m  ||  0,
z = s.useMemo((function() {

    return 0   == =  a  ||  0   == =  B ? 0 : a / B * U
}), [a, B, U]),
Y = s.useRef({

    top: z,
    dragging: x,
    pageY: M,
    startTop: j
});
Y.current = {

    top: z,
    dragging: x,
    pageY: M,
    startTop: j
};
var G = function(e) {

    _(!0), S((0, f.getPageXY)(e, y)), T(Y.current.top), p(), e.stopPropagation(), e.preventDefault()
};
s.useEffect((function() {

    var e = function(e) {

        e.preventDefault()
    },
t = A.current,
n = I.current;
return t.addEventListener("touchstart", e, {

    passive: !1
}), n.addEventListener("touchstart", G, {

passive: !1
}),
function() {

    t.removeEventListener("touchstart", e), n.removeEventListener("touchstart", G)
}
}), []);
var X = s.useRef();
X.current = B;
var $ = s.useRef();
$.current = U, s.useEffect((function() {

    if (x) {

        var e, t = function(t) {

            var n = Y.current,
            r = n.dragging,
            a = n.pageY,
            o = n.startTop;
            c.default.cancel(e);
            var i = A.current.getBoundingClientRect(),
            l = g / (y ? i.width : i.height);
            if (r) {

                var u = ((0, f.getPageXY)(t, y) - a) * l,
                s = o;
                !R  &&  y ? s  -=  u : s  +=  u;
                var d = X.current,
                p = $.current,
                v = p ? s / p : 0,
                m = Math.ceil(v * d);
                m = Math.max(m, 0), m = Math.min(m, d), e = (0, c.default)((function() {

                    h(m, y)
                }))
        }
},
n = function() {

    _(!1), v()
};
return window.addEventListener("mousemove", t, {

    passive: !0
}), window.addEventListener("touchmove", t, {

passive: !0
}), window.addEventListener("mouseup", n, {

passive: !0
}), window.addEventListener("touchend", n, {

passive: !0
}),
function() {

    window.removeEventListener("mousemove", t), window.removeEventListener("touchmove", t), window.removeEventListener("mouseup", n), window.removeEventListener("touchend", n), c.default.cancel(e)
}
}
}), [x]), s.useEffect((function() {

return H(),
function() {

    clearTimeout(V.current)
}
}), [a]), s.useImperativeHandle(t, (function() {

return {

    delayHidden: H
}
}));
var q = "".concat(n, "-scrollbar"),
Q = {

    position: "absolute",
    visibility: L ? null : "hidden"
},
Z = {

    position: "absolute",
    borderRadius: 99,
    background: "var(--rc-virtual-list-scrollbar-bg, rgba(0, 0, 0, 0.5))",
    cursor: "pointer",
    userSelect: "none"
};
return y ? (Object.assign(Q, {

    height: 8,
    left: 0,
    right: 0,
    bottom: 0
}), Object.assign(Z, (0, i.default)({

height: "100%",
width: m
}, R ? "left" : "right", z))) : (Object.assign(Q, (0, i.default)({

width: 8,
top: 0,
bottom: 0
}, R ? "right" : "left", 0)), Object.assign(Z, {

width: "100%",
height: m,
top: z
})), s.createElement("div", {

ref: A,
className: (0, u.default)(q, (0, i.default)((0, i.default)((0, i.default)({
}, "".concat(q, "-horizontal"), y), "".concat(q, "-vertical"), !y), "".concat(q, "-visible"), L)),
style: (0, o.default)((0, o.default)({
}, Q), b),
onMouseDown: function(e) {

    e.stopPropagation(), e.preventDefault()
},
onMouseMove: H
}, s.createElement("div", {

ref: I,
className: (0, u.default)("".concat(q, "-thumb"), (0, i.default)({
}, "".concat(q, "-thumb-moving"), x)),
style: (0, o.default)((0, o.default)({
}, Z), w),
onMouseDown: G
}))
}));
t.default = d
}
