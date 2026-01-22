/**
 * Module: module_23883
 * Original ID: 23883
 */

(e, n, t) => {

    "use strict";
    var r = t(836596),
    a = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = a(t(797560)),
i = a(t(332541)),
l = r(t(304883)),
c = a(t(883746)),
s = a(t(166861)),
u = r(t(165367)),
d = t(131685),
f = a(t(842804)),
p = a(t(905241)),
m = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
h = "SECRET_COMBOBOX_MODE_DO_NOT_USE",
b = function(e, n) {

    var t,
    r,
    a = e.prefixCls,
    b = e.bordered,
    g = void 0   == =  b  ||  b,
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
    j = m(e, ["prefixCls", "bordered", "className", "getPopupContainer", "dropdownClassName", "listHeight", "listItemHeight", "size", "notFoundContent", "transitionName"]),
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
        if ("combobox"  ! ==   e) return e   == =  h ? "combobox" : e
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
g = l.forwardRef(b);
g.SECRET_COMBOBOX_MODE_DO_NOT_USE = h,
g.Option = u.Option,
g.OptGroup = u.OptGroup;
var v = g;
n.default = v
}
