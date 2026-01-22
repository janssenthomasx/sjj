/**
 * Module: module_659846
 * Original ID: 659846
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = l.useRef(null),
    n = l.useState(e),
    r = (0, i.default)(n, 2),
    a = r[0],
    c = r[1],
    s = l.useRef([]);
    return l.useEffect((function() {

        return function() {

            return t.current  &&  u.default.cancel(t.current)
        }
}), []),
[a,
    function(e) {

        null   == =  t.current  &&  (s.current = [], t.current = (0, u.default)((function() {

            c((function(e) {

                var n = e;
                return s.current.forEach((function(e) {

                    n = (0, o.default)((0, o.default)({
                    }, n), e)
            })), t.current = null, n
    }))
})));
s.current.push(e)
}]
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
u = r(n(967297))
}
