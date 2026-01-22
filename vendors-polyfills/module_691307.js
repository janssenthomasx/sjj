/**
 * Module: module_691307
 * Original ID: 691307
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
l = r(t(847783)),
c = r(t(731824)),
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
},
d = function(e) {

    var n,
    t,
    r = e.prefixCls,
    a = e.separator,
    d = void 0   == =  a ? "/" : a,
    f = e.children,
    p = e.overlay,
    m = e.dropdownProps,
    h = u(e, ["prefixCls", "separator", "children", "overlay", "dropdownProps"]),
    b = (0, i.useContext(s.ConfigContext).getPrefixCls)("breadcrumb", r);
    return n = "href" in h ? i.createElement("a", (0, o.default)({

        className: "".concat(b, "-link")
    }, h), f) : i.createElement("span", (0, o.default)({

    className: "".concat(b, "-link")
}, h), f),
t = n,
n = p ? i.createElement(c.default, (0, o.default)({

    overlay: p,
    placement: "bottomCenter"
}, m), i.createElement("span", {

className: "".concat(b, "-overlay-link")
}, t, i.createElement(l.default, null))) : t,
f ? i.createElement("span", null, n, d  &&  ""  ! ==   d  &&  i.createElement("span", {

    className: "".concat(b, "-separator")
}, d)) : null
};
d.__ANT_BREADCRUMB_ITEM = !0;
n.default = d
}
