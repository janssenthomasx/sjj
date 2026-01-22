/**
 * Module: b
 * Original ID: 90
 * Exports: b, a
 */

function(e, t, n) {

    "use strict";
    n.d(t, "b", (function() {

        return b
    }
)),
n.d(t, "a", (function() {

    return a
}
));
var r = n(3)
,
i = (t = n(6),
n(40));
function b(e, t) {

    return void 0   == =  t  &&  (t = 0),
    function(n) {

        return n.lift(new s(e, t))
    }
}
var a,
s = (u.prototype.call = function(e, t) {

    return t.subscribe(new a(e, this.scheduler, this.delay))
}
,
u),
a = (a = t.a,
r.a(c, a),
c.dispatch = function(e) {

    var t = e.notification;
    e = e.destination;
    t.observe(e),
    this.unsubscribe()
}
,
c.prototype.scheduleMessage = function(e) {

    this.destination.add(this.scheduler.schedule(c.dispatch, this.delay, new h(e, this.destination)))
}
,
c.prototype._next = function(e) {

    this.scheduleMessage(i.a.createNext(e))
}
,
c.prototype._error = function(e) {

    this.scheduleMessage(i.a.createError(e)),
    this.unsubscribe()
}
,
c.prototype._complete = function() {

    this.scheduleMessage(i.a.createComplete()),
    this.unsubscribe()
}
,
c),
h = function(e, t) {

    this.notification = e,
    this.destination = t
};
function c(e, t, n) {

    return void 0   == =  n  &&  (n = 0),
    e = a.call(this, e)  ||  this,
    e.scheduler = t,
    e.delay = n,
    e
}
function u(e, t) {

    void 0   == =  t  &&  (t = 0),
    this.scheduler = e,
    this.delay = t
}
}
