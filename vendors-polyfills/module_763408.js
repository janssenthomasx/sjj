/**
 * Module: module_763408
 * Original ID: 763408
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
s = t(703701),
u = t(367524),
d = r(t(420020));
var f = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
p = function(e, n) {

    var t = e.prefixCls,
    r = e.component,
    a = void 0   == =  r ? "article" : r,
    p = e.className,
    m = e["aria-label"],
    h = e.setContentRef,
    b = e.children,
    g = f(e, ["prefixCls", "component", "className", "aria-label", "setContentRef", "children"]),
    v = n;
    return h  &&  ((0, d.default)(!1, "Typography", "`setContentRef` is deprecated. Please use `ref` instead."), v = (0, s.composeRef)(n, h)),
    l.createElement(u.ConfigConsumer, null, (function(e) {

        var n = e.getPrefixCls,
        r = e.direction,
        s = a,
        u = n("typography", t),
        d = (0, c.default)(u, (0, i.default)({
        }, "".concat(u, "-rtl"), "rtl"   == =  r), p);
    return l.createElement(s, (0, o.default)({

        className: d,
        "aria-label": m,
        ref: v
    }, g), b)
}))
},
m = l.forwardRef(p);
m.displayName = "Typography";
var h = m;
n.default = h
}
