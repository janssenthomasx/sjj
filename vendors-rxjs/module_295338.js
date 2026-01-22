/**
 * Module: module_295338
 * Original ID: 295338
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.range = void 0;
var r = n(514496),
i = n(740718);
t.range = function(e, t, n) {

    if (null  ==  t  &&  (t = e, e = 0), t  <=  0) return i.EMPTY;
    var o = t + e;
    return new r.Observable(n ? function(t) {

        var r = e;
        return n.schedule((function() {

            r < o ? (t.next(r++), this.schedule()) : t.complete()
        }))
} : function(t) {

for (var n = e; n < o  &&  !t.closed;) t.next(n++);
t.complete()
})
}
}
