/**
 * Module: module_499372
 * Original ID: 499372
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.scheduleAsyncIterable = void 0;
var r = n(514496),
i = n(570664);
t.scheduleAsyncIterable = function(e, t) {

    if (!e) throw new Error("Iterable cannot be null");
    return new r.Observable((function(n) {

        i.executeSchedule(n, t, (function() {

            var r = e[Symbol.asyncIterator]();
            i.executeSchedule(n, t, (function() {

                r.next().then((function(e) {

                    e.done ? n.complete() : n.next(e.value)
                }))
        }), 0, !0)
}))
}))
}
}
