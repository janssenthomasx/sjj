/**
 * Module: module_396311
 * Original ID: 396311
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.startWith = void 0;
var r = n(513195),
i = n(966673),
o = n(371241);
t.startWith = function() {

    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
    var n = i.popScheduler(e);
    return o.operate((function(t, i) {

        (n ? r.concat(e, t, n) : r.concat(e, t)).subscribe(i)
    }))
}
}
