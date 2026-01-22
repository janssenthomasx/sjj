/**
 * Module: module_472691
 * Original ID: 472691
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
i = function(e, n) {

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
l = t(271885),
c = t(795835),
s = r(t(166861)),
u = t(210566);
n.default = function(e) {

    var n,
    t,
    r,
    a,
    d,
    f,
    p = e.prefixCls,
    m = e.width,
    h = e.strokeWidth,
    b = e.trailColor,
    g = e.strokeLinecap,
    v = e.gapPosition,
    y = e.gapDegree,
    w = e.type,
    x = e.children,
    k = m  ||  120,
    O = {

        width: k,
        height: k,
        fontSize: .15 * k + 6
    },
E = h  ||  6,
C = v  ||  "dashboard"   == =  w  &&  "bottom"  ||  "top",
P = function(e) {

    var n = e.success,
    t = e.strokeColor,
    r = e.successPercent,
    a = t  ||  null;
    return (0, u.getSuccessPercent)({

        success: n,
        successPercent: r
    }) ? [c.presetPrimaryColors.green,
    a] : a
}(e),
_ = "[object Object]"   == =  Object.prototype.toString.call(P),
M = (0, s.default)("".concat(p, "-inner"), (0, o.default)({
}, "".concat(p, "-circle-gradient"), _));
return i.createElement("div", {

    className: M,
    style: O
}, i.createElement(l.Circle, {

percent: (n = e, t = n.percent, r = n.success, a = n.successPercent, d = (0, u.validProgress)(t), f = (0, u.getSuccessPercent)({

    success: r,
    successPercent: a
}), f ? [(0, u.validProgress)(f), (0, u.validProgress)(d - (0, u.validProgress)(f))] : d),
strokeWidth: E,
trailWidth: E,
strokeColor: P,
strokeLinecap: g,
trailColor: b,
prefixCls: p,
gapDegree: y  ||  0   == =  y ? y : "dashboard"   == =  w ? 75 : void 0,
gapPosition: C
}), x)
}
}
