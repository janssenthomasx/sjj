/**
 * Module: module_410837
 * Original ID: 410837
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.partition = void 0;
var r = n(96003),
i = n(225265),
o = n(267411);
t.partition = function(e, t, n) {

    return [i.filter(t, n)(o.innerFrom(e)),
        i.filter(r.not(t, n))(o.innerFrom(e))]
}
}
