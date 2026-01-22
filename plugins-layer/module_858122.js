/**
 * Module: module_858122
 * Original ID: 858122
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.createListenEvent = function(e, t) {

    return {

        getListenSignal: e,
        listen: t
    }
},
t.createLogData = function(e, t, n, i, a, r, o, s) {

    return {

        name: e,
        params: t,
        sendNow: n,
        triggerType: i,
        enableNotes: a,
        endParamsCallback: r,
        currentTime: o,
        performanceCurrentTime: s
    }
}
}
