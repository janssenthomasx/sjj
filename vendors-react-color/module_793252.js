/**
 * Module: module_793252
 * Original ID: 793252
 */

(e, t, n) => {

    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    });
var a = {
};
t.default = void 0;
var o = function(e, t) {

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
}(n(992081));
Object.keys(o).forEach((function(e) {

    "default"  ! ==   e  &&  "__esModule"  ! ==   e  &&  (Object.prototype.hasOwnProperty.call(a, e)  ||  e in t  &&  t[e]   == =  o[e]  ||  Object.defineProperty(t, e, {

        enumerable: !0,
        get: function() {

            return o[e]
        }
}))
}));
t.default = o.default
}
