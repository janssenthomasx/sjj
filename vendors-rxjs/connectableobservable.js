/**
 * Module: ConnectableObservable
 * Original ID: 684044
 * Exports: ConnectableObservable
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
t.ConnectableObservable = void 0;
var o = n(514496),
a = n(535260),
u = n(554495),
s = n(257029),
l = n(371241),
c = function(e) {

    function t(t, n) {

        var r = e.call(this)  ||  this;
        return r.source = t,
        r.subjectFactory = n,
        r._subject = null,
        r._refCount = 0,
        r._connection = null,
        l.hasLift(t)  &&  (r.lift = t.lift),
        r
    }
return i(t, e),
t.prototype._subscribe = function(e) {

    return this.getSubject().subscribe(e)
},
t.prototype.getSubject = function() {

    var e = this._subject;
    return e  &&  !e.isStopped  ||  (this._subject = this.subjectFactory()),
    this._subject
},
t.prototype._teardown = function() {

    this._refCount = 0;
    var e = this._connection;
    this._subject = this._connection = null,
    null  ==  e  ||  e.unsubscribe()
},
t.prototype.connect = function() {

    var e = this,
    t = this._connection;
    if (!t) {

        t = this._connection = new a.Subscription;
        var n = this.getSubject();
        t.add(this.source.subscribe(s.createOperatorSubscriber(n, void 0, (function() {

            e._teardown(), n.complete()
        }), (function(t) {

        e._teardown(), n.error(t)
    }), (function() {

    return e._teardown()
})))),
t.closed  &&  (this._connection = null, t = a.Subscription.EMPTY)
}
return t
},
t.prototype.refCount = function() {

    return u.refCount()(this)
},
t
}(o.Observable);
t.ConnectableObservable = c
}
