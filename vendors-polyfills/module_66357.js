/**
 * Module: module_66357
 * Original ID: 66357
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
i = r(t(33557)),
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
c = r(t(166861)),
s = r(t(458984)),
u = r(t(722592)),
d = t(367524),
f = r(t(731824));
var p = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
m = u.default.Group,
h = function(e) {

    var n = l.useContext(d.ConfigContext),
    t = n.getPopupContainer,
    r = n.getPrefixCls,
    a = n.direction,
    h = e.prefixCls,
    b = e.type,
    g = e.disabled,
    v = e.onClick,
    y = e.htmlType,
    w = e.children,
    x = e.className,
    k = e.overlay,
    O = e.trigger,
    E = e.align,
    C = e.visible,
    P = e.onVisibleChange,
    _ = e.placement,
    M = e.getPopupContainer,
    j = e.href,
    S = e.icon,
    N = void 0   == =  S ? l.createElement(s.default, null) : S,
    I = e.title,
    T = e.buttonsRender,
    D = p(e, ["prefixCls", "type", "disabled", "onClick", "htmlType", "children", "className", "overlay", "trigger", "align", "visible", "onVisibleChange", "placement", "getPopupContainer", "href", "icon", "title", "buttonsRender"]),
    R = r("dropdown-button", h),
    z = {

        align: E,
        overlay: k,
        disabled: g,
        trigger: g ? [] : O,
        onVisibleChange: P,
        getPopupContainer: M  ||  t
    };
"visible" in e  &&  (z.visible = C),
z.placement = "placement" in e ? _ : "rtl"   == =  a ? "bottomLeft" : "bottomRight";
var A = T([l.createElement(u.default, {

        type: b,
        disabled: g,
        onClick: v,
        htmlType: y,
        href: j,
        title: I
    }, w), l.createElement(u.default, {

    type: b,
    icon: N
})]),
W = (0, i.default)(A, 2),
L = W[0],
F = W[1];
return l.createElement(m, (0, o.default)({
}, D, {

className: (0, c.default)(R, x)
}), L, l.createElement(f.default, z, F))
};
h.__ANT_BUTTON = !0,
h.defaultProps = {

    type: "default",
    buttonsRender: function(e) {

        return e
    }
};
n.default = h
}
