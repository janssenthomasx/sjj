/**
 * Module: module_376511
 * Original ID: 376511
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(336441)),
l = r(n(1244)),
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
s = c,
f = r(n(56484)),
d = n(907426),
p = r(n(118566));
var v = ["overlayClassName",
    "trigger",
    "mouseEnterDelay",
    "mouseLeaveDelay",
    "overlayStyle",
    "prefixCls",
    "children",
    "onVisibleChange",
    "afterVisibleChange",
    "transitionName",
    "animation",
    "motion",
    "placement",
    "align",
    "destroyTooltipOnHide",
    "defaultVisible",
    "getTooltipContainer",
    "overlayInnerStyle",
    "arrowContent",
    "overlay",
    "id",
    "showArrow"],
h = function(e, t) {

    var n = e.overlayClassName,
    r = e.trigger,
    a = void 0   == =  r ? ["hover"] : r,
    h = e.mouseEnterDelay,
    y = void 0   == =  h ? 0 : h,
    m = e.mouseLeaveDelay,
    g = void 0   == =  m ? .1 : m,
    b = e.overlayStyle,
    w = e.prefixCls,
    k = void 0   == =  w ? "rc-tooltip" : w,
    C = e.children,
    E = e.onVisibleChange,
    x = e.afterVisibleChange,
    _ = e.transitionName,
    O = e.animation,
    P = e.motion,
    M = e.placement,
    S = void 0   == =  M ? "right" : M,
    N = e.align,
    D = void 0   == =  N ? {
    } : N,
j = e.destroyTooltipOnHide,
T = void 0  ! ==   j  &&  j,
R = e.defaultVisible,
A = e.getTooltipContainer,
I = e.overlayInnerStyle,
W = e.arrowContent,
K = e.overlay,
L = e.id,
F = e.showArrow,
V = void 0   == =  F  ||  F,
H = (0, u.default)(e, v),
B = (0, c.useRef)(null);
(0, c.useImperativeHandle)(t, (function() {

    return B.current
}));
var U = (0, l.default)({
}, H);
"visible" in e  &&  (U.popupVisible = e.visible);
var z = !1,
Y = !1;
if ("boolean"  ==  typeof T) z = T;
else if (T  &&  "object"   == =  (0, i.default)(T)) {

    var G = T.keepParent;
    z = !0   == =  G,
    Y = !1   == =  G
}
return s.createElement(f.default, (0, o.default)({

    popupClassName: n,
    prefixCls: k,
    popup: function() {

        return s.createElement(p.default, {

            showArrow: V,
            arrowContent: W,
            key: "content",
            prefixCls: k,
            id: L,
            overlayInnerStyle: I
        }, K)
},
action: a,
builtinPlacements: d.placements,
popupPlacement: S,
ref: B,
popupAlign: D,
getPopupContainer: A,
onPopupVisibleChange: E,
afterPopupVisibleChange: x,
popupTransitionName: _,
popupAnimation: O,
popupMotion: P,
defaultPopupVisible: R,
destroyPopupOnHide: z,
autoDestroy: Y,
mouseLeaveDelay: g,
popupStyle: b,
mouseEnterDelay: y
}, U), C)
};
t.default = (0, c.forwardRef)(h)
}
