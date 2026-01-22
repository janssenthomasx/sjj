/**
 * Module: a
 * Original ID: 53
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    n.d(t, "a", (function() {

        return a
    }
));
t = n(3);
var r,
i,
a = (i = n(19).a,
t.a(s, i),
s.prototype.schedule = function(e, t) {

    return void 0   == =  t  &&  (t = 0),
    this
}
,
r = s,
t.a(a, r),
a.prototype.schedule = function(e, t) {

    if (void 0   == =  t  &&  (t = 0),
    this.closed)
    return this;
    this.state = e;
    var n = this.id;
    e = this.scheduler;
    return null  !=  n  &&  (this.id = this.recycleAsyncId(e, n, t)),
    this.pending = !0,
    this.delay = t,
    this.id = this.id  ||  this.requestAsyncId(e, this.id, t),
    this
}
,
a.prototype.requestAsyncId = function(e, t, n) {

    return void 0   == =  n  &&  (n = 0),
    setInterval(e.flush.bind(e, this), n)
}
,
a.prototype.recycleAsyncId = function(e, t, n) {

    if (null  ! ==   (n = void 0   == =  n ? 0 : n)  &&  this.delay   == =  n  &&  !1   == =  this.pending)
    return t;
    clearInterval(t)
}
,
a.prototype.execute = function(e, t) {

    return this.closed ? new Error("executing a cancelled action") : (this.pending = !1,
    t = this._execute(e, t),
    t  ||  void (!1   == =  this.pending  &&  null  !=  this.id  &&  (this.id = this.recycleAsyncId(this.scheduler, this.id, null))))
}
,
a.prototype._execute = function(e, t) {

    var n = !1
    , r = void 0;
    try {

        this.work(e)
    } catch (e) {

    n = !0,
    r = !!e  &&  e  ||  new Error(e)
}
if (n)
return this.unsubscribe(),
r
}
,
a.prototype._unsubscribe = function() {

    var e = this.id
    , t = this.scheduler
    , n = t.actions
    , r = n.indexOf(this);
    this.work = null,
    this.state = null,
    this.pending = !1,
    this.scheduler = null,
    -1  ! ==   r  &&  n.splice(r, 1),
    null  !=  e  &&  (this.id = this.recycleAsyncId(t, e, null)),
    this.delay = null
}
,
a);
function a(e, t) {

    var n = r.call(this, e, t)  ||  this;
    return n.scheduler = e,
    n.work = t,
    n.pending = !1,
    n
}
function s(e, t) {

    return i.call(this)  ||  this
}
}
