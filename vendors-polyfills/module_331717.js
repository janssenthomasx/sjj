/**
 * Module: module_331717
 * Original ID: 331717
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
s = t(367524),
u = r(t(26069)),
d = r(t(784088)),
f = r(t(554227));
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
n.default = b
}
