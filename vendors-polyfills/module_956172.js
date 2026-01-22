/**
 * Module: module_956172
 * Original ID: 956172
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
s = t(367524),
u = r(t(920850));
var d = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
};
n.default = function(e) {

    return l.createElement(s.ConfigConsumer, null, (function(n) {

        var t, r = n.getPrefixCls,
        a = n.direction,
        s = e.prefixCls,
        f = e.size,
        p = e.className,
        m = d(e, ["prefixCls", "size", "className"]),
        h = r("btn-group", s),
        b = "";
        switch (f) {

            case "large":
            b = "lg";
            break;
            case "small":
            b = "sm";
            break;
            case "middle":
            case void 0:
            break;
            default:
            console.warn(new u.default(f))
        }
    var g = (0, c.default)(h, (t = {
    }, (0, i.default)(t, "".concat(h, "-").concat(b), b), (0, i.default)(t, "".concat(h, "-rtl"), "rtl"   == =  a), t), p);
return l.createElement("div", (0, o.default)({
}, m, {

className: g
}))
}))
}
}
