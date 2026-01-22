/**
 * Module: module_118566
 * Original ID: 118566
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = e.showArrow,
    n = e.arrowContent,
    r = e.children,
    a = e.prefixCls,
    l = e.id,
    u = e.overlayInnerStyle,
    c = e.className,
    s = e.style;
    return o.createElement("div", {

        className: (0, i.default)("".concat(a, "-content"), c),
        style: s
    }, !1  ! ==   t  &&  o.createElement("div", {

    className: "".concat(a, "-arrow"),
    key: "arrow"
}, n), o.createElement("div", {

className: "".concat(a, "-inner"),
id: l,
role: "tooltip",
style: u
}, "function"  ==  typeof r ? r() : r))
};
var o = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? r : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(304883)),
i = r(n(166861))
}
