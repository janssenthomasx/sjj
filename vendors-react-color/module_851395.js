/**
 * Module: module_851395
 * Original ID: 851395
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.useLayoutUpdateEffect = t.default = void 0;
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
}(n(304883));
var i = (0, r(n(953196)).default)() ? o.useLayoutEffect : o.useEffect,
l = function(e, t) {

    var n = o.useRef(!0);
    i((function() {

        return e(n.current)
    }), t),
i((function() {

    return n.current = !1,
    function() {

        n.current = !0
    }
}), [])
};
t.useLayoutUpdateEffect = function(e, t) {

    l((function(t) {

        if (!t) return e()
    }), t)
},
t.default = l
}
