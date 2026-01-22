/**
 * Module: module_504746
 * Original ID: 504746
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
i = r(t(33557)),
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
c = r(t(243385)),
s = r(t(224211)),
u = r(t(26069)),
d = t(367524);
var f = function(e, n) {

    var t = e.afterClose,
    r = e.config,
    a = l.useState(!0),
    f = (0, i.default)(a, 2),
    p = f[0],
    m = f[1],
    h = l.useState(r),
    b = (0, i.default)(h, 2),
    g = b[0],
    v = b[1],
    y = l.useContext(d.ConfigContext),
    w = y.direction,
    x = y.getPrefixCls,
    k = x("modal"),
    O = x();

    function E() {

        m(!1);
        for (var e = arguments.length, n = new Array(e), t = 0; t < e; t++) n[t] = arguments[t];
        var r = n.some((function(e) {

            return e  &&  e.triggerCancel
        }));
    g.onCancel  &&  r  &&  g.onCancel()
}
return l.useImperativeHandle(n, (function() {

    return {

        destroy: E,
        update: function(e) {

            v((function(n) {

                return (0, o.default)((0, o.default)({
                }, n), e)
        }))
}
}
})),
l.createElement(u.default, {

    componentName: "Modal",
    defaultLocale: s.default.Modal
}, (function(e) {

return l.createElement(c.default, (0, o.default)({

    prefixCls: k,
    rootPrefixCls: O
}, g, {

close: E,
visible: p,
afterClose: t,
okText: g.okText  ||  (g.okCancel ? e.okText : e.justOkText),
direction: w,
cancelText: g.cancelText  ||  e.cancelText
}))
}))
};
n.default = l.forwardRef(f)
}
