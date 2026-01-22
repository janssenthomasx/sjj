/**
 * Module: module_549863
 * Original ID: 549863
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
c = r(t(722592)),
s = t(861826);
n.default = function(e) {

    var n = l.useRef(!1),
    t = l.useRef(),
    r = l.useState(!1),
    a = (0, i.default)(r, 2),
    u = a[0],
    d = a[1];
    l.useEffect((function() {

        var n;
        if (e.autoFocus) {

            var r = t.current;
            n = setTimeout((function() {

                return r.focus()
            }))
    }
return function() {

    n  &&  clearTimeout(n)
}
}), []);
var f = e.type,
p = e.children,
m = e.prefixCls,
h = e.buttonProps;
return l.createElement(c.default, (0, o.default)({
}, (0, s.convertLegacyProps)(f), {

onClick: function() {

    var t = e.actionFn,
    r = e.closeModal;
    if (!n.current)
    if (n.current = !0, t) {

        var a;
        if (t.length) a = t(r), n.current = !1;
        else if (!(a = t())) return void r();
        ! function(t) {

            var r = e.closeModal;
            t  &&  t.then  &&  (d(!0), t.then((function() {

                r.apply(void 0, arguments)
            }), (function(e) {

            console.error(e), d(!1), n.current = !1
        })))
}(a)
} else r()
},
loading: u,
prefixCls: m
}, h, {

ref: t
}), p)
}
}
