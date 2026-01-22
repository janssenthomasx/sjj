/**
 * Module: module_421854
 * Original ID: 421854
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
c = r(t(237329)),
s = r(t(528600)),
u = r(t(166861)),
d = r(t(896806)),
f = r(t(773105)),
p = r(t(878219)),
m = r(t(955490)),
h = r(t(707489)),
b = r(t(308684)),
g = r(t(26069)),
v = t(367524),
y = r(t(566295));
var w = function(e, n) {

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

    var n = e.prefixCls,
    t = e.selectPrefixCls,
    r = e.className,
    a = e.size,
    x = e.locale,
    k = w(e, ["prefixCls", "selectPrefixCls", "className", "size", "locale"]),
    O = (0, y.default)().xs,
    E = l.useContext(v.ConfigContext),
    C = E.getPrefixCls,
    P = E.direction,
    _ = C("pagination", n),
    M = function(e) {

        var n = (0, i.default)((0, i.default)({
        }, e), x),
    s = "small"   == =  a  ||  !(!O  ||  a  ||  !k.responsive),
    g = C("select", t),
    v = (0, u.default)((0, o.default)({

        mini: s
    }, "".concat(_, "-rtl"), "rtl"   == =  P), r);
return l.createElement(c.default, (0, i.default)({
}, k, {

prefixCls: _,
selectPrefixCls: g
}, function() {

var e = l.createElement("span", {

    className: "".concat(_, "-item-ellipsis")
}, "•••"),
n = l.createElement("button", {

    className: "".concat(_, "-item-link"),
    type: "button",
    tabIndex: -1
}, l.createElement(d.default, null)),
t = l.createElement("button", {

    className: "".concat(_, "-item-link"),
    type: "button",
    tabIndex: -1
}, l.createElement(f.default, null)),
r = l.createElement("a", {

    className: "".concat(_, "-item-link")
}, l.createElement("div", {

className: "".concat(_, "-item-container")
}, l.createElement(p.default, {

className: "".concat(_, "-item-link-icon")
}), e)),
a = l.createElement("a", {

    className: "".concat(_, "-item-link")
}, l.createElement("div", {

className: "".concat(_, "-item-container")
}, l.createElement(m.default, {

className: "".concat(_, "-item-link-icon")
}), e));
if ("rtl"   == =  P) {

    var o = [t, n];
    n = o[0], t = o[1];
    var i = [a, r];
    r = i[0], a = i[1]
}
return {

    prevIcon: n,
    nextIcon: t,
    jumpPrevIcon: r,
    jumpNextIcon: a
}
}(), {

className: v,
selectComponentClass: s ? h.default : b.default,
locale: n
}))
};
return l.createElement(g.default, {

    componentName: "Pagination",
    defaultLocale: s.default
}, M)
}
}
