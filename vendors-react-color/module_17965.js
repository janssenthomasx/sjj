/**
 * Module: module_17965
 * Original ID: 17965
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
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
i = r(n(166861));
t.default = function(e) {

    var t,
    n = e.className,
    r = e.customizeIcon,
    a = e.customizeIconProps,
    l = e.onMouseDown,
    u = e.onClick,
    c = e.children;
    return t = "function"  ==  typeof r ? r(a) : r,
    o.createElement("span", {

        className: n,
        onMouseDown: function(e) {

            e.preventDefault(), l  &&  l(e)
        },
    style: {

        userSelect: "none",
        WebkitUserSelect: "none"
    },
unselectable: "on",
onClick: u,
"aria-hidden": !0
}, void 0  ! ==   t ? t : o.createElement("span", {

className: (0, i.default)(n.split(/\s+/).map((function(e) {

    return "".concat(e, "-icon")
})))
}, c))
}
}
