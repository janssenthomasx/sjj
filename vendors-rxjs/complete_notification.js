/**
 * Module: COMPLETE_NOTIFICATION
 * Original ID: 975390
 * Exports: COMPLETE_NOTIFICATION
 */

(e, t) => {

    "use strict";

    function n(e, t, n) {

        return {

            kind: e,
            value: t,
            error: n
        }
}
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.createNotification = t.nextNotification = t.errorNotification = t.COMPLETE_NOTIFICATION = void 0,
t.COMPLETE_NOTIFICATION = n("C", void 0, void 0),
t.errorNotification = function(e) {

    return n("E", void 0, e)
},
t.nextNotification = function(e) {

    return n("N", e, void 0)
},
t.createNotification = n
}
