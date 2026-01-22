/**
 * Module: b
 * Original ID: 85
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
i = n(6)
,
o = n(19)
,
a = (t = n(12),
n(21));
function b(e, t, n, r) {

    return function(i) {

        return i.lift(new p(e, t, n, r))
    }
}
var l,
h,
c,
u,
p = (S.prototype.call = function(e, t) {

    return t.subscribe(new d(e, this.keySelector, this.elementSelector, this.durationSelector, this.subjectSelector))
}
,
S),
d = (u = i.a,
r.a(b, u),
b.prototype._next = function(e) {

    var t;
    try {

        t = this.keySelector(e)
    } catch (e) {

    return void this.error(e)
}
this._group(e, t)
}
,
b.prototype._group = function(e, t) {

    var n, r = this.groups, i = (r = r  ||  (this.groups = new Map)).get(t);
    if (this.elementSelector)
    try {

        n = this.elementSelector(e)
    } catch (e) {

    this.error(e)
}
else
n = e;
if (!i  &&  (i = this.subjectSelector ? this.subjectSelector() : new a.a,
r.set(t, i),
r = new a(t, i, this),
this.destination.next(r),
this.durationSelector)) {

    r = void 0;
    try {

        r = this.durationSelector(new a(t, i))
    } catch (e) {

    return void this.error(e)
}
this.add(r.subscribe(new f(t, i, this)))
}
i.closed  ||  i.next(n)
}
,
b.prototype._error = function(e) {

    var t = this.groups;
    t  &&  (t.forEach((function(t, n) {

        t.error(e)
    }
)),
t.clear()),
this.destination.error(e)
}
,
b.prototype._complete = function() {

    var e = this.groups;
    e  &&  (e.forEach((function(e, t) {

        e.complete()
    }
)),
e.clear()),
this.destination.complete()
}
,
b.prototype.removeGroup = function(e) {

    this.groups.delete(e)
}
,
b.prototype.unsubscribe = function() {

    this.closed  ||  (this.attemptedToUnsubscribe = !0,
    0   == =  this.count  &&  u.prototype.unsubscribe.call(this))
}
,
b),
f = (c = i.a,
r.a(w, c),
w.prototype._next = function(e) {

    this.complete()
}
,
w.prototype._unsubscribe = function() {

    var e = this.parent
    , t = this.key;
    this.key = this.parent = null,
    e  &&  e.removeGroup(t)
}
,
w),
a = (h = t.a,
r.a(v, h),
v.prototype._subscribe = function(e) {

    var t = new o.a
    , n = this.refCountSubscription
    , r = this.groupSubject;
    return n  &&  !n.closed  &&  t.add(new y(n)),
    t.add(r.subscribe(e)),
    t
}
,
v),
y = (l = o.a,
r.a(m, l),
m.prototype.unsubscribe = function() {

    var e = this.parent;
    e.closed  ||  this.closed  ||  (l.prototype.unsubscribe.call(this),
    --e.count,
    0   == =  e.count  &&  e.attemptedToUnsubscribe  &&  e.unsubscribe())
}
,
m);
function m(e) {

    var t = l.call(this)  ||  this;
    return (t.parent = e).count++,
    t
}
function v(e, t, n) {

    var r = h.call(this)  ||  this;
    return r.key = e,
    r.groupSubject = t,
    r.refCountSubscription = n,
    r
}
function w(e, t, n) {

    var r = c.call(this, t)  ||  this;
    return r.key = e,
    r.group = t,
    r.parent = n,
    r
}
function b(e, t, n, r, i) {

    return e = u.call(this, e)  ||  this,
    e.keySelector = t,
    e.elementSelector = n,
    e.durationSelector = r,
    e.subjectSelector = i,
    e.groups = null,
    e.attemptedToUnsubscribe = !1,
    e.count = 0,
    e
}
function S(e, t, n, r) {

    this.keySelector = e,
    this.elementSelector = t,
    this.durationSelector = n,
    this.subjectSelector = r
}
}
