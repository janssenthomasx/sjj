/**
 * Module: a
 * Original ID: 68
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    n.d(t, "a", (function() {

        return a
    }
));
var r,
i = n(3),
o = (t = n(21),
n(96)),
a = n(19),
s = n(90),
l = n(43),
h = n(98),
a = (r = t.a,
i.a(p, r),
p.prototype.nextInfiniteTimeWindow = function(e) {

    var t = this._events;
    t.push(e),
    t.length > this._bufferSize  &&  t.shift(),
    r.prototype.next.call(this, e)
}
,
p.prototype.nextTimeWindow = function(e) {

    this._events.push(new u(this._getNow(), e)),
    this._trimBufferThenGetEvents(),
    r.prototype.next.call(this, e)
}
,
p.prototype._subscribe = function(e) {

    var t, n = this._infiniteTimeWindow, r = n ? this._events : this._trimBufferThenGetEvents(), i = this.scheduler, o = r.length;
    if (this.closed)
    throw new l.a;
    if (t = this.isStopped  ||  this.hasError ? a.a.EMPTY : (this.observers.push(e),
    new h.a(this, e)),
    i  &&  e.add(e = new s.a(e, i)),
    n)
    for (var a = 0; a < o  &&  !e.closed; a++)
    e.next(r[a]);
    else
    for (a = 0; a < o  &&  !e.closed; a++)
    e.next(r[a].value);
    return this.hasError ? e.error(this.thrownError) : this.isStopped  &&  e.complete(),
    t
}
,
p.prototype._getNow = function() {

    return (this.scheduler  ||  o.a).now()
}
,
p.prototype._trimBufferThenGetEvents = function() {

    for (var e = this._getNow(), t = this._bufferSize, n = this._windowTime, r = this._events, i = r.length, o = 0; o < i  &&  !(e - r[o].time < n); )
    o++;
    return 0 < (o = t < i ? Math.max(o, i - t) : o)  &&  r.splice(0, o),
    r
}
,
p),
u = function(e, t) {

    this.time = e,
    this.value = t
};
function p(e, t, n) {

    void 0   == =  e  &&  (e = Number.POSITIVE_INFINITY),
    void 0   == =  t  &&  (t = Number.POSITIVE_INFINITY);
    var i = r.call(this)  ||  this;
    return i.scheduler = n,
    i._events = [],
    i._infiniteTimeWindow = !1,
    i._bufferSize = e < 1 ? 1 : e,
    i._windowTime = t < 1 ? 1 : t,
    t   == =  Number.POSITIVE_INFINITY ? (i._infiniteTimeWindow = !0,
    i.next = i.nextInfiniteTimeWindow) : i.next = i.nextTimeWindow,
    i
}
}
