/**
 * Module: module_176891
 * Original ID: 176891
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = n.Option = void 0;
var o = r(t(564919)),
i = r(t(446170)),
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
u = r(t(447928)),
d = t(703701),
f = r(t(9804)),
p = t(367524);
var m = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
h = n.Option = u.default.Option;

function b() {

    return !0
}
var g = function(e, n) {

    var t,
    r = e.prefixCls,
    a = e.className,
    g = e.disabled,
    v = e.loading,
    y = e.filterOption,
    w = e.children,
    x = e.notFoundContent,
    k = m(e, ["prefixCls", "className", "disabled", "loading", "filterOption", "children", "notFoundContent"]),
    O = c.useState(!1),
    E = (0, l.default)(O, 2),
    C = E[0],
    P = E[1],
    _ = c.useRef(),
    M = (0, d.composeRef)(n, _),
    j = c.useContext(p.ConfigContext),
    S = j.getPrefixCls,
    N = j.renderEmpty,
    I = j.direction,
    T = S("mentions", r),
    D = (0, s.default)((t = {
    }, (0, i.default)(t, "".concat(T, "-disabled"), g), (0, i.default)(t, "".concat(T, "-focused"), C), (0, i.default)(t, "".concat(T, "-rtl"), "rtl"   == =  I), t), a);
return c.createElement(u.default, (0, o.default)({

    prefixCls: T,
    notFoundContent: void 0  ! ==   x ? x : N("Select"),
    className: D,
    disabled: g,
    direction: I
}, k, {

filterOption: v ? b : y,
onFocus: function() {

    k.onFocus  &&  k.onFocus.apply(k, arguments), P(!0)
},
onBlur: function() {

    k.onBlur  &&  k.onBlur.apply(k, arguments), P(!1)
},
ref: M
}), v ? c.createElement(h, {

value: "ANTD_SEARCHING",
disabled: !0
}, c.createElement(f.default, {

size: "small"
})) : w)
},
v = c.forwardRef(g);
v.displayName = "Mentions",
v.Option = h,
v.getMentions = function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "",
    n = (arguments.length > 1 ? arguments[1] : void 0)  ||  {
    },
t = n.prefix,
r = void 0   == =  t ? "@" : t,
a = n.split,
o = void 0   == =  a ? " " : a,
i = Array.isArray(r) ? r : [r];
return e.split(o).map((function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "",
    n = null;
    return i.some((function(t) {

        return e.slice(0, t.length)   == =  t  &&  (n = t, !0)
    })), null  ! ==   n ? {

    prefix: n,
    value: e.slice(n.length)
} : null
})).filter((function(e) {

return !!e  &&  !!e.value
}))
};
n.default = v
}
