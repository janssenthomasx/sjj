/**
 * Module: module_790616
 * Original ID: 790616
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(1244)),
i = r(n(564919)),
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
f = r(n(652917)),
d = n(131617),
p = r(n(238827));
var v = {

    width: 0,
    height: 0,
    overflow: "hidden",
    outline: "none"
},
h = c.forwardRef((function(e, t) {

    var n = e.closable,
    r = e.prefixCls,
    a = e.width,
    h = e.height,
    y = e.footer,
    m = e.title,
    g = e.closeIcon,
    b = e.style,
    w = e.className,
    k = e.visible,
    C = e.forceRender,
    E = e.bodyStyle,
    x = e.bodyProps,
    _ = e.children,
    O = e.destroyOnClose,
    P = e.modalRender,
    M = e.motionName,
    S = e.ariaId,
    N = e.onClose,
    D = e.onVisibleChanged,
    j = e.onMouseDown,
    T = e.onMouseUp,
    R = e.mousePosition,
    A = (0, u.useRef)(),
    I = (0, u.useRef)(),
    W = (0, u.useRef)();
    c.useImperativeHandle(t, (function() {

        return {

            focus: function() {

                var e;
                null   == =  (e = A.current)  ||  void 0   == =  e  ||  e.focus()
            },
        changeActive: function(e) {

            var t = document.activeElement;
            e  &&  t   == =  I.current ? A.current.focus() : e  ||  t  ! ==   A.current  ||  I.current.focus()
        }
}
}));
var K, L, F, V = c.useState(),
H = (0, l.default)(V, 2),
B = H[0],
U = H[1],
z = {
};

function Y() {

    var e = (0, d.offset)(W.current);
    U(R ? "".concat(R.x - e.left, "px ").concat(R.y - e.top, "px") : "")
}
void 0  ! ==   a  &&  (z.width = a), void 0  ! ==   h  &&  (z.height = h), B  &&  (z.transformOrigin = B), y  &&  (K = c.createElement("div", {

    className: "".concat(r, "-footer")
}, y)), m  &&  (L = c.createElement("div", {

className: "".concat(r, "-header")
}, c.createElement("div", {

className: "".concat(r, "-title"),
id: S
}, m))), n  &&  (F = c.createElement("button", {

type: "button",
onClick: N,
"aria-label": "Close",
className: "".concat(r, "-close")
}, g  ||  c.createElement("span", {

className: "".concat(r, "-close-x")
})));
var G = c.createElement("div", {

    className: "".concat(r, "-content")
}, F, L, c.createElement("div", (0, i.default)({

className: "".concat(r, "-body"),
style: E
}, x), _), K);
return c.createElement(f.default, {

    visible: k,
    onVisibleChanged: D,
    onAppearPrepare: Y,
    onEnterPrepare: Y,
    forceRender: C,
    motionName: M,
    removeOnLeave: O,
    ref: W
}, (function(e, t) {

var n = e.className,
a = e.style;
return c.createElement("div", {

    key: "dialog-element",
    role: "document",
    ref: t,
    style: (0, o.default)((0, o.default)((0, o.default)({
    }, a), b), z),
className: (0, s.default)(r, w, n),
onMouseDown: j,
onMouseUp: T
}, c.createElement("div", {

tabIndex: 0,
ref: A,
style: v,
"aria-hidden": "true"
}), c.createElement(p.default, {

shouldUpdate: k  ||  C
}, P ? P(G) : G), c.createElement("div", {

tabIndex: 0,
ref: I,
style: v,
"aria-hidden": "true"
}))
}))
}));
h.displayName = "Content";
t.default = h
}
