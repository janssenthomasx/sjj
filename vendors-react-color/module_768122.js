/**
 * Module: module_768122
 * Original ID: 768122
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(446170)),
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
u = r(n(166861));
var c = l.forwardRef((function(e, t) {

    var n, r = e.prefixCls,
    a = e.forceRender,
    c = e.className,
    s = e.style,
    f = e.children,
    d = e.isActive,
    p = e.role,
    v = l.useState(d  ||  a),
    h = (0, i.default)(v, 2),
    y = h[0],
    m = h[1];
    return l.useEffect((function() {

        (a  ||  d)  &&  m(!0)
    }), [a, d]), y ? l.createElement("div", {

    ref: t,
    className: (0, u.default)("".concat(r, "-content"), (n = {
    }, (0, o.default)(n, "".concat(r, "-content-active"), d), (0, o.default)(n, "".concat(r, "-content-inactive"), !d), n), c),
style: s,
role: p
}, l.createElement("div", {

className: "".concat(r, "-content-box")
}, f)) : null
}));
c.displayName = "PanelContent";
t.default = c
}
