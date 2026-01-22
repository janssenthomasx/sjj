/**
 * Module: module_192791
 * Original ID: 192791
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.merge = void 0;
var r = n(958144),
i = n(267411),
o = n(740718),
a = n(966673),
u = n(796883);
t.merge = function() {

    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
    var n = a.popScheduler(e),
    s = a.popNumber(e, 1 / 0),
    l = e;
    return l.length ? 1   == =  l.length ? i.innerFrom(l[0]) : r.mergeAll(s)(u.from(l, n)) : o.EMPTY
}
}
