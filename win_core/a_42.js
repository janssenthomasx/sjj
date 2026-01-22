/**
 * Module: a
 * Original ID: 67
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    function a() {

        return function(e) {

            return e.lift(new o(e))
        }
}
n.d(t, "a", (function() {

    return a
}
)),
t = n(3),
n = n(6);
var i,
o = (l.prototype.call = function(e, t) {

    var n = this.connectable;
    return n._refCount++,
    e = new a(e, n),
    t = t.subscribe(e),
    e.closed  ||  (e.connection = n.connect()),
    t
}
,
l),
a = (i = n.a,
t.a(s, i),
s.prototype._unsubscribe = function() {

    var e, t = this.connectable;
    t ? (this.connectable = null,
    (e = t._refCount)  <=  0 ? this.connection = null : (t._refCount = e - 1,
    1 < e ? this.connection = null : (e = this.connection,
    t = t._connection,
    this.connection = null,
    !t  ||  e  &&  t  ! ==   e  ||  t.unsubscribe()))) : this.connection = null
}
,
s);
function s(e, t) {

    return e = i.call(this, e)  ||  this,
    e.connectable = t,
    e
}
function l(e) {

    this.connectable = e
}
}
