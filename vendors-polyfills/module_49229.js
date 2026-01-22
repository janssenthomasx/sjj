/**
 * Module: module_49229
 * Original ID: 49229
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function(e) {

    var n = e.suffixIcon,
    t = e.clearIcon,
    r = e.menuItemSelectedIcon,
    a = e.removeIcon,
    f = e.loading,
    p = e.multiple,
    m = e.prefixCls,
    h = t;
    t  ||  (h = o.createElement(u.default, null));
    var b = null;
    if (void 0  ! ==   n) b = n;
    else if (f) b = o.createElement(l.default, {

        spin: !0
    });
else {

    var g = "".concat(m, "-suffix");
    b = function(e) {

        var n = e.open,
        t = e.showSearch;
        return n  &&  t ? o.createElement(d.default, {

            className: g
        }) : o.createElement(i.default, {

        className: g
    })
}
}
var v = null;
v = void 0  ! ==   r ? r : p ? o.createElement(c.default, null) : null;
var y = null;
y = void 0  ! ==   a ? a : o.createElement(s.default, null);
return {

    clearIcon: h,
    suffixIcon: b,
    itemIcon: v,
    removeIcon: y
}
};
var o = function(e, n) {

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
i = r(t(847783)),
l = r(t(482435)),
c = r(t(216719)),
s = r(t(827035)),
u = r(t(44485)),
d = r(t(857743))
}
