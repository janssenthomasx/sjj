/**
 * Module: module_783195
 * Original ID: 783195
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
};
n.default = function(e) {

    var n,
    t,
    r = e.prefixCls,
    a = e.className,
    d = e.color,
    f = void 0   == =  d ? "blue" : d,
    p = e.dot,
    m = e.pending,
    h = void 0  ! ==   m  &&  m,
    b = (e.position, e.label),
    g = e.children,
    v = u(e, ["prefixCls", "className", "color", "dot", "pending", "position", "label", "children"]),
    y = (0, l.useContext(s.ConfigContext).getPrefixCls)("timeline", r),
    w = (0, c.default)((n = {
    }, (0, i.default)(n, "".concat(y, "-item"), !0), (0, i.default)(n, "".concat(y, "-item-pending"), h), n), a),
x = (0, c.default)((t = {
}, (0, i.default)(t, "".concat(y, "-item-head"), !0), (0, i.default)(t, "".concat(y, "-item-head-custom"), p), (0, i.default)(t, "".concat(y, "-item-head-").concat(f), !0), t));
return l.createElement("li", (0, o.default)({
}, v, {

className: w
}), b  &&  l.createElement("div", {

className: "".concat(y, "-item-label")
}, b), l.createElement("div", {

className: "".concat(y, "-item-tail")
}), l.createElement("div", {

className: x,
style: {

    borderColor: /blue|red|green|gray/.test(f  ||  "") ? void 0 : f
}
}, p), l.createElement("div", {

className: "".concat(y, "-item-content")
}, g))
}
}
