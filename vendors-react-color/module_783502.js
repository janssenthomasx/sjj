/**
 * Module: module_783502
 * Original ID: 783502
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
d = r(n(34067));
var p = ["arrow",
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
    "trigger"];

function v(e, t) {

    var n = e.arrow,
    r = void 0  ! ==   n  &&  n,
    a = e.prefixCls,
    v = void 0   == =  a ? "rc-dropdown" : a,
    h = e.transitionName,
    y = e.animation,
    m = e.align,
    g = e.placement,
    b = void 0   == =  g ? "bottomLeft" : g,
    w = e.placements,
    k = void 0   == =  w ? d.default : w,
    C = e.getPopupContainer,
    E = e.showAction,
    x = e.hideAction,
    _ = e.overlayClassName,
    O = e.overlayStyle,
    P = e.visible,
    M = e.trigger,
    S = void 0   == =  M ? ["hover"] : M,
    N = (0, u.default)(e, p),
    D = c.useState(),
    j = (0, l.default)(D, 2),
    T = j[0],
    R = j[1],
    A = "visible" in e ? P : T,
    I = c.useRef(null);
    c.useImperativeHandle(t, (function() {

        return I.current
    }));
var W,
K,
L,
F,
V,
H,
B = function() {

    var t = e.overlay;
    return "function"  ==  typeof t ? t() : t
},
U = function(t) {

    var n = e.onOverlayClick,
    r = B().props;
    R(!1),
    n  &&  n(t),
    r.onClick  &&  r.onClick(t)
},
z = function() {

    var e = B(),
    t = {

        prefixCls: "".concat(v, "-menu"),
        onClick: U
    };
return "string"  ==  typeof e.type  &&  delete t.prefixCls,
c.createElement(c.Fragment, null, r  &&  c.createElement("div", {

    className: "".concat(v, "-arrow")
}), c.cloneElement(e, t))
},
Y = x;
return Y  ||  -1   == =  S.indexOf("contextMenu")  ||  (Y = ["click"]),
c.createElement(s.default, (0, i.default)((0, i.default)({

    builtinPlacements: k
}, N), {
}, {

prefixCls: v,
ref: I,
popupClassName: (0, f.default)(_, (0, o.default)({
}, "".concat(v, "-show-arrow"), r)),
popupStyle: O,
action: S,
showAction: E,
hideAction: Y  ||  [],
popupPlacement: b,
popupAlign: m,
popupTransitionName: h,
popupAnimation: y,
popupVisible: A,
stretch: (V = e.minOverlayWidthMatchTrigger, H = e.alignPoint, ("minOverlayWidthMatchTrigger" in e ? V : !H) ? "minWidth" : ""),
popup: "function"  ==  typeof e.overlay ? z : z(),
onPopupVisibleChange: function(t) {

    var n = e.onVisibleChange;
    R(t), "function"  ==  typeof n  &&  n(t)
},
getPopupContainer: C
}), (K = e.children, L = K.props ? K.props : {
}, F = (0, f.default)(L.className, void 0  ! ==   (W = e.openClassName) ? W : "".concat(v, "-open")), A  &&  K ? c.cloneElement(K, {

className: F
}) : K))
}
t.default = c.forwardRef(v)
}
