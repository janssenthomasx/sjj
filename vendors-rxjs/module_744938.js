/**
 * Module: module_744938
 * Original ID: 744938
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.switchScan = void 0;
var r = n(543857),
i = n(371241);
t.switchScan = function(e, t) {

    return i.operate((function(n, i) {

        var o = t;
        return r.switchMap((function(t, n) {

            return e(o, t, n)
        }), (function(e, t) {

        return o = t, t
    }))(n).subscribe(i),
function() {

    o = null
}
}))
}
}
