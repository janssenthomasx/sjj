/**
 * Module: QueueAction
 * Original ID: 129150
 * Exports: QueueAction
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
t.QueueAction = void 0;
var o = function(e) {

    function t(t, n) {

        var r = e.call(this, t, n)  ||  this;
        return r.scheduler = t,
        r.work = n,
        r
    }
return i(t, e),
t.prototype.schedule = function(t, n) {

    return void 0   == =  n  &&  (n = 0),
    n > 0 ? e.prototype.schedule.call(this, t, n) : (this.delay = n, this.state = t, this.scheduler.flush(this), this)
},
t.prototype.execute = function(t, n) {

    return n > 0  ||  this.closed ? e.prototype.execute.call(this, t, n) : this._execute(t, n)
},
t.prototype.requestAsyncId = function(t, n, r) {

    return void 0   == =  r  &&  (r = 0),
    null  !=  r  &&  r > 0  ||  null  ==  r  &&  this.delay > 0 ? e.prototype.requestAsyncId.call(this, t, n, r) : (t.flush(this), 0)
},
t
}(n(961409).AsyncAction);
t.QueueAction = o
}
