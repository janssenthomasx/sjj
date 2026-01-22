/**
 * Module: module_849630
 * Original ID: 849630
 */

(e, t, n) => {

    "use strict";
    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.argsArgArrayOrObject = void 0;
var i = Array.isArray,
o = Object.getPrototypeOf,
a = Object.prototype,
u = Object.keys;
t.argsArgArrayOrObject = function(e) {

    if (1   == =  e.length) {

        var t = e[0];
        if (i(t)) return {

            args: t,
            keys: null
        };
    if ((s = t)  &&  "object"   == =  r(s)  &&  o(s)   == =  a) {

        var n = u(t);
        return {

            args: n.map((function(e) {

                return t[e]
            })),
        keys: n
    }
}
}
var s;
return {

    args: e,
    keys: null
}
}
}
