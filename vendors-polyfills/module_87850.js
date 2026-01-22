/**
 * Module: module_87850
 * Original ID: 87850
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.icons = n.default = void 0;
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
l = r(t(793252)),
c = r(t(796821)),
s = r(t(879988)),
u = r(t(298807)),
d = r(t(635314)),
f = r(t(827035)),
p = r(t(896806)),
m = r(t(773105)),
h = t(367524);
var b = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
g = n.icons = {

    rotateLeft: i.createElement(c.default, null),
    rotateRight: i.createElement(s.default, null),
    zoomIn: i.createElement(u.default, null),
    zoomOut: i.createElement(d.default, null),
    close: i.createElement(f.default, null),
    left: i.createElement(p.default, null),
    right: i.createElement(m.default, null)
};
n.default = function(e) {

    var n = e.previewPrefixCls,
    t = b(e, ["previewPrefixCls"]),
    r = (0, i.useContext(h.ConfigContext).getPrefixCls)("image-preview", n);
    return i.createElement(l.default.PreviewGroup, (0, o.default)({

        previewPrefixCls: r,
        icons: g
    }, t))
}
}
