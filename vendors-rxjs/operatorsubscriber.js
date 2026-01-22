/**
 * Module: OperatorSubscriber
 * Original ID: 257029
 * Exports: OperatorSubscriber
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
t.OperatorSubscriber = t.createOperatorSubscriber = void 0;
var o = n(684755);
t.createOperatorSubscriber = function(e, t, n, r, i) {

    return new a(e, t, n, r, i)
};
var a = function(e) {

    function t(t, n, r, i, o, a) {

        var u = e.call(this, t)  ||  this;
        return u.onFinalize = o,
        u.shouldUnsubscribe = a,
        u._next = n ? function(e) {

            try {

                n(e)
            } catch (e) {

            t.error(e)
        }
} : e.prototype._next,
u._error = i ? function(e) {

    try {

        i(e)
    } catch (e) {

    t.error(e)
} finally {

this.unsubscribe()
}
} : e.prototype._error,
u._complete = r ? function() {

    try {

        r()
    } catch (e) {

    t.error(e)
} finally {

this.unsubscribe()
}
} : e.prototype._complete,
u
}
return i(t, e),
t.prototype.unsubscribe = function() {

    var t;
    if (!this.shouldUnsubscribe  ||  this.shouldUnsubscribe()) {

        var n = this.closed;
        e.prototype.unsubscribe.call(this),
        !n  &&  (null   == =  (t = this.onFinalize)  ||  void 0   == =  t  ||  t.call(this))
    }
},
t
}(o.Subscriber);
t.OperatorSubscriber = a
}
