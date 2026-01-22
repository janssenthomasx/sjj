/**
 * Module: module_78511
 * Original ID: 78511
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.using = void 0;
var r = n(514496),
i = n(267411),
o = n(740718);
t.using = function(e, t) {

    return new r.Observable((function(n) {

        var r = e(),
        a = t(r);
        return (a ? i.innerFrom(a) : o.EMPTY).subscribe(n),
        function() {

            r  &&  r.unsubscribe()
        }
}))
}
}
