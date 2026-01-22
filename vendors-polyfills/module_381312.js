/**
 * Module: module_381312
 * Original ID: 381312
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function(e, n) {

    return function() {

        var t,
        r = null,
        a = {

            add: function(e, n) {

                null  ==  r  ||  r.component.add(e, n)
            }
    },
u = (0, c.default)(a),
d = (0, i.default)(u, 2),
f = d[0],
p = d[1];
var m = l.useRef({
});
return m.current.open = function(a) {

    var i = a.prefixCls,
    l = t("notification", i);
    e((0, o.default)((0, o.default)({
    }, a), {

    prefixCls: l
}), (function(e) {

var t = e.prefixCls,
o = e.instance;
r = o, f(n(a, t))
}))
},
["success",
    "info",
    "warning",
    "error"].forEach((function(e) {

    m.current[e] = function(n) {

        return m.current.open((0, o.default)((0, o.default)({
        }, n), {

        type: e
    }))
}
})),
[m.current,
    l.createElement(s.ConfigConsumer, {

        key: "holder"
    }, (function(e) {

    return t = e.getPrefixCls, p
}))]
}
};
var o = r(t(564919)),
i = r(t(33557)),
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
c = r(t(483545)),
s = t(367524)
}
