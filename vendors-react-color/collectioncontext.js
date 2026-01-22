/**
 * Module: CollectionContext
 * Original ID: 55219
 * Exports: Collection, CollectionContext
 */

(e, t, n) => {

    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Collection = function(e) {

    var t = e.children,
    n = e.onBatchResize,
    r = a.useRef(0),
    i = a.useRef([]),
    l = a.useContext(o),
    u = a.useCallback((function(e, t, a) {

        r.current  +=  1;
        var o = r.current;
        i.current.push({

            size: e,
            element: t,
            data: a
        }), Promise.resolve().then((function() {

        o   == =  r.current  &&  (null  ==  n  ||  n(i.current), i.current = [])
    })), null  ==  l  ||  l(e, t, a)
}), [n, l]);
return a.createElement(o.Provider, {

    value: u
}, t)
},
t.CollectionContext = void 0;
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
}(n(304883));
var o = t.CollectionContext = a.createContext(null)
}
