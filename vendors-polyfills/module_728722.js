/**
 * Module: module_728722
 * Original ID: 728722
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
c = r(t(166861)),
s = r(t(821247)),
u = r(t(900942)),
d = r(t(847783)),
f = t(367524),
p = r(t(552160));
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
h = l.forwardRef((function(e, n) {

    var t, r = l.useContext(f.ConfigContext),
    a = r.getPrefixCls,
    h = r.direction,
    b = l.useContext(p.default),
    g = e.className,
    v = e.size,
    y = e.prefixCls,
    w = e.readOnly,
    x = m(e, ["className", "size", "prefixCls", "readOnly"]),
    k = a("input-number", y),
    O = l.createElement(u.default, {

        className: "".concat(k, "-handler-up-inner")
    }),
E = l.createElement(d.default, {

    className: "".concat(k, "-handler-down-inner")
}),
C = v  ||  b,
P = (0, c.default)((t = {
}, (0, i.default)(t, "".concat(k, "-lg"), "large"   == =  C), (0, i.default)(t, "".concat(k, "-sm"), "small"   == =  C), (0, i.default)(t, "".concat(k, "-rtl"), "rtl"   == =  h), (0, i.default)(t, "".concat(k, "-readonly"), w), t), g);
return l.createElement(s.default, (0, o.default)({

    ref: n,
    className: P,
    upHandler: O,
    downHandler: E,
    prefixCls: k,
    readOnly: w
}, x))
}));
h.defaultProps = {

    step: 1
};
n.default = h
}
