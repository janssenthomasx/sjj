/**
 * Module: module_439680
 * Original ID: 439680
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = e.prefixCls,
    n = e.forceRender,
    r = e.className,
    a = e.style,
    c = e.id,
    s = e.active,
    f = e.animated,
    d = e.destroyInactiveTabPane,
    p = e.tabKey,
    v = e.children,
    h = l.useState(n),
    y = (0, i.default)(h, 2),
    m = y[0],
    g = y[1];
    l.useEffect((function() {

        s ? g(!0) : d  &&  g(!1)
    }), [s, d]);
var b = {
};
s  ||  (f ? (b.visibility = "hidden", b.height = 0, b.overflowY = "hidden") : b.display = "none");
return l.createElement("div", {

    id: c  &&  "".concat(c, "-panel-").concat(p),
    role: "tabpanel",
    tabIndex: s ? 0 : -1,
    "aria-labelledby": c  &&  "".concat(c, "-tab-").concat(p),
    "aria-hidden": !s,
    style: (0, o.default)((0, o.default)({
    }, b), a),
className: (0, u.default)("".concat(t, "-tabpane"), s  &&  "".concat(t, "-tabpane-active"), r)
}, (s  ||  m  ||  n)  &&  v)
};
var o = r(n(1244)),
i = r(n(33557)),
l = function(e, t) {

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
u = r(n(166861))
}
