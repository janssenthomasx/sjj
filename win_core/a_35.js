/**
 * Module: a
 * Original ID: 46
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
i = n(15)
,
o = (t = n(16),
n(33))
,
a = n(26)
,
s = n(29);
function a(e, t, n) {

    return void 0   == =  n  &&  (n = Number.POSITIVE_INFINITY),
    "function"  ==  typeof t ? function(r) {

        return r.pipe(a((function(n, r) {

            return Object(s.a)(e(n, r)).pipe(Object(a.a)((function(e, i) {

                return t(n, e, r, i)
            }
    )))
}
), n))
}
: ("number"  ==  typeof t  &&  (n = t),
function(t) {

    return t.lift(new c(e, n))
}
)
}
var h,
c = (d.prototype.call = function(e, t) {

    return t.subscribe(new u(e, this.project, this.concurrent))
}
,
d),
u = (h = t.a,
r.a(p, h),
p.prototype._next = function(e) {

    this.active < this.concurrent ? this._tryNext(e) : this.buffer.push(e)
}
,
p.prototype._tryNext = function(e) {

    var t, n = this.index++;
    try {

        t = this.project(e, n)
    } catch (e) {

    return void this.destination.error(e)
}
this.active++,
this._innerSub(t, e, n)
}
,
p.prototype._innerSub = function(e, t, n) {

    var r = new o.a(this, void 0, void 0);
    this.destination.add(r),
    Object(i.a)(this, e, t, n, r)
}
,
p.prototype._complete = function() {

    this.hasCompleted = !0,
    0   == =  this.active  &&  0   == =  this.buffer.length  &&  this.destination.complete(),
    this.unsubscribe()
}
,
p.prototype.notifyNext = function(e, t, n, r, i) {

    this.destination.next(t)
}
,
p.prototype.notifyComplete = function(e) {

    var t = this.buffer;
    this.remove(e),
    this.active--,
    0 < t.length ? this._next(t.shift()) : 0   == =  this.active  &&  this.hasCompleted  &&  this.destination.complete()
}
,
p);
function p(e, t, n) {

    return void 0   == =  n  &&  (n = Number.POSITIVE_INFINITY),
    e = h.call(this, e)  ||  this,
    e.project = t,
    e.concurrent = n,
    e.hasCompleted = !1,
    e.buffer = [],
    e.active = 0,
    e.index = 0,
    e
}
function d(e, t) {

    void 0   == =  t  &&  (t = Number.POSITIVE_INFINITY),
    this.project = e,
    this.concurrent = t
}
}
