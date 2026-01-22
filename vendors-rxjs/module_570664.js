/**
 * Module: module_570664
 * Original ID: 570664
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.executeSchedule = void 0,
t.executeSchedule = function(e, t, n, r, i) {

    void 0   == =  r  &&  (r = 0),
    void 0   == =  i  &&  (i = !1);
    var o = t.schedule((function() {

        n(), i ? e.add(this.schedule(null, r)) : this.unsubscribe()
    }), r);
if (e.add(o), !i) return o
}
}
