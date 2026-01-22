/**
 * Module: module_432166
 * Original ID: 432166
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
c = r(t(606595)),
s = r(t(166861)),
u = t(367524),
d = r(t(446987));
var f = function(e) {

    var n = function(n) {

        var t = n.getPrefixCls,
        r = e.prefixCls,
        a = e.className,
        u = e.active,
        f = t("skeleton", r),
        p = (0, c.default)(e, ["prefixCls"]),
        m = (0, s.default)(f, "".concat(f, "-element"), (0, i.default)({
        }, "".concat(f, "-active"), u), a);
    return l.createElement("div", {

        className: m
    }, l.createElement(d.default, (0, o.default)({

    prefixCls: "".concat(f, "-avatar")
}, p)))
};
return l.createElement(u.ConfigConsumer, null, n)
};
f.defaultProps = {

    size: "default",
    shape: "circle"
};
n.default = f
}
