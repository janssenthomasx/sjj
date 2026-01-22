/**
 * Module: module_563580
 * Original ID: 563580
 */

(e, n, t) => {

    "use strict";
    var r = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var a = function(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    a = new WeakMap;
    return function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return l;
    if (o = n ? a : t) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, n)
}(t(304883));
n.default = function(e) {

    return a.createElement("div", {

        className: e.className,
        onClick: function(e) {

            return e.stopPropagation()
        }
}, e.children)
}
}
