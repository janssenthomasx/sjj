/**
 * Module: a
 * Original ID: 98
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
a = (r = n(19).a,
t.a(o, r),
o.prototype.unsubscribe = function() {

    var e, t;
    this.closed  ||  (this.closed = !0,
    e = (t = this.subject).observers,
    this.subject = null,
    !e  ||  0   == =  e.length  ||  t.isStopped  ||  t.closed  ||  -1  ! ==   (t = e.indexOf(this.subscriber))  &&  e.splice(t, 1))
}
,
o);
function o(e, t) {

    var n = r.call(this)  ||  this;
    return n.subject = e,
    n.subscriber = t,
    n.closed = !1,
    n
}
}
