/**
 * Module: module_130979
 * Original ID: 130979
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
c = r(t(336441)),
s = function(e, n) {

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
u = r(t(166861)),
d = r(t(341479)),
f = r(t(462958)),
p = t(650081),
m = t(26069),
h = r(t(224211)),
b = r(t(472675));
var g = function(e, n) {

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

    var n = e.prefixCls,
    t = e.label,
    r = e.htmlFor,
    a = e.labelCol,
    v = e.labelAlign,
    y = e.colon,
    w = e.required,
    x = e.requiredMark,
    k = e.tooltip,
    O = (0, m.useLocaleReceiver)("Form"),
    E = (0, l.default)(O, 1)[0];
    return t ? s.createElement(p.FormContext.Consumer, {

        key: "label"
    }, (function(e) {

    var l, p, m = e.vertical,
    O = e.labelAlign,
    C = e.labelCol,
    P = e.colon,
    _ = a  ||  C  ||  {
    },
M = v  ||  O,
j = "".concat(n, "-item-label"),
S = (0, u.default)(j, "left"   == =  M  &&  "".concat(j, "-left"), _.className),
N = t,
I = !0   == =  y  ||  !1  ! ==   P  &&  !1  ! ==   y;
I  &&  !m  &&  "string"  ==  typeof t  &&  ""  ! ==   t.trim()  &&  (N = t.replace(/[:|：]\s*$/, ""));
var T = function(e) {

    return e ? "object"  ! ==   (0, c.default)(e)  ||  s.isValidElement(e) ? {

        title: e
    } : e : null
}(k);
if (T) {

    var D = T.icon,
    R = void 0   == =  D ? s.createElement(d.default, null) : D,
    z = g(T, ["icon"]),
    A = s.createElement(b.default, z, s.cloneElement(R, {

        className: "".concat(n, "-item-tooltip")
    }));
N = s.createElement(s.Fragment, null, N, A)
}
"optional"  ! ==   x  ||  w  ||  (N = s.createElement(s.Fragment, null, N, s.createElement("span", {

    className: "".concat(n, "-item-optional")
}, (null  ==  E ? void 0 : E.optional)  ||  (null   == =  (p = h.default.Form)  ||  void 0   == =  p ? void 0 : p.optional))));
var W = (0, u.default)((l = {
}, (0, i.default)(l, "".concat(n, "-item-required"), w), (0, i.default)(l, "".concat(n, "-item-required-mark-optional"), "optional"   == =  x), (0, i.default)(l, "".concat(n, "-item-no-colon"), !I), l));
return s.createElement(f.default, (0, o.default)({
}, _, {

className: S
}), s.createElement("label", {

htmlFor: r,
className: W,
title: "string"  ==  typeof t ? t : ""
}, N))
})) : null
}
}
