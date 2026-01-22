/**
 * Module: module_774421
 * Original ID: 774421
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
l = r(t(166861)),
c = t(367524);
var s = function(e, n) {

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

    return i.createElement(c.ConfigConsumer, null, (function(n) {

        var t = n.getPrefixCls,
        r = e.prefixCls,
        a = e.className,
        c = e.avatar,
        u = e.title,
        d = e.description,
        f = s(e, ["prefixCls", "className", "avatar", "title", "description"]),
        p = t("card", r),
        m = (0, l.default)("".concat(p, "-meta"), a),
        h = c ? i.createElement("div", {

            className: "".concat(p, "-meta-avatar")
        }, c) : null,
    b = u ? i.createElement("div", {

        className: "".concat(p, "-meta-title")
    }, u) : null,
g = d ? i.createElement("div", {

    className: "".concat(p, "-meta-description")
}, d) : null,
v = b  ||  g ? i.createElement("div", {

    className: "".concat(p, "-meta-detail")
}, b, g) : null;
return i.createElement("div", (0, o.default)({
}, f, {

className: m
}), h, v)
}))
}
}
