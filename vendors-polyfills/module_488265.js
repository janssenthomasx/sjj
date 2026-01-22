/**
 * Module: module_488265
 * Original ID: 488265
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(336441)),
i = r(t(564919)),
l = m(t(304883)),
c = l,
s = r(t(770930)),
u = r(t(793252)),
d = r(t(664022)),
f = m(t(87850)),
p = t(367524);

function m(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return (m = function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o, i, l = {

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
})(e, n)
}
var h = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
b = function(e) {

    var n = e.prefixCls,
    t = e.preview,
    r = h(e, ["prefixCls", "preview"]),
    a = (0, (0, l.useContext)(p.ConfigContext).getPrefixCls)("image", n),
    m = (0, l.useContext)(p.ConfigContext).locale,
    b = (void 0   == =  m ? d.default : m).Image  ||  d.default.Image,
    g = c.useMemo((function() {

        return !1   == =  t ? t : (0, i.default)({

            mask: c.createElement("div", {

                className: "".concat(a, "-mask-info")
            }, c.createElement(s.default, null), null  ==  b ? void 0 : b.preview),
        icons: f.icons
    }, "object"   == =  (0, o.default)(t) ? t : null)
}), [t, b]);
return c.createElement(u.default, (0, i.default)({

    prefixCls: a,
    preview: g
}, r))
};
b.PreviewGroup = f.default;
n.default = b
}
