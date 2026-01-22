/**
 * Module: module_355
 * Original ID: 355
 */

function(t, e, n) {

    "use strict";
    Object.defineProperty(e, "__esModule", {

        value: !0
    });
var o = n(428);

function r(t, e, n) {

    return {

        currentTime: n.currentTime  ||  Date.now(),
        performanceCurrentTime: n.performanceCurrentTime  ||  (0, o.performanceDateNow)()
    }
}
r.collecterName = "currentTime",
r.dataExtend = !0,
e.default = r
}
