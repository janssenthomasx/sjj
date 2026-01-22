/**
 * Module: module_866560
 * Original ID: 866560
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.performanceTimestampProvider = void 0,
t.performanceTimestampProvider = {

    now: function() {

        return (t.performanceTimestampProvider.delegate  ||  performance).now()
    },
delegate: void 0
}
}
