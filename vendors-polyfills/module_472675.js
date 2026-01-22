/**
 * Module: module_472675
 * Original ID: 472675
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(446170)),
i = r(t(33557)),
l = r(t(564919)),
c = function(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = n ? r : t) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, n)
}(t(304883)),
s = r(t(255556)),
u = r(t(166861)),
d = r(t(687363)),
f = t(608650),
p = t(367524),
m = t(109961);
var h = new RegExp("^(".concat(m.PresetColorTypes.join("|"), ")(-inverse)?$"));

function b(e, n) {

    var t = e.type;
    if ((!0   == =  t.__ANT_BUTTON  ||  !0   == =  t.__ANT_SWITCH  ||  !0   == =  t.__ANT_CHECKBOX  ||  "button"   == =  e.type)  &&  e.props.disabled) {

        var r = function(e, n) {

            var t = {
            },
        r = (0, l.default)({
        }, e);
    return n.forEach((function(n) {

        e  &&  n in e  &&  (t[n] = e[n], delete r[n])
    })),
{

    picked: t,
    omitted: r
}
}(e.props.style, ["position", "left", "right", "top", "bottom", "float", "display", "zIndex"]),
a = r.picked,
o = r.omitted,
i = (0, l.default)((0, l.default)({

    display: "inline-block"
}, a), {

cursor: "not-allowed",
width: e.props.block ? "100%" : null
}),
s = (0, l.default)((0, l.default)({
}, o), {

pointerEvents: "none"
}),
d = (0, f.cloneElement)(e, {

    style: s,
    className: null
});
return c.createElement("span", {

    style: i,
    className: (0, u.default)(e.props.className, "".concat(n, "-disabled-compatible-wrapper"))
}, d)
}
return e
}
var g = c.forwardRef((function(e, n) {

    var t, r = c.useContext(p.ConfigContext),
    a = r.getPopupContainer,
    m = r.getPrefixCls,
    g = r.direction,
    v = c.useState(!!e.visible  ||  !!e.defaultVisible),
    y = (0, i.default)(v, 2),
    w = y[0],
    x = y[1];
    c.useEffect((function() {

        "visible" in e  &&  x(e.visible)
    }), [e.visible]);
var k = function() {

    var n = e.title,
    t = e.overlay;
    return !n  &&  !t  &&  0  ! ==   n
},
O = function() {

    var n = e.builtinPlacements,
    t = e.arrowPointAtCenter,
    r = e.autoAdjustOverflow;
    return n  ||  (0, d.default)({

        arrowPointAtCenter: t,
        autoAdjustOverflow: r
    })
},
E = e.prefixCls,
C = e.openClassName,
P = e.getPopupContainer,
_ = e.getTooltipContainer,
M = e.overlayClassName,
j = e.color,
S = e.overlayInnerStyle,
N = e.children,
I = m("tooltip", E),
T = w;
!("visible" in e)  &&  k()  &&  (T = !1);
var D, R, z, A = b((0, f.isValidElement)(N) ? N : c.createElement("span", null, N), I),
W = A.props,
L = (0, u.default)(W.className, (0, o.default)({
}, C  ||  "".concat(I, "-open"), !0)),
F = (0, u.default)(M, (t = {
}, (0, o.default)(t, "".concat(I, "-rtl"), "rtl"   == =  g), (0, o.default)(t, "".concat(I, "-").concat(j), j  &&  h.test(j)), t)),
B = S;
return j  &&  !h.test(j)  &&  (B = (0, l.default)((0, l.default)({
}, S), {

background: j
}), D = {

background: j
}), c.createElement(s.default, (0, l.default)({
}, e, {

prefixCls: I,
overlayClassName: F,
getTooltipContainer: P  ||  _  ||  a,
ref: n,
builtinPlacements: O(),
overlay: (R = e.title, z = e.overlay, 0   == =  R ? R : z  ||  R  ||  ""),
visible: T,
onVisibleChange: function(n) {

    "visible" in e  ||  x(!k()  &&  n), e.onVisibleChange  &&  !k()  &&  e.onVisibleChange(n)
},
onPopupAlign: function(e, n) {

    var t = O(),
    r = Object.keys(t).filter((function(e) {

        return t[e].points[0]   == =  n.points[0]  &&  t[e].points[1]   == =  n.points[1]
    }))[0];
if (r) {

    var a = e.getBoundingClientRect(),
    o = {

        top: "50%",
        left: "50%"
    };
r.indexOf("top")  >=  0  ||  r.indexOf("Bottom")  >=  0 ? o.top = "".concat(a.height - n.offset[1], "px") : (r.indexOf("Top")  >=  0  ||  r.indexOf("bottom")  >=  0)  &&  (o.top = "".concat(-n.offset[1], "px")), r.indexOf("left")  >=  0  ||  r.indexOf("Right")  >=  0 ? o.left = "".concat(a.width - n.offset[0], "px") : (r.indexOf("right")  >=  0  ||  r.indexOf("Left")  >=  0)  &&  (o.left = "".concat(-n.offset[0], "px")), e.style.transformOrigin = "".concat(o.left, " ").concat(o.top)
}
},
overlayInnerStyle: B,
arrowContent: c.createElement("span", {

    className: "".concat(I, "-arrow-content"),
    style: D
})
}), T ? (0, f.cloneElement)(A, {

className: L
}) : A)
}));
g.displayName = "Tooltip",
g.defaultProps = {

    placement: "top",
    transitionName: "zoom-big-fast",
    mouseEnterDelay: .1,
    mouseLeaveDelay: .1,
    arrowPointAtCenter: !1,
    autoAdjustOverflow: !0
};
n.default = g
}
