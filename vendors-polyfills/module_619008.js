/**
 * Module: module_619008
 * Original ID: 619008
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
d = (0, c.default)(a),
f = (0, i.default)(d, 2),
p = f[0],
m = f[1];
var h = l.useRef({
});
return h.current.open = function(a) {

    var i = a.prefixCls,
    l = t("message", i),
    c = a.key  ||  (0, u.getKeyThenIncreaseKey)(),
    s = new Promise((function(t) {

        var i = function() {

            return "function"  ==  typeof a.onClose  &&  a.onClose(), t(!0)
        };
    e((0, o.default)((0, o.default)({
    }, a), {

    prefixCls: l
}), (function(e) {

var t = e.prefixCls,
l = e.instance;
r = l, p(n((0, o.default)((0, o.default)({
}, a), {

key: c,
onClose: i
}), t))
}))
})),
d = function() {

    r  &&  r.removeNotice(c)
};
return d.then = function(e, n) {

    return s.then(e, n)
},
d.promise = s,
d
},
["success",
    "info",
    "warning",
    "error",
    "loading"].forEach((function(e) {

    return (0, u.attachTypeApi)(h.current, e)
})),
[h.current,
    l.createElement(s.ConfigConsumer, {

        key: "holder"
    }, (function(e) {

    return t = e.getPrefixCls, m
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
s = t(367524),
u = t(628535)
}
