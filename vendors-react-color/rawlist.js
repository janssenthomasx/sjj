/**
 * Module: RawList
 * Original ID: 708452
 * Exports: RawList
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RawList = T,
t.default = void 0;
var o = r(n(564919)),
i = r(n(336441)),
l = r(n(1244)),
u = r(n(446170)),
c = r(n(33557)),
s = r(n(103002)),
f = r(n(166861)),
d = r(n(922411)),
p = n(980296),
v = r(n(851395)),
h = function(e, t) {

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
y = h,
m = n(276033),
g = r(n(252090)),
b = r(n(416909)),
w = r(n(985890)),
k = r(n(829494)),
C = n(90137),
E = r(n(265888)),
x = r(n(926744)),
_ = r(n(230289)),
O = r(n(30953)),
P = r(n(94630)),
M = r(n(868948)),
S = n(361598);
var N = ["prefixCls",
    "className",
    "height",
    "itemHeight",
    "fullHeight",
    "style",
    "data",
    "children",
    "itemKey",
    "virtual",
    "direction",
    "scrollWidth",
    "component",
    "onScroll",
    "onVirtualScroll",
    "onVisibleChange",
    "innerProps",
    "extraRender",
    "styles",
    "showScrollBar"],
D = [],
j = {

    overflowY: "auto",
    overflowAnchor: "none"
};

function T(e, t) {

    var n = e.prefixCls,
    r = void 0   == =  n ? "rc-virtual-list" : n,
    a = e.className,
    T = e.height,
    R = e.itemHeight,
    A = e.fullHeight,
    I = void 0   == =  A  ||  A,
    W = e.style,
    K = e.data,
    L = e.children,
    F = e.itemKey,
    V = e.virtual,
    H = e.direction,
    B = e.scrollWidth,
    U = e.component,
    z = void 0   == =  U ? "div" : U,
    Y = e.onScroll,
    G = e.onVirtualScroll,
    X = e.onVisibleChange,
    $ = e.innerProps,
    q = e.extraRender,
    Q = e.styles,
    Z = e.showScrollBar,
    J = void 0   == =  Z ? "optional" : Z,
    ee = (0, s.default)(e, N),
    te = y.useCallback((function(e) {

        return "function"  ==  typeof F ? F(e) : null  ==  e ? void 0 : e[F]
    }), [F]),
ne = (0, E.default)(te, null, null),
re = (0, c.default)(ne, 4),
ae = re[0],
oe = re[1],
ie = re[2],
le = re[3],
ue = !(!1   == =  V  ||  !T  ||  !R),
ce = y.useMemo((function() {

    return Object.values(ie.maps).reduce((function(e, t) {

        return e + t
    }), 0)
}), [ie.id, ie.maps]),
se = ue  &&  K  &&  (Math.max(R * K.length, ce) > T  ||  !!B),
fe = "rtl"   == =  H,
de = (0, f.default)(r, (0, u.default)({
}, "".concat(r, "-rtl"), fe), a),
pe = K  ||  D,
ve = (0, h.useRef)(),
he = (0, h.useRef)(),
ye = (0, h.useRef)(),
me = (0, h.useState)(0),
ge = (0, c.default)(me, 2),
be = ge[0],
we = ge[1],
ke = (0, h.useState)(0),
Ce = (0, c.default)(ke, 2),
Ee = Ce[0],
xe = Ce[1],
_e = (0, h.useState)(!1),
Oe = (0, c.default)(_e, 2),
Pe = Oe[0],
Me = Oe[1],
Se = function() {

    Me(!0)
},
Ne = function() {

    Me(!1)
},
De = {

    getKey: te
};

function je(e) {

    we((function(t) {

        var n = function(e) {

            var t = e;
            Number.isNaN(Qe.current)  ||  (t = Math.min(t, Qe.current));
            return t = Math.max(t, 0), t
        }("function"  ==  typeof e ? e(t) : e);
    return ve.current.scrollTop = n, n
}))
}
var Te = (0, h.useRef)({

    start: 0,
    end: pe.length
}),
Re = (0, h.useRef)(),
Ae = (0, w.default)(pe, te),
Ie = (0, c.default)(Ae, 1)[0];
Re.current = Ie;
var We = y.useMemo((function() {

    if (!ue) return {

        scrollHeight: void 0,
        start: 0,
        end: pe.length - 1,
        offset: void 0
    };
var e;
if (!se) return {

    scrollHeight: (null   == =  (e = he.current)  ||  void 0   == =  e ? void 0 : e.offsetHeight)  ||  0,
    start: 0,
    end: pe.length - 1,
    offset: void 0
};
for (var t, n, r, a = 0, o = pe.length, i = 0; i < o; i  +=  1) {

    var l = pe[i],
    u = te(l),
    c = ie.get(u),
    s = a + (void 0   == =  c ? R : c);
    s  >=  be  &&  void 0   == =  t  &&  (t = i, n = a), s > be + T  &&  void 0   == =  r  &&  (r = i), a = s
}
return void 0   == =  t  &&  (t = 0, n = 0, r = Math.ceil(T / R)), void 0   == =  r  &&  (r = pe.length - 1), {

    scrollHeight: a,
    start: t,
    end: r = Math.min(r + 1, pe.length - 1),
    offset: n
}
}), [se, ue, be, pe, le, T]),
Ke = We.scrollHeight,
Le = We.start,
Fe = We.end,
Ve = We.offset;
Te.current.start = Le,
Te.current.end = Fe,
y.useLayoutEffect((function() {

    var e = ie.getRecord();
    if (1   == =  e.size) {

        var t = Array.from(e.keys())[0],
        n = e.get(t),
        r = pe[Le];
        if (r  &&  void 0   == =  n)
        if (te(r)   == =  t) {

            var a = ie.get(t) - R;
            je((function(e) {

                return e + a
            }))
    }
}
ie.resetRecord()
}), [Ke]);
var He = y.useState({

    width: 0,
    height: T
}),
Be = (0, c.default)(He, 2),
Ue = Be[0],
ze = Be[1],
Ye = (0, h.useRef)(),
Ge = (0, h.useRef)(),
Xe = y.useMemo((function() {

    return (0, S.getSpinSize)(Ue.width, B)
}), [Ue.width, B]),
$e = y.useMemo((function() {

    return (0, S.getSpinSize)(Ue.height, Ke)
}), [Ue.height, Ke]),
qe = Ke - T,
Qe = (0, h.useRef)(qe);
Qe.current = qe;
var Ze = be  <=  0,
Je = be  >=  qe,
et = Ee  <=  0,
tt = Ee  >=  B,
nt = (0, _.default)(Ze, Je, et, tt),
rt = function() {

    return {

        x: fe ? -Ee : Ee,
        y: be
    }
},
at = (0, h.useRef)(rt()),
ot = (0, p.useEvent)((function(e) {

    if (G) {

        var t = (0, l.default)((0, l.default)({
        }, rt()), e);
    at.current.x   == =  t.x  &&  at.current.y   == =  t.y  ||  (G(t), at.current = t)
}
}));

function it(e, t) {

    var n = e;
    t ? ((0, m.flushSync)((function() {

        xe(n)
    })), ot()) : je(n)
}
var lt = function(e) {

    var t = e,
    n = B ? B - Ue.width : 0;
    return t = Math.max(t, 0),
    t = Math.min(t, n)
},
ut = (0, p.useEvent)((function(e, t) {

    t ? ((0, m.flushSync)((function() {

        xe((function(t) {

            return lt(t + (fe ? -e : e))
        }))
})), ot()) : je((function(t) {

return t + e
}))
})),
ct = (0, k.default)(ue, Ze, Je, et, tt, !!B, ut),
st = (0, c.default)(ct, 2),
ft = st[0],
dt = st[1];
(0, x.default)(ue, ve, (function(e, t, n, r) {

    var a = r;
    return !nt(e, t, n)  &&  ((!a  ||  !a._virtualHandled)  &&  (a  &&  (a._virtualHandled = !0), ft({

        preventDefault: function() {
        },
    deltaX: e ? t : 0,
    deltaY: e ? 0 : t
}), !0))
})),
(0, O.default)(se, ve, (function(e) {

    je((function(t) {

        return t + e
    }))
})),
(0, v.default)((function() {

    function e(e) {

        var t = Ze  &&  e.detail < 0,
        n = Je  &&  e.detail > 0;
        !ue  ||  t  ||  n  ||  e.preventDefault()
    }
var t = ve.current;
return t.addEventListener("wheel", ft, {

    passive: !1
}), t.addEventListener("DOMMouseScroll", dt, {

passive: !0
}), t.addEventListener("MozMousePixelScroll", e, {

passive: !1
}),
function() {

    t.removeEventListener("wheel", ft), t.removeEventListener("DOMMouseScroll", dt), t.removeEventListener("MozMousePixelScroll", e)
}
}), [ue, Ze, Je]),
(0, v.default)((function() {

    if (B) {

        var e = lt(Ee);
        xe(e), ot({

            x: e
        })
}
}), [Ue.width, B]);
var pt = function() {

    var e,
    t;
    null   == =  (e = Ye.current)  ||  void 0   == =  e  ||  e.delayHidden(),
    null   == =  (t = Ge.current)  ||  void 0   == =  t  ||  t.delayHidden()
},
vt = (0, P.default)(ve, pe, ie, R, te, (function() {

    return oe(!0)
}), je, pt);
y.useImperativeHandle(t, (function() {

    return {

        nativeElement: ye.current,
        getScrollInfo: rt,
        scrollTo: function(e) {

            var t;
            (t = e)  &&  "object"   == =  (0, i.default)(t)  &&  ("left" in t  ||  "top" in t) ? (void 0  ! ==   e.left  &&  xe(lt(e.left)), vt(e.top)) : vt(e)
        }
}
})),
(0, v.default)((function() {

    if (X) {

        var e = pe.slice(Le, Fe + 1);
        X(e, pe)
    }
}), [Le, Fe, pe]);
var ht = (0, C.useGetSize)(pe, te, ie, R),
yt = null  ==  q ? void 0 : q({

    start: Le,
    end: Fe,
    virtual: se,
    offsetX: Ee,
    offsetY: Ve,
    rtl: fe,
    getSize: ht
}),
mt = (0, b.default)(pe, Le, Fe, B, Ee, ae, L, De),
gt = null;
T  &&  (gt = (0, l.default)((0, u.default)({
}, I ? "height" : "maxHeight", T), j), ue  &&  (gt.overflowY = "hidden", B  &&  (gt.overflowX = "hidden"), Pe  &&  (gt.pointerEvents = "none")));
var bt = {
};
return fe  &&  (bt.dir = "rtl"),
y.createElement("div", (0, o.default)({

    ref: ye,
    style: (0, l.default)((0, l.default)({
    }, W), {
}, {

position: "relative"
}),
className: de
}, bt, ee), y.createElement(d.default, {

onResize: function(e) {

    ze({

        width: e.offsetWidth,
        height: e.offsetHeight
    })
}
}, y.createElement(z, {

className: "".concat(r, "-holder"),
style: gt,
ref: ve,
onScroll: function(e) {

    var t = e.currentTarget.scrollTop;
    t  ! ==   be  &&  je(t), null  ==  Y  ||  Y(e), ot()
},
onMouseEnter: pt
}, y.createElement(g.default, {

prefixCls: r,
height: Ke,
offsetX: Ee,
offsetY: Ve,
scrollWidth: B,
onInnerResize: oe,
ref: he,
innerProps: $,
rtl: fe,
extra: yt
}, mt))), se  &&  Ke > T  &&  y.createElement(M.default, {

ref: Ye,
prefixCls: r,
scrollOffset: be,
scrollRange: Ke,
rtl: fe,
onScroll: it,
onStartMove: Se,
onStopMove: Ne,
spinSize: $e,
containerSize: Ue.height,
style: null  ==  Q ? void 0 : Q.verticalScrollBar,
thumbStyle: null  ==  Q ? void 0 : Q.verticalScrollBarThumb,
showScrollBar: J
}), se  &&  B > Ue.width  &&  y.createElement(M.default, {

ref: Ge,
prefixCls: r,
scrollOffset: Ee,
scrollRange: B,
rtl: fe,
onScroll: it,
onStartMove: Se,
onStopMove: Ne,
spinSize: Xe,
containerSize: Ue.width,
horizontal: !0,
style: null  ==  Q ? void 0 : Q.horizontalScrollBar,
thumbStyle: null  ==  Q ? void 0 : Q.horizontalScrollBarThumb,
showScrollBar: J
}))
}
var R = y.forwardRef(T);
R.displayName = "List";
t.default = R
}
