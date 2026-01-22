/**
 * Module: a
 * Original ID: 6
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    n.d(t, "a", (function() {

        return a
    }
));
var r,
i,
o = n(3),
a = n(48),
s = n(79),
l = n(19),
h = (t = n(63),
n(34)),
c = n(56),
a = (i = l.a,
o.a(f, i),
f.prototype[t.a] = function() {

    return this
}
,
f.create = function(e, t, n) {

    return n = new f(e, t, n),
    n.syncErrorThrowable = !1,
    n
}
,
f.prototype.next = function(e) {

    this.isStopped  ||  this._next(e)
}
,
f.prototype.error = function(e) {

    this.isStopped  ||  (this.isStopped = !0,
    this._error(e))
}
,
f.prototype.complete = function() {

    this.isStopped  ||  (this.isStopped = !0,
    this._complete())
}
,
f.prototype.unsubscribe = function() {

    this.closed  ||  (this.isStopped = !0,
    i.prototype.unsubscribe.call(this))
}
,
f.prototype._next = function(e) {

    this.destination.next(e)
}
,
f.prototype._error = function(e) {

    this.destination.error(e),
    this.unsubscribe()
}
,
f.prototype._complete = function() {

    this.destination.complete(),
    this.unsubscribe()
}
,
f.prototype._unsubscribeAndRecycle = function() {

    var e = this._parent
    , t = this._parents;
    return this._parent = null,
    this._parents = null,
    this.unsubscribe(),
    this.closed = !1,
    this.isStopped = !1,
    this._parent = e,
    this._parents = t,
    this._parentSubscription = null,
    this
}
,
f),
p = (r = a,
o.a(d, r),
d.prototype.next = function(e) {

    var t;
    !this.isStopped  &&  this._next  &&  (t = this._parentSubscriber,
    h.a.useDeprecatedSynchronousErrorHandling  &&  t.syncErrorThrowable ? this.__tryOrSetError(t, this._next, e)  &&  this.unsubscribe() : this.__tryOrUnsub(this._next, e))
}
,
d.prototype.error = function(e) {

    if (!this.isStopped) {

        var t = this._parentSubscriber
        , n = h.a.useDeprecatedSynchronousErrorHandling;
        if (this._error)
        n  &&  t.syncErrorThrowable ? this.__tryOrSetError(t, this._error, e) : this.__tryOrUnsub(this._error, e),
        this.unsubscribe();
        else if (t.syncErrorThrowable)
        n ? (t.syncErrorValue = e,
        t.syncErrorThrown = !0) : Object(c.a)(e),
        this.unsubscribe();
        else {

            if (this.unsubscribe(),
            n)
            throw e;
            Object(c.a)(e)
        }
}
}
,
d.prototype.complete = function() {

    var e, t, n = this;
    this.isStopped  ||  (e = this._parentSubscriber,
    this._complete  &&  (t = function() {

        return n._complete.call(n._context)
    }
,
h.a.useDeprecatedSynchronousErrorHandling  &&  e.syncErrorThrowable ? this.__tryOrSetError(e, t) : this.__tryOrUnsub(t)),
this.unsubscribe())
}
,
d.prototype.__tryOrUnsub = function(e, t) {

    try {

        e.call(this._context, t)
    } catch (e) {

    if (this.unsubscribe(),
    h.a.useDeprecatedSynchronousErrorHandling)
    throw e;
    Object(c.a)(e)
}
}
,
d.prototype.__tryOrSetError = function(e, t, n) {

    if (!h.a.useDeprecatedSynchronousErrorHandling)
    throw new Error("bad call");
    try {

        t.call(this._context, n)
    } catch (t) {

    return h.a.useDeprecatedSynchronousErrorHandling ? (e.syncErrorValue = t,
    e.syncErrorThrown = !0) : Object(c.a)(t),
    !0
}
return !1
}
,
d.prototype._unsubscribe = function() {

    var e = this._parentSubscriber;
    this._context = null,
    this._parentSubscriber = null,
    e.unsubscribe()
}
,
d);
function d(e, t, n, i) {

    var o,
    l = r.call(this)  ||  this;
    return l._parentSubscriber = e,
    e = l,
    Object(a.a)(t) ? o = t : t  &&  (o = t.next,
    n = t.error,
    i = t.complete,
    t  ! ==   s.a  &&  (e = Object.create(t),
    Object(a.a)(e.unsubscribe)  &&  l.add(e.unsubscribe.bind(e)),
    e.unsubscribe = l.unsubscribe.bind(l))),
    l._context = e,
    l._next = o,
    l._error = n,
    l._complete = i,
    l
}
function f(e, t, n) {

    var r = i.call(this)  ||  this;
    switch (r.syncErrorValue = null,
    r.syncErrorThrown = !1,
    r.syncErrorThrowable = !1,
    r.isStopped = !1,
    r._parentSubscription = null,
    arguments.length) {

        case 0:
        r.destination = s.a;
        break;
        case 1:
        if (!e) {

            r.destination = s.a;
            break
        }
    if ("object"  ==  typeof e) {

        e instanceof f ? (r.syncErrorThrowable = e.syncErrorThrowable,
        (r.destination = e).add(r)) : (r.syncErrorThrowable = !0,
        r.destination = new p(r, e));
        break
    }
default:
r.syncErrorThrowable = !0,
r.destination = new p(r, e, t, n)
}
return r
}
}
