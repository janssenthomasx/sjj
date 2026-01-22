/**
 * Module: module_336
 * Original ID: 336
 */

function(t, e) {

    "use strict";
    Object.defineProperty(e, "__esModule", {

        value: !0
    }),
e.performanceDateNow = void 0,
e.performanceDateNow = function() {

    return performance  &&  performance.timeOrigin  &&  performance.now ? performance.timeOrigin + performance.now() : Date.now()
}
}
