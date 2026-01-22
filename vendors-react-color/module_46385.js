/**
 * Module: module_46385
 * Original ID: 46385
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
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
u = r(n(520581)),
c = r(n(476422));
var s = function(e) {

    var t = e.visible,
    n = e.getContainer,
    r = e.forceRender,
    a = e.destroyOnClose,
    s = void 0  ! ==   a  &&  a,
    f = e.afterClose,
    d = l.useState(t),
    p = (0, i.default)(d, 2),
    v = p[0],
    h = p[1];
    return l.useEffect((function() {

        t  &&  h(!0)
    }), [t]),
!1   == =  n ? l.createElement(c.default, (0, o.default)({
}, e, {

getOpenCount: function() {

    return 2
}
})) : r  ||  !s  ||  v ? l.createElement(u.default, {

visible: t,
forceRender: r,
getContainer: n
}, (function(t) {

return l.createElement(c.default, (0, o.default)({
}, e, {

destroyOnClose: s,
afterClose: function() {

    null  ==  f  ||  f(), h(!1)
}
}, t))
})) : null
};
s.displayName = "Dialog";
t.default = s
}
