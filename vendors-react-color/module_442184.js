/**
 * Module: module_442184
 * Original ID: 442184
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = e.prefixCls,
    n = e.style,
    r = e.visible,
    a = e.maskProps,
    s = e.motionName;
    return l.createElement(c.default, {

        key: "mask",
        visible: r,
        motionName: s,
        leavedClassName: "".concat(t, "-mask-hidden")
    }, (function(e) {

    var r = e.className,
    c = e.style;
    return l.createElement("div", (0, o.default)({

        style: (0, i.default)((0, i.default)({
        }, c), n),
    className: (0, u.default)("".concat(t, "-mask"), r)
}, a))
}))
};
var o = r(n(564919)),
i = r(n(1244)),
l = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? r : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(304883)),
u = r(n(166861)),
c = r(n(652917))
}
