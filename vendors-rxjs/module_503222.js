/**
 * Module: module_503222
 * Original ID: 503222
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.scheduleIterable = void 0;
var r = n(514496),
i = n(694302),
o = n(419132),
a = n(570664);
t.scheduleIterable = function(e, t) {

    return new r.Observable((function(n) {

        var r;
        return a.executeSchedule(n, t, (function() {

            r = e[i.iterator](), a.executeSchedule(n, t, (function() {

                var e, t, i;
                try {

                    t = (e = r.next()).value, i = e.done
                } catch (e) {

                return void n.error(e)
            }
        i ? n.complete() : n.next(t)
    }), 0, !0)
})),
function() {

    return o.isFunction(null  ==  r ? void 0 : r.return)  &&  r.return()
}
}))
}
}
