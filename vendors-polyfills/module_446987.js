/**
 * Module: module_446987
 * Original ID: 446987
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
c = r(t(166861));
n.default = function(e) {

    var n,
    t,
    r = e.prefixCls,
    a = e.className,
    s = e.style,
    u = e.size,
    d = e.shape,
    f = (0, c.default)((n = {
    }, (0, i.default)(n, "".concat(r, "-lg"), "large"   == =  u), (0, i.default)(n, "".concat(r, "-sm"), "small"   == =  u), n)),
p = (0, c.default)((t = {
}, (0, i.default)(t, "".concat(r, "-circle"), "circle"   == =  d), (0, i.default)(t, "".concat(r, "-square"), "square"   == =  d), (0, i.default)(t, "".concat(r, "-round"), "round"   == =  d), t)),
m = "number"  ==  typeof u ? {

    width: u,
    height: u,
    lineHeight: "".concat(u, "px")
} : {
};
return l.createElement("span", {

    className: (0, c.default)(r, f, p, a),
    style: (0, o.default)((0, o.default)({
    }, m), s)
})
}
}
