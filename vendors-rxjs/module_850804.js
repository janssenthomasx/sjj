/**
 * Module: module_850804
 * Original ID: 850804
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.delayWhen = void 0;
var r = n(513195),
i = n(441732),
o = n(520364),
a = n(584284),
u = n(417985),
s = n(267411);
t.delayWhen = function e(t, n) {

    return n ? function(a) {

        return r.concat(n.pipe(i.take(1), o.ignoreElements()), a.pipe(e(t)))
    } : u.mergeMap((function(e, n) {

    return s.innerFrom(t(e, n)).pipe(i.take(1), a.mapTo(e))
}))
}
}
