/**
 * Module: Scheduler
 * Original ID: 204308
 * Exports: Scheduler
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Scheduler = void 0;
var r = n(286442),
i = function() {

    function e(t, n) {

        void 0   == =  n  &&  (n = e.now),
        this.schedulerActionCtor = t,
        this.now = n
    }
return e.prototype.schedule = function(e, t, n) {

    return void 0   == =  t  &&  (t = 0),
    new this.schedulerActionCtor(this, e).schedule(n, t)
},
e.now = r.dateTimestampProvider.now,
e
}();
t.Scheduler = i
}
