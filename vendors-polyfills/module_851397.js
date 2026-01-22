/**
 * Module: module_851397
 * Original ID: 851397
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = function(e, n) {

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
i = r(t(883285));
n.default = function(e) {

    var n,
    t = e.value,
    r = e.formatter,
    a = e.precision,
    l = e.decimalSeparator,
    c = e.groupSeparator,
    s = void 0   == =  c ? "" : c,
    u = e.prefixCls;
    if ("function"  ==  typeof r) n = r(t);
    else {

        var d = String(t),
        f = d.match(/^(-?)(\d*)(\.(\d+))?$/);
        if (f  &&  "-"  ! ==   d) {

            var p = f[1],
            m = f[2]  ||  "0",
            h = f[4]  ||  "";
            m = m.replace(/\B(?=(\d{
                3
            })+(?!\d))/g, s),
        "number"  ==  typeof a  &&  (h = (0, i.default)(h, a, "0").slice(0, a)),
        h  &&  (h = "".concat(l).concat(h)),
        n = [o.createElement("span", {

                key: "int",
                className: "".concat(u, "-content-value-int")
            }, p, m),
        h  &&  o.createElement("span", {

            key: "decimal",
            className: "".concat(u, "-content-value-decimal")
        }, h)]
} else n = d
}
return o.createElement("span", {

    className: "".concat(u, "-content-value")
}, n)
}
}
