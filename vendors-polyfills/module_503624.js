/**
 * Module: module_503624
 * Original ID: 503624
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
l = r(t(166861));
n.default = function(e) {

    for (var n = e.size, t = e.steps, r = e.percent, a = void 0   == =  r ? 0 : r, c = e.strokeWidth, s = void 0   == =  c ? 8 : c, u = e.strokeColor, d = e.trailColor, f = e.prefixCls, p = e.children, m = Math.round(t * (a / 100)), h = "small"   == =  n ? 2 : 14, b = [], g = 0; g < t; g  +=  1) b.push(i.createElement("div", {

        key: g,
        className: (0, l.default)("".concat(f, "-steps-item"), (0, o.default)({
        }, "".concat(f, "-steps-item-active"), g  <=  m - 1)),
    style: {

        backgroundColor: g  <=  m - 1 ? u : d,
        width: h,
        height: s
    }
}));
return i.createElement("div", {

    className: "".concat(f, "-steps-outer")
}, b, p)
}
}
