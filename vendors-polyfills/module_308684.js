/**
 * Module: module_308684
 * Original ID: 308684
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
l = m(t(304883)),
c = r(t(606595)),
s = r(t(166861)),
u = m(t(165367)),
d = t(367524),
f = r(t(49229)),
p = r(t(552160));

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
b = "SECRET_COMBOBOX_MODE_DO_NOT_USE",
g = function(e, n) {

    var t,
    r,
    a = e.prefixCls,
    m = e.bordered,
    g = void 0   == =  m  ||  m,
    v = e.className,
    y = e.getPopupContainer,
    w = e.dropdownClassName,
    x = e.listHeight,
    k = void 0   == =  x ? 256 : x,
    O = e.listItemHeight,
    E = void 0   == =  O ? 24 : O,
    C = e.size,
    P = e.notFoundContent,
    _ = e.transitionName,
    M = void 0   == =  _ ? "slide-up" : _,
    j = h(e, ["prefixCls", "bordered", "className", "getPopupContainer", "dropdownClassName", "listHeight", "listItemHeight", "size", "notFoundContent", "transitionName"]),
    S = l.useContext(d.ConfigContext),
    N = S.getPopupContainer,
    I = S.getPrefixCls,
    T = S.renderEmpty,
    D = S.direction,
    R = S.virtual,
    z = S.dropdownMatchSelectWidth,
    A = l.useContext(p.default),
    W = I("select", a),
    L = l.useMemo((function() {

        var e = j.mode;
        if ("combobox"  ! ==   e) return e   == =  b ? "combobox" : e
    }), [j.mode]),
F = "multiple"   == =  L  ||  "tags"   == =  L;
r = void 0  ! ==   P ? P : "combobox"   == =  L ? null : T("Select");
var B = (0, f.default)((0, i.default)((0, i.default)({
}, j), {

multiple: F,
prefixCls: W
})),
U = B.suffixIcon,
H = B.itemIcon,
Y = B.removeIcon,
X = B.clearIcon,
q = (0, c.default)(j, ["suffixIcon", "itemIcon"]),
V = (0, s.default)(w, (0, o.default)({
}, "".concat(W, "-dropdown-").concat(D), "rtl"   == =  D)),
K = C  ||  A,
$ = (0, s.default)((t = {
}, (0, o.default)(t, "".concat(W, "-lg"), "large"   == =  K), (0, o.default)(t, "".concat(W, "-sm"), "small"   == =  K), (0, o.default)(t, "".concat(W, "-rtl"), "rtl"   == =  D), (0, o.default)(t, "".concat(W, "-borderless"), !g), t), v);
return l.createElement(u.default, (0, i.default)({

    ref: n,
    virtual: R,
    dropdownMatchSelectWidth: z
}, q, {

transitionName: M,
listHeight: k,
listItemHeight: E,
mode: L,
prefixCls: W,
direction: D,
inputIcon: U,
menuItemSelectedIcon: H,
removeIcon: Y,
clearIcon: X,
notFoundContent: r,
className: $,
getPopupContainer: y  ||  N,
dropdownClassName: V
}))
},
v = l.forwardRef(g);
v.SECRET_COMBOBOX_MODE_DO_NOT_USE = b,
v.Option = u.Option,
v.OptGroup = u.OptGroup;
n.default = v
}
