/**
 * Module: module_286442
 * Original ID: 286442
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.dateTimestampProvider = void 0,
t.dateTimestampProvider = {

    now: function() {

        return (t.dateTimestampProvider.delegate  ||  Date).now()
    },
delegate: void 0
}
}
