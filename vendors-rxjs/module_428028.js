/**
 * Module: module_428028
 * Original ID: 428028
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.publish = void 0;
var r = n(546745),
i = n(933477),
o = n(915805);
t.publish = function(e) {

    return e ? function(t) {

        return o.connect(e)(t)
    } : function(e) {

    return i.multicast(new r.Subject)(e)
}
}
}
