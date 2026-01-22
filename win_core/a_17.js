/**
 * Module: a
 * Original ID: 89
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
n(43)),
a = (r = t.a,
i.a(s, r),
Object.defineProperty(s.prototype, "value", {

    get: function() {

        return this.getValue()
    },
enumerable: !0,
configurable: !0
}),
s.prototype._subscribe = function(e) {

    var t = r.prototype._subscribe.call(this, e);
    return t  &&  !t.closed  &&  e.next(this._value),
    t
}
,
s.prototype.getValue = function() {

    if (this.hasError)
    throw this.thrownError;
    if (this.closed)
    throw new o.a;
    return this._value
}
,
s.prototype.next = function(e) {

    r.prototype.next.call(this, this._value = e)
}
,
s);
function s(e) {

    var t = r.call(this)  ||  this;
    return t._value = e,
    t
}
}
