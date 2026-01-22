/**
 * Module: Subject
 * Original ID: 546745
 * Exports: AnonymousSubject, Subject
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
}),
o = this  &&  this.__values  ||  function(e) {

    var t = "function"  ==  typeof Symbol  &&  Symbol.iterator,
    n = t  &&  e[t],
    r = 0;
    if (n) return n.call(e);
    if (e  &&  "number"  ==  typeof e.length) return {

        next: function() {

            return e  &&  r  >=  e.length  &&  (e = void 0),
            {

                value: e  &&  e[r++],
                done: !e
            }
    }
};
throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.AnonymousSubject = t.Subject = void 0;
var a = n(514496),
u = n(535260),
s = n(935456),
l = n(20673),
c = n(31637),
f = function(e) {

    function t() {

        var t = e.call(this)  ||  this;
        return t.closed = !1,
        t.currentObservers = null,
        t.observers = [],
        t.isStopped = !1,
        t.hasError = !1,
        t.thrownError = null,
        t
    }
return i(t, e),
t.prototype.lift = function(e) {

    var t = new d(this, this);
    return t.operator = e,
    t
},
t.prototype._throwIfClosed = function() {

    if (this.closed) throw new s.ObjectUnsubscribedError
},
t.prototype.next = function(e) {

    var t = this;
    c.errorContext((function() {

        var n, r;
        if (t._throwIfClosed(), !t.isStopped) {

            t.currentObservers  ||  (t.currentObservers = Array.from(t.observers));
            try {

                for (var i = o(t.currentObservers), a = i.next(); !a.done; a = i.next()) {

                    a.value.next(e)
                }
        } catch (e) {

        n = {

            error: e
        }
} finally {

try {

    a  &&  !a.done  &&  (r = i.return)  &&  r.call(i)
} finally {

if (n) throw n.error
}
}
}
}))
},
t.prototype.error = function(e) {

    var t = this;
    c.errorContext((function() {

        if (t._throwIfClosed(), !t.isStopped) {

            t.hasError = t.isStopped = !0, t.thrownError = e;
            for (var n = t.observers; n.length;) n.shift().error(e)
        }
}))
},
t.prototype.complete = function() {

    var e = this;
    c.errorContext((function() {

        if (e._throwIfClosed(), !e.isStopped) {

            e.isStopped = !0;
            for (var t = e.observers; t.length;) t.shift().complete()
        }
}))
},
t.prototype.unsubscribe = function() {

    this.isStopped = this.closed = !0,
    this.observers = this.currentObservers = null
},
Object.defineProperty(t.prototype, "observed", {

    get: function() {

        var e;
        return (null   == =  (e = this.observers)  ||  void 0   == =  e ? void 0 : e.length) > 0
    },
enumerable: !1,
configurable: !0
}),
t.prototype._trySubscribe = function(t) {

    return this._throwIfClosed(),
    e.prototype._trySubscribe.call(this, t)
},
t.prototype._subscribe = function(e) {

    return this._throwIfClosed(),
    this._checkFinalizedStatuses(e),
    this._innerSubscribe(e)
},
t.prototype._innerSubscribe = function(e) {

    var t = this,
    n = this,
    r = n.hasError,
    i = n.isStopped,
    o = n.observers;
    return r  ||  i ? u.EMPTY_SUBSCRIPTION : (this.currentObservers = null, o.push(e), new u.Subscription((function() {

        t.currentObservers = null, l.arrRemove(o, e)
    })))
},
t.prototype._checkFinalizedStatuses = function(e) {

    var t = this,
    n = t.hasError,
    r = t.thrownError,
    i = t.isStopped;
    n ? e.error(r) : i  &&  e.complete()
},
t.prototype.asObservable = function() {

    var e = new a.Observable;
    return e.source = this,
    e
},
t.create = function(e, t) {

    return new d(e, t)
},
t
}(a.Observable);
t.Subject = f;
var d = function(e) {

    function t(t, n) {

        var r = e.call(this)  ||  this;
        return r.destination = t,
        r.source = n,
        r
    }
return i(t, e),
t.prototype.next = function(e) {

    var t,
    n;
    null   == =  (n = null   == =  (t = this.destination)  ||  void 0   == =  t ? void 0 : t.next)  ||  void 0   == =  n  ||  n.call(t, e)
},
t.prototype.error = function(e) {

    var t,
    n;
    null   == =  (n = null   == =  (t = this.destination)  ||  void 0   == =  t ? void 0 : t.error)  ||  void 0   == =  n  ||  n.call(t, e)
},
t.prototype.complete = function() {

    var e,
    t;
    null   == =  (t = null   == =  (e = this.destination)  ||  void 0   == =  e ? void 0 : e.complete)  ||  void 0   == =  t  ||  t.call(e)
},
t.prototype._subscribe = function(e) {

    var t,
    n;
    return null  ! ==   (n = null   == =  (t = this.source)  ||  void 0   == =  t ? void 0 : t.subscribe(e))  &&  void 0  ! ==   n ? n : u.EMPTY_SUBSCRIPTION
},
t
}(f);
t.AnonymousSubject = d
}
