/**
 * Module: module_22289
 * Original ID: 22289
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(336441)),
i = r(t(446170)),
l = r(t(564919)),
c = r(t(33557)),
s = m(t(304883)),
u = m(t(250708)),
d = r(t(166861)),
f = r(t(800705)),
p = t(367524);

function m(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return (m = function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o, i, l = {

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
})(e, n)
}
var h = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
b = s.forwardRef((function(e, n) {

    var t, r = s.useContext(p.ConfigContext),
    a = r.getPrefixCls,
    m = r.direction,
    b = r.getPopupContainer,
    g = s.useState({
    }),
v = (0, c.default)(g, 2),
y = v[0],
w = v[1],
x = function(e, n) {

    w((function(t) {

        return (0, l.default)((0, l.default)({
        }, t), (0, i.default)({
    }, e, n))
}))
},
k = function(e, n) {

    return e  ||  (n ? "rtl"   == =  m ? "left" : "right" : "top")
},
O = function(n) {

    var t = n.tooltipPrefixCls,
    r = n.prefixCls,
    a = n.info,
    o = a.value,
    i = a.dragging,
    c = a.index,
    d = h(a, ["value", "dragging", "index"]),
    p = e.tipFormatter,
    m = e.tooltipVisible,
    g = e.tooltipPlacement,
    v = e.getTooltipPopupContainer,
    w = e.vertical,
    O = !!p  &&  (y[c]  ||  i),
    E = m  ||  void 0   == =  m  &&  O;
    return s.createElement(f.default, {

        prefixCls: t,
        title: p ? p(o) : "",
        visible: E,
        placement: k(g, w),
        transitionName: "zoom-down",
        key: c,
        overlayClassName: "".concat(r, "-tooltip"),
        getPopupContainer: v  ||  b
    }, s.createElement(u.Handle, (0, l.default)({
}, d, {

value: o,
onMouseEnter: function() {

    return x(c, !0)
},
onMouseLeave: function() {

    return x(c, !1)
}
})))
},
E = e.prefixCls,
C = e.tooltipPrefixCls,
P = e.range,
_ = e.className,
M = h(e, ["prefixCls", "tooltipPrefixCls", "range", "className"]),
j = a("slider", E),
S = a("tooltip", C),
N = (0, d.default)(_, (0, i.default)({
}, "".concat(j, "-rtl"), "rtl"   == =  m));
return "rtl"  ! ==   m  ||  M.vertical  ||  (M.reverse = !M.reverse), "object"   == =  (0, o.default)(P)  &&  (t = P.draggableTrack), P ? s.createElement(u.Range, (0, l.default)({
}, M, {

step: M.step,
draggableTrack: t,
className: N,
ref: n,
handle: function(e) {

    return O({

        tooltipPrefixCls: S,
        prefixCls: j,
        info: e
    })
},
prefixCls: j
})) : s.createElement(u.default, (0, l.default)({
}, M, {

step: M.step,
className: N,
ref: n,
handle: function(e) {

    return O({

        tooltipPrefixCls: S,
        prefixCls: j,
        info: e
    })
},
prefixCls: j
}))
}));
b.displayName = "Slider",
b.defaultProps = {

    tipFormatter: function(e) {

        return "number"  ==  typeof e ? e.toString() : ""
    }
};
n.default = b
}
