/**
 * Module: module_661883
 * Original ID: 661883
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.timestamp = void 0;
var r = n(286442),
i = n(632701);
t.timestamp = function(e) {

    return void 0   == =  e  &&  (e = r.dateTimestampProvider),
    i.map((function(t) {

        return {

            value: t,
            timestamp: e.now()
        }
}))
}
}
