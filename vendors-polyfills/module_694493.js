/**
 * Module: module_694493
 * Original ID: 694493
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = n.Meta = void 0;
var o = r(t(446170)),
i = r(t(564919)),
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
s = t(303020),
u = t(966100),
d = t(367524),
f = t(608650);
var p = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
m = n.Meta = function(e) {

    var n = e.prefixCls,
    t = e.className,
    r = e.avatar,
    a = e.title,
    o = e.description,
    s = p(e, ["prefixCls", "className", "avatar", "title", "description"]),
    u = (0, l.useContext(d.ConfigContext).getPrefixCls)("list", n),
    f = (0, c.default)("".concat(u, "-item-meta"), t),
    m = l.createElement("div", {

        className: "".concat(u, "-item-meta-content")
    }, a  &&  l.createElement("h4", {

    className: "".concat(u, "-item-meta-title")
}, a), o  &&  l.createElement("div", {

className: "".concat(u, "-item-meta-description")
}, o));
return l.createElement("div", (0, i.default)({
}, s, {

className: f
}), r  &&  l.createElement("div", {

className: "".concat(u, "-item-meta-avatar")
}, r), (a  ||  o)  &&  m)
},
h = function(e) {

    var n,
    t = e.prefixCls,
    r = e.children,
    a = e.actions,
    m = e.extra,
    h = e.className,
    b = e.colStyle,
    g = p(e, ["prefixCls", "children", "actions", "extra", "className", "colStyle"]),
    v = l.useContext(s.ListContext),
    y = v.grid,
    w = v.itemLayout,
    x = l.useContext(d.ConfigContext).getPrefixCls,
    k = x("list", t),
    O = a  &&  a.length > 0  &&  l.createElement("ul", {

        className: "".concat(k, "-item-action"),
        key: "actions"
    }, a.map((function(e, n) {

    return l.createElement("li", {

        key: "".concat(k, "-item-action-").concat(n)
    }, e, n  ! ==   a.length - 1  &&  l.createElement("em", {

    className: "".concat(k, "-item-action-split")
}))
}))),
E = y ? "div" : "li",
C = l.createElement(E, (0, i.default)({
}, g, {

className: (0, c.default)("".concat(k, "-item"), (0, o.default)({
}, "".concat(k, "-item-no-flex"), !("vertical"   == =  w ? m : (l.Children.forEach(r, (function(e) {

"string"  ==  typeof e  &&  (n = !0)
})), !(n  &&  l.Children.count(r) > 1)))), h)
}), "vertical"   == =  w  &&  m ? [l.createElement("div", {

    className: "".concat(k, "-item-main"),
    key: "content"
}, r, O), l.createElement("div", {

className: "".concat(k, "-item-extra"),
key: "extra"
}, m)] : [r, O, (0, f.cloneElement)(m, {

key: "extra"
})]);
return y ? l.createElement(u.Col, {

    flex: 1,
    style: b
}, C) : C
};
h.Meta = m;
n.default = h
}
