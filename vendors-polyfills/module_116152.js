/**
 * Module: module_116152
 * Original ID: 116152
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
c = r(t(67580)),
s = r(t(166861)),
u = r(t(482435)),
d = r(t(348796)),
f = t(367524),
p = r(t(552160)),
m = r(t(420020));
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
b = l.forwardRef((function(e, n) {

    var t, r = e.prefixCls,
    a = e.size,
    b = e.loading,
    g = e.className,
    v = void 0   == =  g ? "" : g,
    y = e.disabled,
    w = h(e, ["prefixCls", "size", "loading", "className", "disabled"]);
    (0, m.default)("checked" in w  ||  !("value" in w), "Switch", "`value` is not a valid prop, do you mean `checked`?");
    var x = l.useContext(f.ConfigContext),
    k = x.getPrefixCls,
    O = x.direction,
    E = l.useContext(p.default),
    C = k("switch", r),
    P = l.createElement("div", {

        className: "".concat(C, "-handle")
    }, b  &&  l.createElement(u.default, {

    className: "".concat(C, "-loading-icon")
})),
_ = (0, s.default)((t = {
}, (0, i.default)(t, "".concat(C, "-small"), "small"   == =  (a  ||  E)), (0, i.default)(t, "".concat(C, "-loading"), b), (0, i.default)(t, "".concat(C, "-rtl"), "rtl"   == =  O), t), v);
return l.createElement(d.default, {

    insertExtraNode: !0
}, l.createElement(c.default, (0, o.default)({
}, w, {

prefixCls: C,
className: _,
disabled: y  ||  b,
ref: n,
loadingIcon: P
})))
}));
b.__ANT_SWITCH = !0,
b.displayName = "Switch";
n.default = b
}
