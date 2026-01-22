/**
 * Module: Util
 * Original ID: 8741
 * Exports: Util
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Util = void 0;
t.Util = {

    difference: function(e, t) {

        var n = [],
        a = t;
        return e.forEach((function(e, o) {

            t.indexOf(e) < 0 ? n.push(e) : a.splice(a.indexOf(e), 1)
        })),
    n.concat(a)  ||  []
},
addFunc: function(e, t) {

    return Math.abs(e) + Math.abs(t)
}
}
}
