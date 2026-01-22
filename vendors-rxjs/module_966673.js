/**
 * Module: module_966673
 * Original ID: 966673
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.popNumber = t.popScheduler = t.popResultSelector = void 0;
var r = n(419132),
i = n(670667);

function o(e) {

    return e[e.length - 1]
}
t.popResultSelector = function(e) {

    return r.isFunction(o(e)) ? e.pop() : void 0
},
t.popScheduler = function(e) {

    return i.isScheduler(o(e)) ? e.pop() : void 0
},
t.popNumber = function(e, t) {

    return "number"  ==  typeof o(e) ? e.pop() : t
}
}
