/**
 * Module: module_966481
 * Original ID: 966481
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.isImmutable = function(e) {

    return !(!e  ||  !(e.hasOwnProperty("__ownerID")  ||  e._map  &&  e._map.hasOwnProperty("__ownerID")))
},
t.denormalizeImmutable = function(e, t, n) {

    return Object.keys(e).reduce((function(t, r) {

        var a = "" + r;
        return t.has(a) ? t.set(a, n(t.get(a), e[a])) : t
    }), t)
}
}
