/**
 * Module: module_245054
 * Original ID: 245054
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.of = void 0;
var r = n(966673),
i = n(796883);
t.of = function() {

    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
    var n = r.popScheduler(e);
    return i.from(e, n)
}
}
