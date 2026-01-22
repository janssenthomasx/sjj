/**
 * Module: TimeoutError
 * Original ID: 714052
 * Exports: TimeoutError
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.timeout = t.TimeoutError = void 0;
var r = n(483235),
i = n(718168),
o = n(371241),
a = n(267411),
u = n(461254),
s = n(257029),
l = n(570664);

function c(e) {

    throw new t.TimeoutError(e)
}
t.TimeoutError = u.createErrorClass((function(e) {

    return function(t) {

        void 0   == =  t  &&  (t = null), e(this), this.message = "Timeout has occurred", this.name = "TimeoutError", this.info = t
    }
})),
t.timeout = function(e, t) {

    var n = i.isValidDate(e) ? {

        first: e
    } : "number"  ==  typeof e ? {

    each: e
} : e,
u = n.first,
f = n.each,
d = n.with,
p = void 0   == =  d ? c : d,
h = n.scheduler,
v = void 0   == =  h ? null  !=  t ? t : r.asyncScheduler : h,
m = n.meta,
g = void 0   == =  m ? null : m;
if (null  ==  u  &&  null  ==  f) throw new TypeError("No timeout provided.");
return o.operate((function(e, t) {

    var n, r, i = null,
    o = 0,
    c = function(e) {

        r = l.executeSchedule(t, v, (function() {

            try {

                n.unsubscribe(), a.innerFrom(p({

                    meta: g,
                    lastValue: i,
                    seen: o
                })).subscribe(t)
        } catch (e) {

        t.error(e)
    }
}), e)
};
n = e.subscribe(s.createOperatorSubscriber(t, (function(e) {

    null  ==  r  ||  r.unsubscribe(), o++, t.next(i = e), f > 0  &&  c(f)
}), void 0, void 0, (function() {

(null  ==  r ? void 0 : r.closed)  ||  null  ==  r  ||  r.unsubscribe(), i = null
}))), !o  &&  c(null  !=  u ? "number"  ==  typeof u ? u : +u - v.now() : f)
}))
}
}
