/**
 * Module: module_815304
 * Original ID: 815304
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function(e) {

    var n = l.useState(e),
    t = (0, o.default)(n, 2),
    r = t[0],
    a = t[1],
    s = (0, i.useRef)(null),
    u = (0, i.useRef)([]),
    d = (0, i.useRef)(!1);
    return l.useEffect((function() {

        return function() {

            d.current = !0, c.default.cancel(s.current)
        }
}), []),
[r,
    function(e) {

        if (d.current) return;
        null   == =  s.current  &&  (u.current = [], s.current = (0, c.default)((function() {

            s.current = null, a((function(e) {

                var n = e;
                return u.current.forEach((function(e) {

                    n = e(n)
                })), n
        }))
})));
u.current.push(e)
}]
};
var o = r(t(33557)),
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
l = i,
c = r(t(967297))
}
