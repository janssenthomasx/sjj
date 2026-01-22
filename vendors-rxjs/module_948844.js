/**
 * Module: module_948844
 * Original ID: 948844
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.pipeFromArray = t.pipe = void 0;
var r = n(281502);

function i(e) {

    return 0   == =  e.length ? r.identity : 1   == =  e.length ? e[0] : function(t) {

        return e.reduce((function(e, t) {

            return t(e)
        }), t)
}
}
t.pipe = function() {

    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
    return i(e)
},
t.pipeFromArray = i
}
