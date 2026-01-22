/**
 * Module: module_895507
 * Original ID: 895507
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(336441)),
i = r(n(1244)),
l = r(n(103002)),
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
s = r(n(56484)),
f = n(51606),
d = r(n(275721));
var p = function(e, t) {

    var n = e.overlayClassName,
    r = e.trigger,
    a = void 0   == =  r ? ["hover"] : r,
    p = e.mouseEnterDelay,
    v = void 0   == =  p ? 0 : p,
    h = e.mouseLeaveDelay,
    y = void 0   == =  h ? .1 : h,
    m = e.overlayStyle,
    g = e.prefixCls,
    b = void 0   == =  g ? "rc-tooltip" : g,
    w = e.children,
    k = e.onVisibleChange,
    C = e.afterVisibleChange,
    E = e.transitionName,
    x = e.animation,
    _ = e.placement,
    O = void 0   == =  _ ? "right" : _,
    P = e.align,
    M = void 0   == =  P ? {
    } : P,
S = e.destroyTooltipOnHide,
N = void 0  ! ==   S  &&  S,
D = e.defaultVisible,
j = e.getTooltipContainer,
T = e.overlayInnerStyle,
R = (0, l.default)(e, ["overlayClassName", "trigger", "mouseEnterDelay", "mouseLeaveDelay", "overlayStyle", "prefixCls", "children", "onVisibleChange", "afterVisibleChange", "transitionName", "animation", "placement", "align", "destroyTooltipOnHide", "defaultVisible", "getTooltipContainer", "overlayInnerStyle"]),
A = (0, u.useRef)(null);
(0, u.useImperativeHandle)(t, (function() {

    return A.current
}));
var I = (0, i.default)({
}, R);
"visible" in e  &&  (I.popupVisible = e.visible);
var W = !1,
K = !1;
if ("boolean"  ==  typeof N) W = N;
else if (N  &&  "object"   == =  (0, o.default)(N)) {

    var L = N.keepParent;
    W = !0   == =  L,
    K = !1   == =  L
}
return c.createElement(s.default, Object.assign({

    popupClassName: n,
    prefixCls: b,
    popup: function() {

        var t = e.arrowContent,
        n = void 0   == =  t ? null : t,
        r = e.overlay,
        a = e.id;
        return [c.createElement("div", {

                className: "".concat(b, "-arrow"),
                key: "arrow"
            }, n), c.createElement(d.default, {

            key: "content",
            prefixCls: b,
            id: a,
            overlay: r,
            overlayInnerStyle: T
        })]
},
action: a,
builtinPlacements: f.placements,
popupPlacement: O,
ref: A,
popupAlign: M,
getPopupContainer: j,
onPopupVisibleChange: k,
afterPopupVisibleChange: C,
popupTransitionName: E,
popupAnimation: x,
defaultPopupVisible: D,
destroyPopupOnHide: W,
autoDestroy: K,
mouseLeaveDelay: y,
popupStyle: m,
mouseEnterDelay: v
}, I), w)
};
t.default = (0, u.forwardRef)(p)
}
