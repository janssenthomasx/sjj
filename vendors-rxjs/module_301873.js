/**
 * Module: module_301873
 * Original ID: 301873
 */

(e, t, n) => {

    "use strict";
    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = r(n(65482)),
o = r(n(88246));
t.default = function(e, t, n) {

    var r = (e = e  ||  {
    }).random  ||  (e.rng  ||  i.default)();
if (r[6] = 15 & r[6] | 64, r[8] = 63 & r[8] | 128, t) {

    n = n  ||  0;
    for (var a = 0; a < 16; ++a) t[n + a] = r[a];
    return t
}
return (0, o.default)(r)
}
}
