/**
 * Module: module_48560
 * Original ID: 48560
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(1244)),
l = r(n(103002)),
u = function(e, t) {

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
c = r(n(166861)),
s = r(n(922411));
var f = ["prefixCls",
    "invalidate",
    "item",
    "renderItem",
    "responsive",
    "responsiveDisabled",
    "registerSize",
    "itemKey",
    "className",
    "style",
    "children",
    "display",
    "order",
    "component"],
d = void 0;

function p(e, t) {

    var n = e.prefixCls,
    r = e.invalidate,
    a = e.item,
    p = e.renderItem,
    v = e.responsive,
    h = e.responsiveDisabled,
    y = e.registerSize,
    m = e.itemKey,
    g = e.className,
    b = e.style,
    w = e.children,
    k = e.display,
    C = e.order,
    E = e.component,
    x = void 0   == =  E ? "div" : E,
    _ = (0, l.default)(e, f),
    O = v  &&  !k;

    function P(e) {

        y(m, e)
    }
u.useEffect((function() {

    return function() {

        P(null)
    }
}), []);
var M,
S = p  &&  a  ! ==   d ? p(a, {

    index: C
}) : w;
r  ||  (M = {

    opacity: O ? 0 : 1,
    height: O ? 0 : d,
    overflowY: O ? "hidden" : d,
    order: v ? C : d,
    pointerEvents: O ? "none" : d,
    position: O ? "absolute" : d
});
var N = {
};
O  &&  (N["aria-hidden"] = !0);
var D = u.createElement(x, (0, o.default)({

    className: (0, c.default)(!r  &&  n, g),
    style: (0, i.default)((0, i.default)({
    }, M), b)
}, N, _, {

ref: t
}), S);
return v  &&  (D = u.createElement(s.default, {

    onResize: function(e) {

        P(e.offsetWidth)
    },
disabled: h
}, D)),
D
}
var v = u.forwardRef(p);
v.displayName = "Item";
t.default = v
}
