/**
 * Module: module_224
 * Original ID: 224
 */

function(t, e, n) {

    "use strict";
    Object.defineProperty(e, "__esModule", {

        value: !0
    }),
e.collecterDecortator = void 0;
var o = n(431),
r = n(676),
i = {
};
r.keys().forEach((function(t) {

    var e = r(t).default,
    n = e.collecterName;
    n  &&  !i[n]  &&  (i[n] = e)
})),
e.collecterDecortator = function(t) {

    return function(e) {

        e.prototype instanceof o.default ? (t = t  ||  e.collecterName  ||  "")  &&  (i[t] = e) : console.error("".concat(e.name, " not Collecter;
        nead Inheritance Collecter"))
    }
},
e.default = i
}
