/**
 * Module: module_345421
 * Original ID: 345421
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function(e, n, t, r) {

    var a,
    m = r.isLeaf,
    h = r.expanded;
    if (r.loading) return i.createElement(c.default, {

        className: "".concat(e, "-switcher-loading-icon")
    });
t  &&  "object"   == =  (0, o.default)(t)  &&  (a = t.showLeafIcon);
if (m) return t ? "object"  ! ==   (0, o.default)(t)  ||  a ? i.createElement(s.default, {

    className: "".concat(e, "-switcher-line-icon")
}) : i.createElement("span", {

className: "".concat(e, "-switcher-leaf-line")
}) : null;
var b = "".concat(e, "-switcher-icon");
if ((0, p.isValidElement)(n)) return (0, p.cloneElement)(n, {

    className: (0, l.default)(n.props.className  ||  "", b)
});
if (n) return n;
if (t) return h ? i.createElement(u.default, {

    className: "".concat(e, "-switcher-line-icon")
}) : i.createElement(d.default, {

className: "".concat(e, "-switcher-line-icon")
});
return i.createElement(f.default, {

    className: b
})
};
var o = r(t(336441)),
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
c = r(t(482435)),
s = r(t(273077)),
u = r(t(891632)),
d = r(t(836472)),
f = r(t(972298)),
p = t(608650)
}
