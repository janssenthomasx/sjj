/**
 * Module: module_214799
 * Original ID: 214799
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
Object.defineProperty(n, "TreeNode", {

    enumerable: !0,
    get: function() {

        return c.TreeNode
    }
}),
n.default = void 0;
var o = r(t(564919)),
i = r(t(446170)),
l = b(t(304883)),
c = b(t(202725)),
s = r(t(166861)),
u = r(t(606595)),
d = t(367524),
f = r(t(420020)),
p = r(t(49229)),
m = r(t(345421)),
h = r(t(552160));

function b(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return (b = function(e, n) {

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
var g = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
v = function(e, n) {

    var t,
    r = e.prefixCls,
    a = e.size,
    b = e.bordered,
    v = void 0   == =  b  ||  b,
    y = e.className,
    w = e.treeCheckable,
    x = e.multiple,
    k = e.listHeight,
    O = void 0   == =  k ? 256 : k,
    E = e.listItemHeight,
    C = void 0   == =  E ? 26 : E,
    P = e.notFoundContent,
    _ = e.switcherIcon,
    M = e.treeLine,
    j = e.getPopupContainer,
    S = e.dropdownClassName,
    N = e.treeIcon,
    I = void 0  ! ==   N  &&  N,
    T = e.transitionName,
    D = void 0   == =  T ? "slide-up" : T,
    R = e.choiceTransitionName,
    z = void 0   == =  R ? "" : R,
    A = g(e, ["prefixCls", "size", "bordered", "className", "treeCheckable", "multiple", "listHeight", "listItemHeight", "notFoundContent", "switcherIcon", "treeLine", "getPopupContainer", "dropdownClassName", "treeIcon", "transitionName", "choiceTransitionName"]),
    W = l.useContext(d.ConfigContext),
    L = W.getPopupContainer,
    F = W.getPrefixCls,
    B = W.renderEmpty,
    U = W.direction,
    H = W.virtual,
    Y = W.dropdownMatchSelectWidth,
    X = l.useContext(h.default);
    (0, f.default)(!1  ! ==   x  ||  !w, "TreeSelect", "`multiple` will alway be `true` when `treeCheckable` is true");
    var q,
    V = F("select", r),
    K = F("select-tree", r),
    $ = F("tree-select", r),
    Z = (0, s.default)(S, "".concat($, "-dropdown"), (0, i.default)({
    }, "".concat($, "-dropdown-rtl"), "rtl"   == =  U)),
G = !(!w  &&  !x),
J = (0, p.default)((0, o.default)((0, o.default)({
}, A), {

multiple: G,
prefixCls: V
})),
Q = J.suffixIcon,
ee = J.removeIcon,
ne = J.clearIcon;
q = void 0  ! ==   P ? P : B("Select");
var te = (0, u.default)(A, ["suffixIcon", "itemIcon", "removeIcon", "clearIcon", "switcherIcon"]),
re = a  ||  X,
ae = (0, s.default)(!r  &&  $, (t = {
}, (0, i.default)(t, "".concat(V, "-lg"), "large"   == =  re), (0, i.default)(t, "".concat(V, "-sm"), "small"   == =  re), (0, i.default)(t, "".concat(V, "-rtl"), "rtl"   == =  U), (0, i.default)(t, "".concat(V, "-borderless"), !v), t), y);
return l.createElement(c.default, (0, o.default)({

    virtual: H,
    dropdownMatchSelectWidth: Y
}, te, {

ref: n,
prefixCls: V,
className: ae,
listHeight: O,
listItemHeight: C,
treeCheckable: w ? l.createElement("span", {

    className: "".concat(V, "-tree-checkbox-inner")
}) : w,
inputIcon: Q,
multiple: x,
removeIcon: ee,
clearIcon: ne,
switcherIcon: function(e) {

    return (0, m.default)(K, _, M, e)
},
showTreeIcon: I,
notFoundContent: q,
getPopupContainer: j  ||  L,
treeMotion: null,
dropdownClassName: Z,
choiceTransitionName: z,
transitionName: D
}))
},
y = l.forwardRef(v);
y.TreeNode = c.TreeNode,
y.SHOW_ALL = c.SHOW_ALL,
y.SHOW_PARENT = c.SHOW_PARENT,
y.SHOW_CHILD = c.SHOW_CHILD;
n.default = y
}
