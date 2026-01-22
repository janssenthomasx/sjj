/**
 * Module: module_992081
 * Original ID: 992081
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
c = r(n(336441)),
s = r(n(103002)),
f = g(n(304883)),
d = f,
p = r(n(166861)),
v = n(903984),
h = r(n(915795)),
y = r(n(428600)),
m = g(n(27405));

function g(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return (g = function(e, t) {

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
var b = 0,
w = function(e) {

    var t = e.src,
    n = e.alt,
    r = e.onPreviewClose,
    a = e.prefixCls,
    g = void 0   == =  a ? "rc-image" : a,
    w = e.previewPrefixCls,
    k = void 0   == =  w ? "".concat(g, "-preview") : w,
    C = e.placeholder,
    E = e.fallback,
    x = e.width,
    _ = e.height,
    O = e.style,
    P = e.preview,
    M = void 0   == =  P  ||  P,
    S = e.className,
    N = e.onClick,
    D = e.wrapperClassName,
    j = e.wrapperStyle,
    T = e.crossOrigin,
    R = e.decoding,
    A = e.loading,
    I = e.referrerPolicy,
    W = e.sizes,
    K = e.srcSet,
    L = e.useMap,
    F = (0, s.default)(e, ["src", "alt", "onPreviewClose", "prefixCls", "previewPrefixCls", "placeholder", "fallback", "width", "height", "style", "preview", "className", "onClick", "wrapperClassName", "wrapperStyle", "crossOrigin", "decoding", "loading", "referrerPolicy", "sizes", "srcSet", "useMap"]),
    V = C  &&  !0  ! ==   C,
    H = "object"   == =  (0, c.default)(M) ? M : {
    },
B = H.src,
U = H.visible,
z = void 0   == =  U ? void 0 : U,
Y = H.onVisibleChange,
G = void 0   == =  Y ? r : Y,
X = H.getContainer,
$ = void 0   == =  X ? void 0 : X,
q = H.mask,
Q = H.icons,
Z = null  !=  B ? B : t,
J = void 0  ! ==   z,
ee = (0, h.default)(!!z, {

    value: z,
    onChange: G
}),
te = (0, u.default)(ee, 2),
ne = te[0],
re = te[1],
ae = (0, f.useState)(V ? "loading" : "normal"),
oe = (0, u.default)(ae, 2),
ie = oe[0],
le = oe[1],
ue = (0, f.useState)(null),
ce = (0, u.default)(ue, 2),
se = ce[0],
fe = ce[1],
de = "error"   == =  ie,
pe = d.useContext(m.context),
ve = pe.isPreviewGroup,
he = pe.setCurrent,
ye = pe.setShowPreview,
me = pe.setMousePosition,
ge = pe.registerImage,
be = d.useState((function() {

    return b  +=  1
})),
we = (0, u.default)(be, 1)[0],
ke = M  &&  !de,
Ce = function() {

    le("normal")
};
d.useEffect((function() {

    if (!ve) return function() {
    };
var e = ge(we, Z);
return ke  ||  e(), e
}), [Z, ke]);
var Ee = (0, p.default)(g, D, (0, l.default)({
}, "".concat(g, "-error"), de)),
xe = de  &&  E ? E : Z,
_e = {

    crossOrigin: T,
    decoding: R,
    loading: A,
    referrerPolicy: I,
    sizes: W,
    srcSet: K,
    useMap: L,
    alt: n,
    className: (0, p.default)("".concat(g, "-img"), (0, l.default)({
    }, "".concat(g, "-img-placeholder"), !0   == =  C), S),
style: (0, i.default)({

    height: _
}, O)
};
return d.createElement(d.Fragment, null, d.createElement("div", (0, o.default)({
}, F, {

className: Ee,
onClick: M  &&  !de ? function(e) {

    if (!J) {

        var t = (0, v.getOffset)(e.target),
        n = t.left,
        r = t.top;
        ve ? (he(we), me({

            x: n,
            y: r
        })) : fe({

        x: n,
        y: r
    })
}
ve ? ye(!0) : re(!0), N  &&  N(e)
} : N,
style: (0, i.default)({

    width: x,
    height: _
}, j)
}), d.createElement("img", (0, o.default)({
}, _e, {

ref: function(e) {

    "loading"   == =  ie  &&  (null  ==  e ? void 0 : e.complete)  &&  (e.naturalWidth  ||  e.naturalHeight)  &&  Ce()
}
}, de  &&  E ? {

src: E
} : {

onLoad: Ce,
onError: function() {

    le("error")
},
src: t
})), "loading"   == =  ie  &&  d.createElement("div", {

"aria-hidden": "true",
className: "".concat(g, "-placeholder")
}, C), q  &&  ke  &&  d.createElement("div", {

className: "".concat(g, "-mask")
}, q)), !ve  &&  ke  &&  d.createElement(y.default, {

"aria-hidden": !ne,
visible: ne,
prefixCls: k,
onClose: function(e) {

    e.stopPropagation(), re(!1), J  ||  fe(null)
},
mousePosition: se,
src: xe,
alt: n,
getContainer: $,
icons: Q
}))
};
w.PreviewGroup = m.default,
w.displayName = "Image";
t.default = w
}
