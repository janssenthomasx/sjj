/**
 * Module: module_731824
 * Original ID: 731824
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(564919)),
i = r(t(446170)),
l = function(e, n) {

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
c = r(t(229715)),
s = r(t(166861)),
u = r(t(773105)),
d = r(t(66357)),
f = t(367524),
p = r(t(420020)),
m = t(784745),
h = t(608650);
(0, m.tuple)("topLeft", "topCenter", "topRight", "bottomLeft", "bottomCenter", "bottomRight");
var b = function(e) {

    var n,
    t,
    r,
    a,
    d = l.useContext(f.ConfigContext),
    m = d.getPopupContainer,
    b = d.getPrefixCls,
    g = d.direction,
    v = e.arrow,
    y = e.prefixCls,
    w = e.children,
    x = e.trigger,
    k = e.disabled,
    O = e.getPopupContainer,
    E = e.overlayClassName,
    C = b("dropdown", y),
    P = l.Children.only(w),
    _ = (0, h.cloneElement)(P, {

        className: (0, s.default)("".concat(C, "-trigger"), (0, i.default)({
        }, "".concat(C, "-rtl"), "rtl"   == =  g), P.props.className),
    disabled: k
}),
M = (0, s.default)(E, (0, i.default)({
}, "".concat(C, "-rtl"), "rtl"   == =  g)),
j = k ? [] : x;
return j  &&  -1  ! ==   j.indexOf("contextMenu")  &&  (n = !0),
l.createElement(c.default, (0, o.default)({

    arrow: v,
    alignPoint: n
}, e, {

overlayClassName: M,
prefixCls: C,
getPopupContainer: O  ||  m,
transitionName: (t = e.placement, r = void 0   == =  t ? "" : t, a = e.transitionName, void 0  ! ==   a ? a : r.indexOf("top")  >=  0 ? "slide-down" : "slide-up"),
trigger: j,
overlay: function() {

    return function(n) {

        var t, r = e.overlay;
        t = "function"  ==  typeof r ? r() : r;
        var a = (t = l.Children.only("string"  ==  typeof t ? l.createElement("span", null, t) : t)).props;
        (0, p.default)(!a.mode  ||  "vertical"   == =  a.mode, "Dropdown", 'mode="'.concat(a.mode, "\" is not supported for Dropdown's Menu."));
        var o = a.selectable,
        i = void 0  ! ==   o  &&  o,
        c = a.focusable,
        s = void 0   == =  c  ||  c,
        d = l.createElement("span", {

            className: "".concat(n, "-menu-submenu-arrow")
        }, l.createElement(u.default, {

        className: "".concat(n, "-menu-submenu-arrow-icon")
    }));
return "string"  ==  typeof t.type ? t : (0, h.cloneElement)(t, {

    mode: "vertical",
    selectable: i,
    focusable: s,
    expandIcon: d
})
}(C)
},
placement: function() {

    var n = e.placement;
    return void 0  ! ==   n ? n : "rtl"   == =  g ? "bottomRight" : "bottomLeft"
}()
}), _)
};
b.Button = d.default,
b.defaultProps = {

    mouseEnterDelay: .15,
    mouseLeaveDelay: .1
};
n.default = b
}
