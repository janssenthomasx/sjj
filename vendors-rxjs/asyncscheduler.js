/**
 * Module: AsyncScheduler
 * Original ID: 843506
 * Exports: AsyncScheduler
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
t.AsyncScheduler = void 0;
var o = n(204308),
a = function(e) {

    function t(t, n) {

        void 0   == =  n  &&  (n = o.Scheduler.now);
        var r = e.call(this, t, n)  ||  this;
        return r.actions = [],
        r._active = !1,
        r
    }
return i(t, e),
t.prototype.flush = function(e) {

    var t = this.actions;
    if (this._active) t.push(e);
    else {

        var n;
        this._active = !0;
        do {

            if (n = e.execute(e.state, e.delay)) break
        } while (e = t.shift());
    if (this._active = !1, n) {

        for (; e = t.shift();) e.unsubscribe();
        throw n
    }
}
},
t
}(o.Scheduler);
t.AsyncScheduler = a
}
