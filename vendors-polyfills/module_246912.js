/**
 * Module: module_246912
 * Original ID: 246912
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
c = r(t(166861)),
s = t(961991),
u = r(t(558647)),
d = r(t(851397));
var f = function(e) {

    var n = e.prefixCls,
    t = e.className,
    r = e.style,
    a = e.valueStyle,
    s = e.value,
    f = void 0   == =  s ? 0 : s,
    p = e.title,
    m = e.valueRender,
    h = e.prefix,
    b = e.suffix,
    g = e.loading,
    v = e.direction,
    y = e.onMouseEnter,
    w = e.onMouseLeave,
    x = l.createElement(d.default, (0, i.default)({
    }, e, {

    value: f
})),
k = (0, c.default)(n, (0, o.default)({
}, "".concat(n, "-rtl"), "rtl"   == =  v), t);
return l.createElement("div", {

    className: k,
    style: r,
    onMouseEnter: y,
    onMouseLeave: w
}, p  &&  l.createElement("div", {

className: "".concat(n, "-title")
}, p), l.createElement(u.default, {

paragraph: !1,
loading: g
}, l.createElement("div", {

style: a,
className: "".concat(n, "-content")
}, h  &&  l.createElement("span", {

className: "".concat(n, "-content-prefix")
}, h), m ? m(x) : x, b  &&  l.createElement("span", {

className: "".concat(n, "-content-suffix")
}, b))))
};
f.defaultProps = {

    decimalSeparator: ".",
    groupSeparator: ", ",
    loading: !1
};
var p = (0, s.withConfigConsumer)({

    prefixCls: "statistic"
})(f);
n.default = p
}
