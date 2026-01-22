/**
 * Module: module_994637
 * Original ID: 994637
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.partition = void 0;
var r = n(96003),
i = n(225265);
t.partition = function(e, t) {

    return function(n) {

        return [i.filter(e, t)(n),
            i.filter(r.not(e, t))(n)]
    }
}
}
