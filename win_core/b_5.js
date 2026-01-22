/**
 * Module: b
 * Original ID: 74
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
i = n(32)
,
o = n(24)
,
a = n(6)
,
s = (t = n(16),
n(15))
,
l = n(41);
function b() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e[t] = arguments[t];
    var n = e[e.length - 1];
    return "function"  ==  typeof n  &&  e.pop(),
    Object(i.a)(e, void 0).lift(new a(n))
}
var c,
u,
a = (S.prototype.call = function(e, t) {

    return t.subscribe(new d(e, this.resultSelector))
}
,
S),
d = (u = a.a,
r.a(b, u),
b.prototype._next = function(e) {

    var t = this.iterators;
    Object(o.a)(e) ? t.push(new g(e)) : "function"  ==  typeof e[l.a] ? t.push(new f(e[l.a]())) : t.push(new y(this.destination, this, e))
}
,
b.prototype._complete = function() {

    var e = this.iterators
    , t = e.length;
    if (this.unsubscribe(),
    0  ! ==   t) {

        this.active = t;
        for (var n = 0; n < t; n++) {

            var r = e[n];
            r.stillUnsubscribed ? this.destination.add(r.subscribe(r, n)) : this.active--
        }
} else
this.destination.complete()
}
,
b.prototype.notifyInactive = function() {

    this.active--,
    0   == =  this.active  &&  this.destination.complete()
}
,
b.prototype.checkIterators = function() {

    for (var e = this.iterators, t = e.length, n = this.destination, r = 0; r < t; r++)
    if ("function"  ==  typeof (a = e[r]).hasValue  &&  !a.hasValue())
    return;
    var i = !1
    , o = [];
    for (r = 0; r < t; r++) {

        var a, s = (a = e[r]).next();
        if (a.hasCompleted()  &&  (i = !0),
        s.done)
        return void n.complete();
        o.push(s.value)
    }
this.resultSelector ? this._tryresultSelector(o) : n.next(o),
i  &&  n.complete()
}
,
b.prototype._tryresultSelector = function(e) {

    var t;
    try {

        t = this.resultSelector.apply(this, e)
    } catch (e) {

    return void this.destination.error(e)
}
this.destination.next(t)
}
,
b),
f = (w.prototype.hasValue = function() {

    return !0
}
,
w.prototype.next = function() {

    var e = this.nextResult;
    return this.nextResult = this.iterator.next(),
    e
}
,
w.prototype.hasCompleted = function() {

    var e = this.nextResult;
    return e  &&  e.done
}
,
w),
g = (v.prototype[l.a] = function() {

    return this
}
,
v.prototype.next = function(e) {

    var t = this.index++
    , n = this.array;
    return t < this.length ? {

        value: n[t],
        done: !1
    } : {

    value: null,
    done: !0
}
}
,
v.prototype.hasValue = function() {

    return this.array.length > this.index
}
,
v.prototype.hasCompleted = function() {

    return this.array.length   == =  this.index
}
,
v),
y = (c = t.a,
r.a(m, c),
m.prototype[l.a] = function() {

    return this
}
,
m.prototype.next = function() {

    var e = this.buffer;
    return 0   == =  e.length  &&  this.isComplete ? {

        value: null,
        done: !0
    } : {

    value: e.shift(),
    done: !1
}
}
,
m.prototype.hasValue = function() {

    return 0 < this.buffer.length
}
,
m.prototype.hasCompleted = function() {

    return 0   == =  this.buffer.length  &&  this.isComplete
}
,
m.prototype.notifyComplete = function() {

    0 < this.buffer.length ? (this.isComplete = !0,
    this.parent.notifyInactive()) : this.destination.complete()
}
,
m.prototype.notifyNext = function(e, t, n, r, i) {

    this.buffer.push(t),
    this.parent.checkIterators()
}
,
m.prototype.subscribe = function(e, t) {

    return Object(s.a)(this, this.observable, this, t)
}
,
m);
function m(e, t, n) {

    return e = c.call(this, e)  ||  this,
    e.parent = t,
    e.observable = n,
    e.stillUnsubscribed = !0,
    e.buffer = [],
    e.isComplete = !1,
    e
}
function v(e) {

    this.array = e,
    this.index = 0,
    this.length = 0,
    this.length = e.length
}
function w(e) {

    this.iterator = e,
    this.nextResult = e.next()
}
function b(e, t, n) {

    return void 0   == =  n  &&  (n = Object.create(null)),
    e = u.call(this, e)  ||  this,
    e.iterators = [],
    e.active = 0,
    e.resultSelector = "function"  ==  typeof t ? t : null,
    e.values = n,
    e
}
function S(e) {

    this.resultSelector = e
}
}
