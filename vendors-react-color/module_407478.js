/**
 * Module: module_407478
 * Original ID: 407478
 */

(e, t, n) => {

    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? a : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(304883)),
o = a,
i = n(180006);
t.default = function(e) {

    var t = (0, a.useRef)();

    function n(t) {

        t  &&  (t.removeEventListener(i.transitionEndName, e), t.removeEventListener(i.animationEndName, e))
    }
return o.useEffect((function() {

    return function() {

        n(t.current)
    }
}), []),
[function(r) {

        t.current  &&  t.current  ! ==   r  &&  n(t.current),
        r  &&  r  ! ==   t.current  &&  (r.addEventListener(i.transitionEndName, e), r.addEventListener(i.animationEndName, e), t.current = r)
    },
n]
}
}
