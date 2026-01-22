/**
 * Module: module_353358
 * Original ID: 353358
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getArrDiff = function(e, t) {

    var n = new Set(e),
    a = new Set(t),
    o = new Set;
    return n.forEach((function(e) {

        a.has(e)  ||  o.add(e)
    })),
Array.from(o)
},
t.getArrUnion = function(e, t) {

    var n = new Set(e),
    a = new Set(t),
    o = new Set;
    return n.forEach((function(e) {

        a.has(e)  &&  o.add(e)
    })),
Array.from(o)
}
}
