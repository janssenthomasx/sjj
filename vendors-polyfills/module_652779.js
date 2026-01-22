/**
 * Module: module_652779
 * Original ID: 652779
 */

(e, n, t) => {

    "use strict";
    var r = t(836596),
    a = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = a(t(797560)),
i = a(t(332541)),
l = r(t(304883)),
c = a(t(237329)),
s = a(t(271579)),
u = a(t(166861)),
d = a(t(152832)),
f = a(t(140939)),
p = a(t(579677)),
m = a(t(868303)),
h = a(t(223488)),
b = a(t(23883)),
g = a(t(153450)),
v = t(131685),
y = a(t(968224)),
w = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
x = function(e) {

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
};
n.default = x
}
