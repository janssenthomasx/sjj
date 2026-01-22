/**
 * Module: a
 * Original ID: 52
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    n.d(t, "a", (function() {

        return a
    }
));
var r,
i = n(3),
o = (t = n(21),
n(19)),
a = (r = t.a,
i.a(s, r),
s.prototype._subscribe = function(e) {

    return this.hasError ? (e.error(this.thrownError),
    o.a.EMPTY) : this.hasCompleted  &&  this.hasNext ? (e.next(this.value),
    e.complete(),
    o.a.EMPTY) : r.prototype._subscribe.call(this, e)
}
,
s.prototype.next = function(e) {

    this.hasCompleted  ||  (this.value = e,
    this.hasNext = !0)
}
,
s.prototype.error = function(e) {

    this.hasCompleted  ||  r.prototype.error.call(this, e)
}
,
s.prototype.complete = function() {

    this.hasCompleted = !0,
    this.hasNext  &&  r.prototype.next.call(this, this.value),
    r.prototype.complete.call(this)
}
,
s);
function s() {

    var e = null  ! ==   r  &&  r.apply(this, arguments)  ||  this;
    return e.value = null,
    e.hasNext = !1,
    e.hasCompleted = !1,
    e
}
}
