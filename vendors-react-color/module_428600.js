/**
 * Module: module_428600
 * Original ID: 428600
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(1244)),
l = r(n(446170)),
u = r(n(33557)),
c = r(n(103002)),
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
f = r(n(511097)),
d = r(n(166861)),
p = r(n(900930)),
v = n(903984),
h = n(948284),
y = r(n(659846)),
m = r(n(943446)),
g = n(27405);
var b = s.useState,
w = s.useEffect,
k = {

    x: 0,
    y: 0
};
t.default = function(e) {

    var t = e.prefixCls,
    n = e.src,
    r = e.alt,
    a = e.onClose,
    C = (e.afterClose, e.visible),
    E = e.icons,
    x = void 0   == =  E ? {
    } : E,
_ = (0, c.default)(e, ["prefixCls", "src", "alt", "onClose", "afterClose", "visible", "icons"]),
O = x.rotateLeft,
P = x.rotateRight,
M = x.zoomIn,
S = x.zoomOut,
N = x.close,
D = x.left,
j = x.right,
T = b(1),
R = (0, u.default)(T, 2),
A = R[0],
I = R[1],
W = b(0),
K = (0, u.default)(W, 2),
L = K[0],
F = K[1],
V = (0, y.default)(k),
H = (0, u.default)(V, 2),
B = H[0],
U = H[1],
z = s.useRef(),
Y = s.useRef({

    originX: 0,
    originY: 0,
    deltaX: 0,
    deltaY: 0
}),
G = s.useState(!1),
X = (0, u.default)(G, 2),
$ = X[0],
q = X[1],
Q = s.useContext(g.context),
Z = Q.previewUrls,
J = Q.current,
ee = Q.isPreviewGroup,
te = Q.setCurrent,
ne = Z.size,
re = Array.from(Z.keys()),
ae = re.indexOf(J),
oe = ee ? Z.get(J) : n,
ie = ee  &&  ne > 1,
le = s.useState({

    wheelDirection: 0
}),
ue = (0, u.default)(le, 2),
ce = ue[0],
se = ue[1],
fe = function() {

    I((function(e) {

        return e + 1
    })),
U(k)
},
de = function() {

    A > 1  &&  I((function(e) {

        return e - 1
    })),
U(k)
},
pe = (0, d.default)((0, l.default)({
}, "".concat(t, "-moving"), $)),
ve = "".concat(t, "-operations-operation"),
he = "".concat(t, "-operations-icon"),
ye = [{

        icon: N,
        onClick: a,
        type: "close"
    },
{

    icon: M,
    onClick: fe,
    type: "zoomIn"
},
{

    icon: S,
    onClick: de,
    type: "zoomOut",
    disabled: 1   == =  A
},
{

    icon: P,
    onClick: function() {

        F((function(e) {

            return e + 90
        }))
},
type: "rotateRight"
},
{

    icon: O,
    onClick: function() {

        F((function(e) {

            return e - 90
        }))
},
type: "rotateLeft"
}],
me = function() {

    if (C  &&  $) {

        var e = z.current.offsetWidth * A,
        t = z.current.offsetHeight * A,
        n = (0, v.getOffset)(z.current),
        r = n.left,
        a = n.top,
        o = L % 180  !=  0;
        q(!1);
        var l = (0, m.default)(o ? t : e, o ? e : t, r, a);
        l  &&  U((0, i.default)({
        }, l))
}
},
ge = function(e) {

    C  &&  $  &&  U({

        x: e.pageX - Y.current.deltaX,
        y: e.pageY - Y.current.deltaY
    })
},
be = function(e) {

    if (C) {

        e.preventDefault();
        var t = e.deltaY;
        se({

            wheelDirection: t
        })
}
};
return w((function() {

    var e = ce.wheelDirection;
    e > 0 ? de() : e < 0  &&  fe()
}), [ce]),
w((function() {

    var e, t, n = (0, p.default)(window, "mouseup", me, !1),
    r = (0, p.default)(window, "mousemove", ge, !1),
    a = (0, p.default)(window, "wheel", be, {

        passive: !1
    });
try {

    window.top  ! ==   window.self  &&  (e = (0, p.default)(window.top, "mouseup", me, !1), t = (0, p.default)(window.top, "mousemove", ge, !1))
} catch (e) {

(0, h.warning)(!1, "[rc-image] ".concat(e))
}
return function() {

    n.remove(), r.remove(), a.remove(), e  &&  e.remove(), t  &&  t.remove()
}
}), [C, $]),
s.createElement(f.default, (0, o.default)({
}, _, {

transitionName: "zoom",
maskTransitionName: "fade",
closable: !1,
keyboard: !0,
prefixCls: t,
onClose: a,
afterClose: function() {

    I(1), F(0), U(k)
},
visible: C,
wrapClassName: pe
}), s.createElement("ul", {

className: "".concat(t, "-operations")
}, ye.map((function(e) {

var n = e.icon,
r = e.onClick,
a = e.type,
o = e.disabled;
return s.createElement("li", {

    className: (0, d.default)(ve, (0, l.default)({
    }, "".concat(t, "-operations-operation-disabled"), !!o)),
onClick: r,
key: a
}, s.isValidElement(n) ? s.cloneElement(n, {

className: he
}) : n)
}))), s.createElement("div", {

className: "".concat(t, "-img-wrapper"),
style: {

    transform: "translate3d(".concat(B.x, "px, ").concat(B.y, "px, 0)")
}
}, s.createElement("img", {

onMouseDown: function(e) {

    e.preventDefault(), e.stopPropagation(), Y.current.deltaX = e.pageX - B.x, Y.current.deltaY = e.pageY - B.y, Y.current.originX = B.x, Y.current.originY = B.y, q(!0)
},
ref: z,
className: "".concat(t, "-img"),
src: oe,
alt: r,
style: {

    transform: "scale3d(".concat(A, ", ").concat(A, ", 1) rotate(").concat(L, "deg)")
}
})), ie  &&  s.createElement("div", {

className: (0, d.default)("".concat(t, "-switch-left"), (0, l.default)({
}, "".concat(t, "-switch-left-disabled"), 0   == =  ae)),
onClick: function(e) {

    e.preventDefault(), e.stopPropagation(), ae > 0  &&  te(re[ae - 1])
}
}, D), ie  &&  s.createElement("div", {

className: (0, d.default)("".concat(t, "-switch-right"), (0, l.default)({
}, "".concat(t, "-switch-right-disabled"), ae   == =  ne - 1)),
onClick: function(e) {

    e.preventDefault(), e.stopPropagation(), ae < ne - 1  &&  te(re[ae + 1])
}
}, j))
}
}
