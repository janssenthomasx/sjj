/**
 * Module: ReplaySubject
 * Original ID: 282412
 * Exports: ReplaySubject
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
t.ReplaySubject = void 0;
var o = n(546745),
a = n(286442),
u = function(e) {

    function t(t, n, r) {

        void 0   == =  t  &&  (t = 1 / 0),
        void 0   == =  n  &&  (n = 1 / 0),
        void 0   == =  r  &&  (r = a.dateTimestampProvider);
        var i = e.call(this)  ||  this;
        return i._bufferSize = t,
        i._windowTime = n,
        i._timestampProvider = r,
        i._buffer = [],
        i._infiniteTimeWindow = !0,
        i._infiniteTimeWindow = n   == =  1 / 0,
        i._bufferSize = Math.max(1, t),
        i._windowTime = Math.max(1, n),
        i
    }
return i(t, e),
t.prototype.next = function(t) {

    var n = this,
    r = n.isStopped,
    i = n._buffer,
    o = n._infiniteTimeWindow,
    a = n._timestampProvider,
    u = n._windowTime;
    r  ||  (i.push(t), !o  &&  i.push(a.now() + u)),
    this._trimBuffer(),
    e.prototype.next.call(this, t)
},
t.prototype._subscribe = function(e) {

    this._throwIfClosed(),
    this._trimBuffer();
    for (var t = this._innerSubscribe(e), n = this._infiniteTimeWindow, r = this._buffer.slice(), i = 0; i < r.length  &&  !e.closed; i  +=  n ? 1 : 2) e.next(r[i]);
    return this._checkFinalizedStatuses(e),
    t
},
t.prototype._trimBuffer = function() {

    var e = this,
    t = e._bufferSize,
    n = e._timestampProvider,
    r = e._buffer,
    i = e._infiniteTimeWindow,
    o = (i ? 1 : 2) * t;
    if (t < 1 / 0  &&  o < r.length  &&  r.splice(0, r.length - o), !i) {

        for (var a = n.now(), u = 0, s = 1; s < r.length  &&  r[s]  <=  a; s  +=  2) u = s;
        u  &&  r.splice(0, u + 1)
    }
},
t
}(o.Subject);
t.ReplaySubject = u
}
