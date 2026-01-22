/**
 * Module: module_538240
 * Original ID: 538240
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
s = r(t(728160)),
u = t(536890),
d = t(367524),
f = r(t(420020));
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
m = function(e, n) {

    var t,
    r = e.prefixCls,
    a = e.className,
    m = e.children,
    h = e.indeterminate,
    b = void 0  ! ==   h  &&  h,
    g = e.style,
    v = e.onMouseEnter,
    y = e.onMouseLeave,
    w = e.skipGroup,
    x = void 0  ! ==   w  &&  w,
    k = p(e, ["prefixCls", "className", "children", "indeterminate", "style", "onMouseEnter", "onMouseLeave", "skipGroup"]),
    O = l.useContext(d.ConfigContext),
    E = O.getPrefixCls,
    C = O.direction,
    P = l.useContext(u.GroupContext),
    _ = l.useRef(k.value);
    l.useEffect((function() {

        null  ==  P  ||  P.registerValue(k.value), (0, f.default)("checked" in k  ||  !!P  ||  !("value" in k), "Checkbox", "`value` is not a valid prop, do you mean `checked`?")
    }), []),
l.useEffect((function() {

    if (!x) return k.value  ! ==   _.current  &&  (null  ==  P  ||  P.cancelValue(_.current), null  ==  P  ||  P.registerValue(k.value)),
    function() {

        return null  ==  P ? void 0 : P.cancelValue(k.value)
    }
}), [k.value]);
var M = E("checkbox", r),
j = (0, i.default)({
}, k);
P  &&  !x  &&  (j.onChange = function() {

    k.onChange  &&  k.onChange.apply(k, arguments), P.toggleOption  &&  P.toggleOption({

        label: m,
        value: k.value
    })
}, j.name = P.name, j.checked = -1  ! ==   P.value.indexOf(k.value), j.disabled = k.disabled  ||  P.disabled);
var S = (0, c.default)((t = {
}, (0, o.default)(t, "".concat(M, "-wrapper"), !0), (0, o.default)(t, "".concat(M, "-rtl"), "rtl"   == =  C), (0, o.default)(t, "".concat(M, "-wrapper-checked"), j.checked), (0, o.default)(t, "".concat(M, "-wrapper-disabled"), j.disabled), t), a),
N = (0, c.default)((0, o.default)({
}, "".concat(M, "-indeterminate"), b));
return l.createElement("label", {

    className: S,
    style: g,
    onMouseEnter: v,
    onMouseLeave: y
}, l.createElement(s.default, (0, i.default)({
}, j, {

prefixCls: M,
className: N,
ref: n
})), void 0  ! ==   m  &&  l.createElement("span", null, m))
},
h = l.forwardRef(m);
h.displayName = "Checkbox";
n.default = h
}
