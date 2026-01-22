/**
 * Module: a
 * Original ID: 96
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    n.d(t, "a", (function() {

        return a
    }
));
var r,
i,
o = n(3),
a = (t = (i = n(53).a,
o.a(l, i),
l.prototype.schedule = function(e, t) {

    return 0 < (t = void 0   == =  t ? 0 : t) ? i.prototype.schedule.call(this, e, t) : (this.delay = t,
    this.state = e,
    this.scheduler.flush(this),
    this)
}
,
l.prototype.execute = function(e, t) {

    return 0 < t  ||  this.closed ? i.prototype.execute.call(this, e, t) : this._execute(e, t)
}
,
l.prototype.requestAsyncId = function(e, t, n) {

    return null  ! ==   (n = void 0   == =  n ? 0 : n)  &&  0 < n  ||  null   == =  n  &&  0 < this.delay ? i.prototype.requestAsyncId.call(this, e, t, n) : e.flush(this)
}
,
l),
r = n(51).a,
o.a(s, r),
new s(t));
function s() {

    return null  ! ==   r  &&  r.apply(this, arguments)  ||  this
}
function l(e, t) {

    var n = i.call(this, e, t)  ||  this;
    return n.scheduler = e,
    n.work = t,
    n
}
}
