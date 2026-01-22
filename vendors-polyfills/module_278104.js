/**
 * Module: module_278104
 * Original ID: 278104
 */

(e, n) => {

    "use strict";
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.getFieldId = function(e, n) {

    if (!e.length) return;
    var t = e.join("_");
    return n ? "".concat(n, "_").concat(t) : t
},
n.toArray = function(e) {

    return void 0   == =  e  ||  !1   == =  e ? [] : Array.isArray(e) ? e : [e]
}
}
