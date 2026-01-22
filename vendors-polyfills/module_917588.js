/**
 * Module: module_917588
 * Original ID: 917588
 */

(e, n, t) => {

    "use strict";
    var r = t(836596),
    a = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = a(t(332541)),
i = a(t(797560)),
l = r(t(304883)),
c = a(t(166861)),
s = t(131685),
u = a(t(153450)),
d = a(t(171037)),
f = a(t(858880)),
p = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
m = l.createElement(d.default, null),
h = l.createElement(f.default, null),
b = function(e) {

    var n = e.className,
    t = e.prefixCls,
    r = e.image,
    a = void 0   == =  r ? m : r,
    d = e.description,
    f = e.children,
    b = e.imageStyle,
    g = p(e, ["className", "prefixCls", "image", "description", "children", "imageStyle"]),
    v = l.useContext(s.ConfigContext),
    y = v.getPrefixCls,
    w = v.direction;
    return l.createElement(u.default, {

        componentName: "Empty"
    }, (function(e) {

    var r, s = y("empty", t),
    u = void 0  ! ==   d ? d : e.description,
    p = "string"  ==  typeof u ? u : "empty",
    m = null;
    return m = "string"  ==  typeof a ? l.createElement("img", {

        alt: p,
        src: a
    }) : a, l.createElement("div", (0, o.default)({

    className: (0, c.default)(s, (r = {
    }, (0, i.default)(r, "".concat(s, "-normal"), a   == =  h), (0, i.default)(r, "".concat(s, "-rtl"), "rtl"   == =  w), r), n)
}, g), l.createElement("div", {

className: "".concat(s, "-image"),
style: b
}, m), u  &&  l.createElement("div", {

className: "".concat(s, "-description")
}, u), f  &&  l.createElement("div", {

className: "".concat(s, "-footer")
}, f))
}))
};
b.PRESENTED_IMAGE_DEFAULT = m,
b.PRESENTED_IMAGE_SIMPLE = h;
var g = b;
n.default = g
}
