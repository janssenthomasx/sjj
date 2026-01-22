/**
 * Module: module_503298
 * Original ID: 503298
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
i = r(t(564919)),
l = h(t(304883)),
c = h(t(466675)),
s = r(t(166861)),
u = r(t(877451)),
d = t(367524),
f = r(t(95915)),
p = r(t(345421)),
m = r(t(623736));

function h(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return (h = function(e, n) {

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
var b = l.forwardRef((function(e, n) {

    var t, r = l.useContext(d.ConfigContext),
    a = r.getPrefixCls,
    u = r.direction,
    f = r.virtual,
    h = e.prefixCls,
    b = e.className,
    g = e.showIcon,
    v = e.showLine,
    y = e.switcherIcon,
    w = e.blockNode,
    x = e.children,
    k = e.checkable,
    O = e.selectable,
    E = a("tree", h),
    C = (0, i.default)((0, i.default)({
    }, e), {

    showLine: Boolean(v),
    dropIndicatorRender: m.default
});
return l.createElement(c.default, (0, i.default)({

    itemHeight: 20,
    ref: n,
    virtual: f
}, C, {

prefixCls: E,
className: (0, s.default)((t = {
}, (0, o.default)(t, "".concat(E, "-icon-hide"), !g), (0, o.default)(t, "".concat(E, "-block-node"), w), (0, o.default)(t, "".concat(E, "-unselectable"), !O), (0, o.default)(t, "".concat(E, "-rtl"), "rtl"   == =  u), t), b),
direction: u,
checkable: k ? l.createElement("span", {

    className: "".concat(E, "-checkbox-inner")
}) : k,
selectable: O,
switcherIcon: function(e) {

    return (0, p.default)(E, y, v, e)
}
}), x)
}));
b.TreeNode = c.TreeNode,
b.DirectoryTree = u.default,
b.defaultProps = {

    checkable: !1,
    selectable: !0,
    showIcon: !1,
    motion: (0, i.default)((0, i.default)({
    }, f.default), {

    motionAppear: !1
}),
blockNode: !1
};
n.default = b
}
