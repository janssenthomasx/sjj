/**
 * Module: a
 * Original ID: 94
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    n.d(t, "a", (function() {

        return a
    }
));
var r = n(3)
,
i = n(24)
,
o = n(32)
,
a = (t = n(16),
n(15));
function a() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e[t] = arguments[t];
    if (1   == =  e.length) {

        if (!Object(i.a)(e[0]))
        return e[0];
        e = e[0]
    }
return Object(o.a)(e, void 0).lift(new h)
}
var l,
h = (p.prototype.call = function(e, t) {

    return t.subscribe(new c(e))
}
,
p),
c = (l = t.a,
r.a(u, l),
u.prototype._next = function(e) {

    this.observables.push(e)
}
,
u.prototype._complete = function() {

    var e = this.observables
    , t = e.length;
    if (0   == =  t)
    this.destination.complete();
    else {

        for (var n = 0; n < t  &&  !this.hasFirst; n++) {

            var r = e[n];
            r = Object(a.a)(this, r, r, n);
            this.subscriptions  &&  this.subscriptions.push(r),
            this.add(r)
        }
    this.observables = null
}
}
,
u.prototype.notifyNext = function(e, t, n, r, i) {

    if (!this.hasFirst) {

        this.hasFirst = !0;
        for (var o, a = 0; a < this.subscriptions.length; a++)
        a  ! ==   n  &&  ((o = this.subscriptions[a]).unsubscribe(),
        this.remove(o));
        this.subscriptions = null
    }
this.destination.next(t)
}
,
u);
function u(e) {

    return e = l.call(this, e)  ||  this,
    e.hasFirst = !1,
    e.observables = [],
    e.subscriptions = [],
    e
}
function p() {
}
}
