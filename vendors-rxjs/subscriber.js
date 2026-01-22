/**
 * Module: Subscriber
 * Original ID: 684755
 * Exports: EMPTY_OBSERVER, SafeSubscriber, Subscriber
 */

function(e, t, n) {

    "use strict";
    var r,
    i = this  &&  this.__extends  ||  (r = function(e, t) {

        return r = Object.setPrototypeOf  ||  {

            __proto__: []
        }
    instanceof Array  &&  function(e, t) {

        e.__proto__ = t
    }  ||  function(e, t) {

    for (var n in t) Object.prototype.hasOwnProperty.call(t, n)  &&  (e[n] = t[n])
}, r(e, t)
}, function(e, t) {

if ("function"  !=  typeof t  &&  null  ! ==   t) throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");

function n() {

    this.constructor = e
}
r(e, t), e.prototype = null   == =  t ? Object.create(t) : (n.prototype = t.prototype, new n)
});
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.EMPTY_OBSERVER = t.SafeSubscriber = t.Subscriber = void 0;
var o = n(419132),
a = n(535260),
u = n(872859),
s = n(158817),
l = n(642956),
c = n(975390),
f = n(942645),
d = n(31637),
p = function(e) {

    function n(n) {

        var r = e.call(this)  ||  this;
        return r.isStopped = !1,
        n ? (r.destination = n, a.isSubscription(n)  &&  n.add(r)) : r.destination = t.EMPTY_OBSERVER,
        r
    }
return i(n, e),
n.create = function(e, t, n) {

    return new g(e, t, n)
},
n.prototype.next = function(e) {

    this.isStopped ? y(c.nextNotification(e), this) : this._next(e)
},
n.prototype.error = function(e) {

    this.isStopped ? y(c.errorNotification(e), this) : (this.isStopped = !0, this._error(e))
},
n.prototype.complete = function() {

    this.isStopped ? y(c.COMPLETE_NOTIFICATION, this) : (this.isStopped = !0, this._complete())
},
n.prototype.unsubscribe = function() {

    this.closed  ||  (this.isStopped = !0, e.prototype.unsubscribe.call(this), this.destination = null)
},
n.prototype._next = function(e) {

    this.destination.next(e)
},
n.prototype._error = function(e) {

    try {

        this.destination.error(e)
    } finally {

    this.unsubscribe()
}
},
n.prototype._complete = function() {

    try {

        this.destination.complete()
    } finally {

    this.unsubscribe()
}
},
n
}(a.Subscription);
t.Subscriber = p;
var h = Function.prototype.bind;

function v(e, t) {

    return h.call(e, t)
}
var m = function() {

    function e(e) {

        this.partialObserver = e
    }
return e.prototype.next = function(e) {

    var t = this.partialObserver;
    if (t.next) try {

        t.next(e)
    } catch (e) {

    b(e)
}
},
e.prototype.error = function(e) {

    var t = this.partialObserver;
    if (t.error) try {

        t.error(e)
    } catch (e) {

    b(e)
} else b(e)
},
e.prototype.complete = function() {

    var e = this.partialObserver;
    if (e.complete) try {

        e.complete()
    } catch (e) {

    b(e)
}
},
e
}(),
g = function(e) {

    function t(t, n, r) {

        var i,
        a,
        s = e.call(this)  ||  this;
        o.isFunction(t)  ||  !t ? i = {

            next: null  !=  t ? t : void 0,
            error: null  !=  n ? n : void 0,
            complete: null  !=  r ? r : void 0
        } : s  &&  u.config.useDeprecatedNextContext ? ((a = Object.create(t)).unsubscribe = function() {

        return s.unsubscribe()
    }, i = {

    next: t.next  &&  v(t.next, a),
    error: t.error  &&  v(t.error, a),
    complete: t.complete  &&  v(t.complete, a)
}) : i = t;
return s.destination = new m(i),
s
}
return i(t, e),
t
}(p);

function b(e) {

    u.config.useDeprecatedSynchronousErrorHandling ? d.captureError(e) : s.reportUnhandledError(e)
}

function y(e, t) {

    var n = u.config.onStoppedNotification;
    n  &&  f.timeoutProvider.setTimeout((function() {

        return n(e, t)
    }))
}
t.SafeSubscriber = g,
t.EMPTY_OBSERVER = {

    closed: !0,
    next: l.noop,
    error: function(e) {

        throw e
    },
complete: l.noop
}
}
