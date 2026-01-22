/**
 * Module: ThemeContext
 * Original ID: 806794
 * Exports: ThemeContext
 */

(e, t, n) => {

    "use strict";
    var o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ThemeContext = void 0,
t.useTheme = function() {

    return (0, a.useContext)(i)
};
var a = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883));
var i = t.ThemeContext = a.default.createContext("teaching-light")
}
