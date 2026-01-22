/**
 * Module: module_278623
 * Original ID: 278623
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
s = c,
u = r(t(166861)),
d = r(t(606595)),
f = r(t(770930)),
p = r(t(206623)),
m = t(367524),
h = r(t(566576));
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
g = {

    click: "onClick",
    hover: "onMouseOver"
},
v = s.forwardRef((function(e, n) {

    var t = (0, c.useState)(!1),
    r = (0, l.default)(t, 2),
    a = r[0],
    f = r[1],
    p = function() {

        e.disabled  ||  f(!a)
    },
v = function(t) {

    var r = t.getPrefixCls,
    l = e.className,
    c = e.prefixCls,
    f = e.inputPrefixCls,
    m = e.size,
    v = e.visibilityToggle,
    y = b(e, ["className", "prefixCls", "inputPrefixCls", "size", "visibilityToggle"]),
    w = r("input", f),
    x = r("input-password", c),
    k = v  &&  function(n) {

        var t, r = e.action,
        o = e.iconRender,
        l = g[r]  ||  "",
        c = (void 0   == =  o ? function() {

            return null
        } : o)(a),
    u = (t = {
    }, (0, i.default)(t, l, p), (0, i.default)(t, "className", "".concat(n, "-icon")), (0, i.default)(t, "key", "passwordIcon"), (0, i.default)(t, "onMouseDown", (function(e) {

    e.preventDefault()
})), (0, i.default)(t, "onMouseUp", (function(e) {

e.preventDefault()
})), t);
return s.cloneElement(s.isValidElement(c) ? c : s.createElement("span", null, c), u)
}(x),
O = (0, u.default)(x, l, (0, i.default)({
}, "".concat(x, "-").concat(m), !!m)),
E = (0, o.default)((0, o.default)({
}, (0, d.default)(y, ["suffix", "iconRender"])), {

type: a ? "text" : "password",
className: O,
prefixCls: w,
suffix: k
});
return m  &&  (E.size = m), s.createElement(h.default, (0, o.default)({

    ref: n
}, E))
};
return s.createElement(m.ConfigConsumer, null, v)
}));
v.defaultProps = {

    action: "click",
    visibilityToggle: !0,
    iconRender: function(e) {

        return e ? s.createElement(f.default, null) : s.createElement(p.default, null)
    }
},
v.displayName = "Password";
n.default = v
}
