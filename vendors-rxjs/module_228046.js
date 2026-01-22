/**
 * Module: module_228046
 * Original ID: 228046
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.timer = void 0;
var r = n(514496),
i = n(483235),
o = n(670667),
a = n(718168);
t.timer = function(e, t, n) {

    void 0   == =  e  &&  (e = 0),
    void 0   == =  n  &&  (n = i.async);
    var u = -1;
    return null  !=  t  &&  (o.isScheduler(t) ? n = t : u = t),
    new r.Observable((function(t) {

        var r = a.isValidDate(e) ? +e - n.now() : e;
        r < 0  &&  (r = 0);
        var i = 0;
        return n.schedule((function() {

            t.closed  ||  (t.next(i++), 0  <=  u ? this.schedule(void 0, u) : t.complete())
        }), r)
}))
}
}
