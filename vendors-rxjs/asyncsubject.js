/**
 * Module: AsyncSubject
 * Original ID: 648389
 * Exports: AsyncSubject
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
t.AsyncSubject = void 0;
var o = function(e) {

    function t() {

        var t = null  ! ==   e  &&  e.apply(this, arguments)  ||  this;
        return t._value = null,
        t._hasValue = !1,
        t._isComplete = !1,
        t
    }
return i(t, e),
t.prototype._checkFinalizedStatuses = function(e) {

    var t = this,
    n = t.hasError,
    r = t._hasValue,
    i = t._value,
    o = t.thrownError,
    a = t.isStopped,
    u = t._isComplete;
    n ? e.error(o) : (a  ||  u)  &&  (r  &&  e.next(i), e.complete())
},
t.prototype.next = function(e) {

    this.isStopped  ||  (this._value = e, this._hasValue = !0)
},
t.prototype.complete = function() {

    var t = this,
    n = t._hasValue,
    r = t._value;
    t._isComplete  ||  (this._isComplete = !0, n  &&  e.prototype.next.call(this, r), e.prototype.complete.call(this))
},
t
}(n(546745).Subject);
t.AsyncSubject = o
}
