/**
 * Module: b
 * Original ID: 21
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
var r,
i,
o,
a = n(3),
s = n(12),
l = (t = n(6),
n(19)),
h = n(43),
c = n(98),
b = (n = n(63),
o = t.a,
a.a(y, o),
y),
a = (i = s.a,
a.a(g, i),
g.prototype[n.a] = function() {

    return new b(this)
}
,
g.prototype.lift = function(e) {

    var t = new d(this, this);
    return t.operator = e,
    t
}
,
g.prototype.next = function(e) {

    if (this.closed)
    throw new h.a;
    if (!this.isStopped)
    for (var t = this.observers, n = t.length, r = t.slice(), i = 0; i < n; i++)
    r[i].next(e)
}
,
g.prototype.error = function(e) {

    if (this.closed)
    throw new h.a;
    this.hasError = !0,
    this.thrownError = e,
    this.isStopped = !0;
    for (var t = this.observers, n = t.length, r = t.slice(), i = 0; i < n; i++)
    r[i].error(e);
    this.observers.length = 0
}
,
g.prototype.complete = function() {

    if (this.closed)
    throw new h.a;
    this.isStopped = !0;
    for (var e = this.observers, t = e.length, n = e.slice(), r = 0; r < t; r++)
    n[r].complete();
    this.observers.length = 0
}
,
g.prototype.unsubscribe = function() {

    this.isStopped = !0,
    this.closed = !0,
    this.observers = null
}
,
g.prototype._trySubscribe = function(e) {

    if (this.closed)
    throw new h.a;
    return i.prototype._trySubscribe.call(this, e)
}
,
g.prototype._subscribe = function(e) {

    if (this.closed)
    throw new h.a;
    return this.hasError ? (e.error(this.thrownError),
    l.a.EMPTY) : this.isStopped ? (e.complete(),
    l.a.EMPTY) : (this.observers.push(e),
    new c.a(this, e))
}
,
g.prototype.asObservable = function() {

    var e = new s.a;
    return e.source = this,
    e
}
,
g.create = function(e, t) {

    return new d(e, t)
}
,
g),
d = (r = a,
a.a(f, r),
f.prototype.next = function(e) {

    var t = this.destination;
    t  &&  t.next  &&  t.next(e)
}
,
f.prototype.error = function(e) {

    var t = this.destination;
    t  &&  t.error  &&  this.destination.error(e)
}
,
f.prototype.complete = function() {

    var e = this.destination;
    e  &&  e.complete  &&  this.destination.complete()
}
,
f.prototype._subscribe = function(e) {

    return this.source ? this.source.subscribe(e) : l.a.EMPTY
}
,
f);
function f(e, t) {

    var n = r.call(this)  ||  this;
    return n.destination = e,
    n.source = t,
    n
}
function g() {

    var e = i.call(this)  ||  this;
    return e.observers = [],
    e.closed = !1,
    e.isStopped = !1,
    e.hasError = !1,
    e.thrownError = null,
    e
}
function y(e) {

    var t = o.call(this, e)  ||  this;
    return t.destination = e,
    t
}
}
