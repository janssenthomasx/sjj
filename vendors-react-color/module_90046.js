/**
 * Module: module_90046
 * Original ID: 90046
 */

(e, t, n) => {

    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t, n) {

    var r = a.useRef(null);
    r.current = {

        open: t,
        triggerOpen: n
    },
a.useEffect((function() {

    function t(t) {

        var n = t.target;
        n.shadowRoot  &&  t.composed  &&  (n = t.composedPath()[0]  ||  n), r.current.open  &&  e().filter((function(e) {

            return e
        })).every((function(e) {

        return !e.contains(n)  &&  e  ! ==   n
    }))  &&  r.current.triggerOpen(!1)
}
return window.addEventListener("mousedown", t),
function() {

    return window.removeEventListener("mousedown", t)
}
}), [])
};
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
}(n(304883))
}
