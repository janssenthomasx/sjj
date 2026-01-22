/**
 * Module: module_640131
 * Original ID: 640131
 */

(e, n) => {

    "use strict";
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.easeInOutCubic = function(e, n, t, r) {

    var a = t - n;
    if ((e  /=  r / 2) < 1) return a / 2 * e * e * e + n;
    return a / 2 * ((e  -=  2) * e * e + 2) + n
}
}
