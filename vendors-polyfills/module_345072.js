/**
 * Module: module_345072
 * Original ID: 345072
 */

(e, n) => {

    "use strict";

    function t(e) {

        return null  !=  e  &&  e   == =  e.window
    }
Object.defineProperty(n, "__esModule", {

    value: !0
}),
n.default = function(e, n) {

    if ("undefined"  ==  typeof window) return 0;
    var r = n ? "scrollTop" : "scrollLeft",
    a = 0;
    t(e) ? a = e[n ? "pageYOffset" : "pageXOffset"] : e instanceof Document ? a = e.documentElement[r] : e  &&  (a = e[r]);
    e  &&  !t(e)  &&  "number"  !=  typeof a  &&  (a = (e.ownerDocument  ||  e).documentElement[r]);
    return a
},
n.isWindow = t
}
