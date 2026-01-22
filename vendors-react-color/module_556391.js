/**
 * Module: module_556391
 * Original ID: 556391
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(446170)),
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
c = r(n(900930)),
s = r(n(460849)),
f = r(n(166861)),
d = n(903984),
p = r(n(111633)),
v = n(310183);
var h = function(e, t) {

    var n,
    r,
    a = e.scrollBodyRef,
    h = e.onScroll,
    y = e.offsetScroll,
    m = e.container,
    g = u.useContext(p.default).prefixCls,
    b = (null   == =  (n = a.current)  ||  void 0   == =  n ? void 0 : n.scrollWidth)  ||  0,
    w = (null   == =  (r = a.current)  ||  void 0   == =  r ? void 0 : r.clientWidth)  ||  0,
    k = b  &&  w * (w / b),
    C = u.useRef(),
    E = (0, v.useLayoutState)({

        scrollLeft: 0,
        isHiddenScrollBar: !1
    }),
x = (0, l.default)(E, 2),
_ = x[0],
O = x[1],
P = u.useRef({

    delta: 0,
    x: 0
}),
M = u.useState(!1),
S = (0, l.default)(M, 2),
N = S[0],
D = S[1],
j = function() {

    D(!1)
},
T = function(e) {

    var t,
    n = (e  ||  (null   == =  (t = window)  ||  void 0   == =  t ? void 0 : t.event)).buttons;
    if (N  &&  0  ! ==   n) {

        var r = P.current.x + e.pageX - P.current.x - P.current.delta;
        r  <=  0  &&  (r = 0),
        r + k  >=  w  &&  (r = w - k),
        h({

            scrollLeft: r / w * (b + 2)
        }),
    P.current.x = e.pageX
} else N  &&  D(!1)
},
R = function() {

    var e = (0, d.getOffset)(a.current).top,
    t = e + a.current.offsetHeight,
    n = m   == =  window ? document.documentElement.scrollTop + window.innerHeight : (0, d.getOffset)(m).top + m.clientHeight;
    t - (0, s.default)()  <=  n  ||  e  >=  n - y ? O((function(e) {

        return (0, i.default)((0, i.default)({
        }, e), {
    }, {

    isHiddenScrollBar: !0
})
})) : O((function(e) {

return (0, i.default)((0, i.default)({
}, e), {
}, {

isHiddenScrollBar: !1
})
}))
},
A = function(e) {

    O((function(t) {

        return (0, i.default)((0, i.default)({
        }, t), {
    }, {

    scrollLeft: e / b * w  ||  0
})
}))
};
return u.useImperativeHandle(t, (function() {

    return {

        setScrollLeft: A
    }
})),
u.useEffect((function() {

    var e = (0, c.default)(document.body, "mouseup", j, !1),
    t = (0, c.default)(document.body, "mousemove", T, !1);
    return R(),
    function() {

        e.remove(), t.remove()
    }
}), [k, N]),
u.useEffect((function() {

    var e = (0, c.default)(m, "scroll", R, !1),
    t = (0, c.default)(window, "resize", R, !1);
    return function() {

        e.remove(), t.remove()
    }
}), [m]),
u.useEffect((function() {

    _.isHiddenScrollBar  ||  O((function(e) {

        var t, n;
        return (0, i.default)((0, i.default)({
        }, e), {
    }, {

    scrollLeft: a.current.scrollLeft / (null   == =  (t = a.current)  ||  void 0   == =  t ? void 0 : t.scrollWidth) * (null   == =  (n = a.current)  ||  void 0   == =  n ? void 0 : n.clientWidth)
})
}))
}), [_.isHiddenScrollBar]),
b  <=  w  ||  !k  ||  _.isHiddenScrollBar ? null : u.createElement("div", {

    style: {

        height: (0, s.default)(),
        width: w,
        bottom: y
    },
className: "".concat(g, "-sticky-scroll")
}, u.createElement("div", {

onMouseDown: function(e) {

    e.persist(), P.current.delta = e.pageX - _.scrollLeft, P.current.x = 0, D(!0), e.preventDefault()
},
ref: C,
className: (0, f.default)("".concat(g, "-sticky-scroll-bar"), (0, o.default)({
}, "".concat(g, "-sticky-scroll-bar-active"), N)),
style: {

    width: "".concat(k, "px"),
    transform: "translate3d(".concat(_.scrollLeft, "px, 0, 0)")
}
}))
};
t.default = u.forwardRef(h)
}
