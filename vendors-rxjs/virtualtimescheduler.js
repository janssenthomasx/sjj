/**
 * Module: VirtualTimeScheduler
 * Original ID: 523335
 * Exports: VirtualAction, VirtualTimeScheduler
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
t.VirtualAction = t.VirtualTimeScheduler = void 0;
var o = n(961409),
a = n(535260),
u = function(e) {

    function t(t, n) {

        void 0   == =  t  &&  (t = s),
        void 0   == =  n  &&  (n = 1 / 0);
        var r = e.call(this, t, (function() {

            return r.frame
        }))  ||  this;
    return r.maxFrames = n,
    r.frame = 0,
    r.index = -1,
    r
}
return i(t, e),
t.prototype.flush = function() {

    for (var e, t, n = this.actions, r = this.maxFrames;
    (t = n[0])  &&  t.delay  <=  r  &&  (n.shift(), this.frame = t.delay, !(e = t.execute(t.state, t.delay))););
    if (e) {

        for (; t = n.shift();) t.unsubscribe();
        throw e
    }
},
t.frameTimeFactor = 10,
t
}(n(843506).AsyncScheduler);
t.VirtualTimeScheduler = u;
var s = function(e) {

    function t(t, n, r) {

        void 0   == =  r  &&  (r = t.index  +=  1);
        var i = e.call(this, t, n)  ||  this;
        return i.scheduler = t,
        i.work = n,
        i.index = r,
        i.active = !0,
        i.index = t.index = r,
        i
    }
return i(t, e),
t.prototype.schedule = function(n, r) {

    if (void 0   == =  r  &&  (r = 0), Number.isFinite(r)) {

        if (!this.id) return e.prototype.schedule.call(this, n, r);
        this.active = !1;
        var i = new t(this.scheduler, this.work);
        return this.add(i),
        i.schedule(n, r)
    }
return a.Subscription.EMPTY
},
t.prototype.requestAsyncId = function(e, n, r) {

    void 0   == =  r  &&  (r = 0),
    this.delay = e.frame + r;
    var i = e.actions;
    return i.push(this),
    i.sort(t.sortActions),
    1
},
t.prototype.recycleAsyncId = function(e, t, n) {

    void 0   == =  n  &&  (n = 0)
},
t.prototype._execute = function(t, n) {

    if (!0   == =  this.active) return e.prototype._execute.call(this, t, n)
},
t.sortActions = function(e, t) {

    return e.delay   == =  t.delay ? e.index   == =  t.index ? 0 : e.index > t.index ? 1 : -1 : e.delay > t.delay ? 1 : -1
},
t
}(o.AsyncAction);
t.VirtualAction = s
}
