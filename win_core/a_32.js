/**
 * Module: a
 * Original ID: 33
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
a = (r = n(6).a,
t.a(o, r),
o.prototype._next = function(e) {

    this.parent.notifyNext(this.outerValue, e, this.outerIndex, this.index++, this)
}
,
o.prototype._error = function(e) {

    this.parent.notifyError(e, this),
    this.unsubscribe()
}
,
o.prototype._complete = function() {

    this.parent.notifyComplete(this),
    this.unsubscribe()
}
,
o);
function o(e, t, n) {

    var a = r.call(this)  ||  this;
    return a.parent = e,
    a.outerValue = t,
    a.outerIndex = n,
    a.index = 0,
    a
}
}
