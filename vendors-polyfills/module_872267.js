/**
 * Module: module_872267
 * Original ID: 872267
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
l = r(t(166861));

function c(e) {

    return null  !=  e
}
n.default = function(e) {

    var n,
    t = e.itemPrefixCls,
    r = e.component,
    a = e.span,
    s = e.className,
    u = e.style,
    d = e.labelStyle,
    f = e.contentStyle,
    p = e.bordered,
    m = e.label,
    h = e.content,
    b = e.colon,
    g = r;
    return p ? i.createElement(g, {

        className: (0, l.default)((n = {
        }, (0, o.default)(n, "".concat(t, "-item-label"), c(m)), (0, o.default)(n, "".concat(t, "-item-content"), c(h)), n), s),
    style: u,
    colSpan: a
}, c(m) ? m : h) : i.createElement(g, {

className: (0, l.default)("".concat(t, "-item"), s),
style: u,
colSpan: a
}, i.createElement("div", {

className: "".concat(t, "-item-container")
}, m  &&  i.createElement("span", {

className: (0, l.default)("".concat(t, "-item-label"), (0, o.default)({
}, "".concat(t, "-item-no-colon"), !b)),
style: d
}, m), h  &&  i.createElement("span", {

className: (0, l.default)("".concat(t, "-item-content")),
style: f
}, h)))
}
}
