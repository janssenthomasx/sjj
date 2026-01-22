/**
 * Module: module_632644
 * Original ID: 632644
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
l = r(t(33557)),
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
s = r(t(166861)),
u = r(t(606595)),
d = r(t(827035)),
f = r(t(77166)),
p = t(367524),
m = t(109961),
h = r(t(348796));
var b = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
g = new RegExp("^(".concat(m.PresetColorTypes.join("|"), ")(-inverse)?$")),
v = new RegExp("^(".concat(m.PresetStatusColorTypes.join("|"), ")$")),
y = function(e, n) {

    var t,
    r = e.prefixCls,
    a = e.className,
    f = e.style,
    m = e.children,
    y = e.icon,
    w = e.color,
    x = e.onClose,
    k = e.closeIcon,
    O = e.closable,
    E = void 0  ! ==   O  &&  O,
    C = b(e, ["prefixCls", "className", "style", "children", "icon", "color", "onClose", "closeIcon", "closable"]),
    P = c.useContext(p.ConfigContext),
    _ = P.getPrefixCls,
    M = P.direction,
    j = c.useState(!0),
    S = (0, l.default)(j, 2),
    N = S[0],
    I = S[1];
    c.useEffect((function() {

        "visible" in C  &&  I(C.visible)
    }), [C.visible]);
var T = function() {

    return !!w  &&  (g.test(w)  ||  v.test(w))
},
D = (0, i.default)({

    backgroundColor: w  &&  !T() ? w : void 0
}, f),
R = T(),
z = _("tag", r),
A = (0, s.default)(z, (t = {
}, (0, o.default)(t, "".concat(z, "-").concat(w), R), (0, o.default)(t, "".concat(z, "-has-color"), w  &&  !R), (0, o.default)(t, "".concat(z, "-hidden"), !N), (0, o.default)(t, "".concat(z, "-rtl"), "rtl"   == =  M), t), a),
W = function(e) {

    e.stopPropagation(),
    x  &&  x(e),
    e.defaultPrevented  ||  "visible" in C  ||  I(!1)
},
L = "onClick" in C  ||  m  &&  "a"   == =  m.type,
F = (0, u.default)(C, ["visible"]),
B = y  ||  null,
U = B ? c.createElement(c.Fragment, null, B, c.createElement("span", null, m)) : m,
H = c.createElement("span", (0, i.default)({
}, F, {

ref: n,
className: A,
style: D
}), U, E ? k ? c.createElement("span", {

className: "".concat(z, "-close-icon"),
onClick: W
}, k) : c.createElement(d.default, {

className: "".concat(z, "-close-icon"),
onClick: W
}) : null);
return L ? c.createElement(h.default, null, H) : H
},
w = c.forwardRef(y);
w.displayName = "Tag",
w.CheckableTag = f.default;
n.default = w
}
