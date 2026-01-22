/**
 * Module: module_696196
 * Original ID: 696196
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(157005)),
i = a(n(170957)),
o = n(549629);

function a(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
t.default = function(e, t, n) {

    if (r.default.randomUUID  &&  !t  &&  !e) return r.default.randomUUID();
    var a = (e = e  ||  {
    }).random  ||  (e.rng  ||  i.default)();
if (a[6] = 15 & a[6] | 64, a[8] = 63 & a[8] | 128, t) {

    n = n  ||  0;
    for (var u = 0; u < 16; ++u) t[n + u] = a[u];
    return t
}
return (0, o.unsafeStringify)(a)
}
}
