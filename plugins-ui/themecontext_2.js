/**
 * Module: ThemeContext
 * Original ID: 922666
 * Exports: ThemeContext
 */

(e, t, n) => {

    "use strict";
    var i = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ThemeContext = void 0,
t.useTheme = function() {

    return (0, o.useContext)(a)
};
var o = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    o = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a,
        r,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  i(e)  &&  "function"  !=  typeof e) return s;
    if (a = t ? o : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((r = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (r.get  ||  r.set) ? a(s, l, r) : s[l] = e[l]);
return s
}(e, t)
}(n(304883));
var a = t.ThemeContext = o.default.createContext("light")
}
