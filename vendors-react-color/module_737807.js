/**
 * Module: module_737807
 * Original ID: 737807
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
u = r(n(103002)),
c = function(e, t) {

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
s = r(n(56484)),
f = r(n(166861)),
d = r(n(677226)),
p = r(n(683594)),
v = n(703701);
var h = ["arrow",
    "prefixCls",
    "transitionName",
    "animation",
    "align",
    "placement",
    "placements",
    "getPopupContainer",
    "showAction",
    "hideAction",
    "overlayClassName",
    "overlayStyle",
    "visible",
    "trigger",
    "autoFocus"];

function y(e, t) {

    var n = e.arrow,
    r = void 0  ! ==   n  &&  n,
    a = e.prefixCls,
    y = void 0   == =  a ? "rc-dropdown" : a,
    m = e.transitionName,
    g = e.animation,
    b = e.align,
    w = e.placement,
    k = void 0   == =  w ? "bottomLeft" : w,
    C = e.placements,
    E = void 0   == =  C ? d.default : C,
    x = e.getPopupContainer,
    _ = e.showAction,
    O = e.hideAction,
    P = e.overlayClassName,
    M = e.overlayStyle,
    S = e.visible,
    N = e.trigger,
    D = void 0   == =  N ? ["hover"] : N,
    j = e.autoFocus,
    T = (0, u.default)(e, h),
    R = c.useState(),
    A = (0, l.default)(R, 2),
    I = A[0],
    W = A[1],
    K = "visible" in e ? S : I,
    L = c.useRef(null);
    c.useImperativeHandle(t, (function() {

        return L.current
    }));
var F = c.useRef(null),
V = "".concat(y, "-menu");
(0, p.default)({

    visible: K,
    setTriggerVisible: W,
    triggerRef: L,
    menuRef: F,
    onVisibleChange: e.onVisibleChange,
    autoFocus: j
});
var H,
B,
U,
z,
Y,
G,
X = function() {

    var t = e.overlay;
    return "function"  ==  typeof t ? t() : t
},
$ = function(t) {

    var n = e.onOverlayClick,
    r = X().props;
    W(!1),
    n  &&  n(t),
    r.onClick  &&  r.onClick(t)
},
q = function() {

    var e,
    t = X(),
    n = (0, v.composeRef)(F, t.ref),
    a = (e = {

        prefixCls: V
    }, (0, i.default)(e, "data-dropdown-inject", !0), (0, i.default)(e, "onClick", $), (0, i.default)(e, "ref", (0, v.supportRef)(t) ? n : void 0), e);
return "string"  ==  typeof t.type  &&  (delete a.prefixCls, delete a["data-dropdown-inject"]),
c.createElement(c.Fragment, null, r  &&  c.createElement("div", {

    className: "".concat(y, "-arrow")
}), c.cloneElement(t, a))
},
Q = O;
return Q  ||  -1   == =  D.indexOf("contextMenu")  ||  (Q = ["click"]),
c.createElement(s.default, (0, o.default)((0, o.default)({

    builtinPlacements: E
}, T), {
}, {

prefixCls: y,
ref: L,
popupClassName: (0, f.default)(P, (0, i.default)({
}, "".concat(y, "-show-arrow"), r)),
popupStyle: M,
action: D,
showAction: _,
hideAction: Q  ||  [],
popupPlacement: k,
popupAlign: b,
popupTransitionName: m,
popupAnimation: g,
popupVisible: K,
stretch: (Y = e.minOverlayWidthMatchTrigger, G = e.alignPoint, ("minOverlayWidthMatchTrigger" in e ? Y : !G) ? "minWidth" : ""),
popup: "function"  ==  typeof e.overlay ? q : q(),
onPopupVisibleChange: function(t) {

    var n = e.onVisibleChange;
    W(t), "function"  ==  typeof n  &&  n(t)
},
getPopupContainer: x
}), (B = e.children, U = B.props ? B.props : {
}, z = (0, f.default)(U.className, void 0  ! ==   (H = e.openClassName) ? H : "".concat(y, "-open")), K  &&  B ? c.cloneElement(B, {

className: z
}) : B))
}
t.default = c.forwardRef(y)
}
