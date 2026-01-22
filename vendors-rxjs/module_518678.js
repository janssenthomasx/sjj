/**
 * Module: module_518678
 * Original ID: 518678
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.pluck = void 0;
var r = n(632701);
t.pluck = function() {

    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
    var n = e.length;
    if (0   == =  n) throw new Error("list of properties cannot be empty.");
    return r.map((function(t) {

        for (var r = t, i = 0; i < n; i++) {

            var o = null  ==  r ? void 0 : r[e[i]];
            if (void 0   == =  o) return;
            r = o
        }
    return r
}))
}
}
