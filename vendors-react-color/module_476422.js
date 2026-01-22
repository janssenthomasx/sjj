/**
 * Module: module_476422
 * Original ID: 476422
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = e.prefixCls,
    n = void 0   == =  t ? "rc-dialog" : t,
    r = e.zIndex,
    a = e.visible,
    m = void 0  ! ==   a  &&  a,
    g = e.keyboard,
    b = void 0   == =  g  ||  g,
    w = e.focusTriggerAfterClose,
    k = void 0   == =  w  ||  w,
    C = e.scrollLocker,
    E = e.title,
    x = e.wrapStyle,
    _ = e.wrapClassName,
    O = e.wrapProps,
    P = e.onClose,
    M = e.afterClose,
    S = e.transitionName,
    N = e.animation,
    D = e.closable,
    j = void 0   == =  D  ||  D,
    T = e.mask,
    R = void 0   == =  T  ||  T,
    A = e.maskTransitionName,
    I = e.maskAnimation,
    W = e.maskClosable,
    K = void 0   == =  W  ||  W,
    L = e.maskStyle,
    F = e.maskProps,
    V = (0, u.useRef)(),
    H = (0, u.useRef)(),
    B = (0, u.useRef)(),
    U = c.useState(m),
    z = (0, l.default)(U, 2),
    Y = z[0],
    G = z[1],
    X = (0, u.useRef)();
    X.current  ||  (X.current = "rcDialogTitle".concat((0, h.getUUID)()));

    function $(e) {

        null  ==  P  ||  P(e)
    }
var q = (0, u.useRef)(!1),
Q = (0, u.useRef)(),
Z = null;
K  &&  (Z = function(e) {

    q.current ? q.current = !1 : H.current   == =  e.target  &&  $(e)
});
return (0, u.useEffect)((function() {

    return m  &&  G(!0),
    function() {
    }
}), [m]),
(0, u.useEffect)((function() {

    return function() {

        clearTimeout(Q.current)
    }
}), []),
(0, u.useEffect)((function() {

    return Y ? (null  ==  C  ||  C.lock(), null  ==  C ? void 0 : C.unLock) : function() {
    }
}), [Y, C]),
c.createElement("div", (0, o.default)({

    className: "".concat(n, "-root")
}, (0, p.default)(e, {

data: !0
})), c.createElement(v.default, {

prefixCls: n,
visible: R  &&  m,
motionName: (0, h.getMotionName)(n, A, I),
style: (0, i.default)({

    zIndex: r
}, L),
maskProps: F
}), c.createElement("div", (0, o.default)({

tabIndex: -1,
onKeyDown: function(e) {

    if (b  &&  e.keyCode   == =  f.default.ESC) return e.stopPropagation(), void $(e);
    m  &&  e.keyCode   == =  f.default.TAB  &&  B.current.changeActive(!e.shiftKey)
},
className: (0, s.default)("".concat(n, "-wrap"), _),
ref: H,
onClick: Z,
role: "dialog",
"aria-labelledby": E ? X.current : null,
style: (0, i.default)((0, i.default)({

    zIndex: r
}, x), {
}, {

display: Y ? null : "none"
})
}, O), c.createElement(y.default, (0, o.default)({
}, e, {

onMouseDown: function() {

    clearTimeout(Q.current), q.current = !0
},
onMouseUp: function() {

    Q.current = setTimeout((function() {

        q.current = !1
    }))
},
ref: B,
closable: j,
ariaId: X.current,
prefixCls: n,
visible: m,
onClose: $,
onVisibleChanged: function(e) {

    if (e) {

        var t;
        if (!(0, d.default)(H.current, document.activeElement)) V.current = document.activeElement, null   == =  (t = B.current)  ||  void 0   == =  t  ||  t.focus()
    } else {

    if (G(!1), R  &&  V.current  &&  k) {

        try {

            V.current.focus({

                preventScroll: !0
            })
    } catch (e) {
}
V.current = null
}
Y  &&  (null  ==  M  ||  M())
}
},
motionName: (0, h.getMotionName)(n, S, N)
}))))
};
var o = r(n(564919)),
i = r(n(1244)),
l = r(n(33557)),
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
c = u,
s = r(n(166861)),
f = r(n(730722)),
d = r(n(699278)),
p = r(n(779255)),
v = r(n(442184)),
h = n(131617),
y = r(n(790616))
}
