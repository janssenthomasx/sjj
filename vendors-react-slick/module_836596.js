/**
 * Module: module_836596
 * Original ID: 836596
 */

(e, t, r) => {

    var a = r(194243).default;

    function n(t, r) {

        if ("function"  ==  typeof WeakMap) var o = new WeakMap,
        u = new WeakMap;
        return (e.exports = n = function(e, t) {

            if (!t  &&  e  &&  e.__esModule) return e;
            var r, n, i = {

                __proto__: null,
                default: e
            };
        if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return i;
        if (r = t ? u : o) {

            if (r.has(e)) return r.get(e);
            r.set(e, i)
        }
    for (var l in e) "default"  ! ==   l  &&  {
    }.hasOwnProperty.call(e, l)  &&  ((n = (r = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (n.get  ||  n.set) ? r(i, l, n) : i[l] = e[l]);
return i
}, e.exports.__esModule = !0, e.exports.default = e.exports)(t, r)
}
e.exports = n,
e.exports.__esModule = !0,
e.exports.default = e.exports
}
