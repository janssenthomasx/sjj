/**
 * Module: BehaviorSubject
 * Original ID: 707843
 * Exports: BehaviorSubject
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
t.BehaviorSubject = void 0;
var o = function(e) {

    function t(t) {

        var n = e.call(this)  ||  this;
        return n._value = t,
        n
    }
return i(t, e),
Object.defineProperty(t.prototype, "value", {

    get: function() {

        return this.getValue()
    },
enumerable: !1,
configurable: !0
}),
t.prototype._subscribe = function(t) {

    var n = e.prototype._subscribe.call(this, t);
    return !n.closed  &&  t.next(this._value),
    n
},
t.prototype.getValue = function() {

    var e = this,
    t = e.hasError,
    n = e.thrownError,
    r = e._value;
    if (t) throw n;
    return this._throwIfClosed(),
    r
},
t.prototype.next = function(t) {

    e.prototype.next.call(this, this._value = t)
},
t
}(n(546745).Subject);
t.BehaviorSubject = o
}
