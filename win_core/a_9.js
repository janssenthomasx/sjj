/**
 * Module: a
 * Original ID: 95
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    n.d(t, "a", (function() {

        return a
    }
));
var r = n(12)
,
i = n(23)
,
o = n(54)
,
a = n(25);
function a(e, t, n) {

    void 0   == =  e  &&  (e = 0);
    var a = -1;
    return Object(o.a)(t) ? a = Number(t) < 1 ? 1 : Number(t) : Object(a.a)(t)  &&  (n = t),
    Object(a.a)(n)  ||  (n = i.a),
    new r.a((function(t) {

        var r = Object(o.a)(e) ? e : +e - n.now();
        return n.schedule(l, r, {

            index: 0,
            period: a,
            subscriber: t
        })
}
))
}
function l(e) {

    var t = e.index
    ,
    n = e.period
    ,
    r = e.subscriber;
    if (r.next(t),
    !r.closed) {

        if (-1   == =  n)
        return r.complete();
        e.index = t + 1,
        this.schedule(e, n)
    }
}
}
