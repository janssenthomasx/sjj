/**
 * Module: AsyncAction
 * Original ID: 961409
 * Exports: AsyncAction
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
t.AsyncAction = void 0;
var o = n(92909),
a = n(448351),
u = n(20673),
s = function(e) {

    function t(t, n) {

        var r = e.call(this, t, n)  ||  this;
        return r.scheduler = t,
        r.work = n,
        r.pending = !1,
        r
    }
return i(t, e),
t.prototype.schedule = function(e, t) {

    var n;
    if (void 0   == =  t  &&  (t = 0), this.closed) return this;
    this.state = e;
    var r = this.id,
    i = this.scheduler;
    return null  !=  r  &&  (this.id = this.recycleAsyncId(i, r, t)),
    this.pending = !0,
    this.delay = t,
    this.id = null  ! ==   (n = this.id)  &&  void 0  ! ==   n ? n : this.requestAsyncId(i, this.id, t),
    this
},
t.prototype.requestAsyncId = function(e, t, n) {

    return void 0   == =  n  &&  (n = 0),
    a.intervalProvider.setInterval(e.flush.bind(e, this), n)
},
t.prototype.recycleAsyncId = function(e, t, n) {

    if (void 0   == =  n  &&  (n = 0), null  !=  n  &&  this.delay   == =  n  &&  !1   == =  this.pending) return t;
    null  !=  t  &&  a.intervalProvider.clearInterval(t)
},
t.prototype.execute = function(e, t) {

    if (this.closed) return new Error("executing a cancelled action");
    this.pending = !1;
    var n = this._execute(e, t);
    if (n) return n;
    !1   == =  this.pending  &&  null  !=  this.id  &&  (this.id = this.recycleAsyncId(this.scheduler, this.id, null))
},
t.prototype._execute = function(e, t) {

    var n,
    r = !1;
    try {

        this.work(e)
    } catch (e) {

    r = !0,
    n = e  ||  new Error("Scheduled action threw falsy error")
}
if (r) return this.unsubscribe(),
n
},
t.prototype.unsubscribe = function() {

    if (!this.closed) {

        var t = this.id,
        n = this.scheduler,
        r = n.actions;
        this.work = this.state = this.scheduler = null,
        this.pending = !1,
        u.arrRemove(r, this),
        null  !=  t  &&  (this.id = this.recycleAsyncId(n, t, null)),
        this.delay = null,
        e.prototype.unsubscribe.call(this)
    }
},
t
}(o.Action);
t.AsyncAction = s
}
