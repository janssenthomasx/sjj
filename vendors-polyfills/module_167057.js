/**
 * Module: module_167057
 * Original ID: 167057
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
c = r(t(166861)),
s = t(367524);
var u = function(e, n) {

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

    var n = e.actions,
    t = e.author,
    r = e.avatar,
    a = e.children,
    d = e.className,
    f = e.content,
    p = e.prefixCls,
    m = e.datetime,
    h = u(e, ["actions", "author", "avatar", "children", "className", "content", "prefixCls", "datetime"]),
    b = l.useContext(s.ConfigContext),
    g = b.getPrefixCls,
    v = b.direction,
    y = g("comment", p),
    w = r ? l.createElement("div", {

        className: "".concat(y, "-avatar")
    }, "string"  ==  typeof r ? l.createElement("img", {

    src: r,
    alt: "comment-avatar"
}) : r) : null,
x = n  &&  n.length ? l.createElement("ul", {

    className: "".concat(y, "-actions")
}, n.map((function(e, n) {

return l.createElement("li", {

    key: "action-".concat(n)
}, e)
}))) : null,
k = (t  ||  m)  &&  l.createElement("div", {

    className: "".concat(y, "-content-author")
}, t  &&  l.createElement("span", {

className: "".concat(y, "-content-author-name")
}, t), m  &&  l.createElement("span", {

className: "".concat(y, "-content-author-time")
}, m)),
O = l.createElement("div", {

    className: "".concat(y, "-content")
}, k, l.createElement("div", {

className: "".concat(y, "-content-detail")
}, f), x),
E = (0, c.default)(y, (0, i.default)({
}, "".concat(y, "-rtl"), "rtl"   == =  v), d);
return l.createElement("div", (0, o.default)({
}, h, {

className: E
}), l.createElement("div", {

className: "".concat(y, "-inner")
}, w, O), a ? function(e, n) {

return l.createElement("div", {

    className: (0, c.default)("".concat(e, "-nested"))
}, n)
}(y, a) : null)
}
}
