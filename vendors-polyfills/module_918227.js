/**
 * Module: module_918227
 * Original ID: 918227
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
l = r(t(872267)),
c = t(684531);

function s(e, n, t) {

    var r = n.colon,
    a = n.prefixCls,
    c = n.bordered,
    s = t.component,
    u = t.type,
    d = t.showLabel,
    f = t.showContent,
    p = t.labelStyle,
    m = t.contentStyle;
    return e.map((function(e, n) {

        var t = e.props,
        h = t.label,
        b = t.children,
        g = t.prefixCls,
        v = void 0   == =  g ? a : g,
        y = t.className,
        w = t.style,
        x = t.labelStyle,
        k = t.contentStyle,
        O = t.span,
        E = void 0   == =  O ? 1 : O,
        C = e.key;
        return "string"  ==  typeof s ? i.createElement(l.default, {

            key: "".concat(u, "-").concat(C  ||  n),
            className: y,
            style: w,
            labelStyle: (0, o.default)((0, o.default)({
            }, p), x),
        contentStyle: (0, o.default)((0, o.default)({
        }, m), k),
    span: E,
    colon: r,
    component: s,
    itemPrefixCls: v,
    bordered: c,
    label: d ? h : null,
    content: f ? b : null
}) : [i.createElement(l.default, {

    key: "label-".concat(C  ||  n),
    className: y,
    style: (0, o.default)((0, o.default)((0, o.default)({
    }, p), w), x),
span: 1,
colon: r,
component: s[0],
itemPrefixCls: v,
bordered: c,
label: h
}), i.createElement(l.default, {

key: "content-".concat(C  ||  n),
className: y,
style: (0, o.default)((0, o.default)((0, o.default)({
}, m), w), k),
span: 2 * E - 1,
component: s[1],
itemPrefixCls: v,
bordered: c,
content: b
})]
}))
}
n.default = function(e) {

    var n = i.useContext(c.DescriptionsContext),
    t = e.prefixCls,
    r = e.vertical,
    a = e.row,
    l = e.index,
    u = e.bordered;
    return r ? i.createElement(i.Fragment, null, i.createElement("tr", {

        key: "label-".concat(l),
        className: "".concat(t, "-row")
    }, s(a, e, (0, o.default)({

    component: "th",
    type: "label",
    showLabel: !0
}, n))), i.createElement("tr", {

key: "content-".concat(l),
className: "".concat(t, "-row")
}, s(a, e, (0, o.default)({

component: "td",
type: "content",
showContent: !0
}, n)))) : i.createElement("tr", {

key: l,
className: "".concat(t, "-row")
}, s(a, e, (0, o.default)({

component: u ? ["th", "td"] : "td",
type: "item",
showLabel: !0,
showContent: !0
}, n)))
}
}
