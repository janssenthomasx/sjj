/**
 * Module: a
 * Original ID: 26
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    function a(e, t) {

        return function(n) {

            if ("function"  !=  typeof e)
            throw new TypeError("argument is not a function. Are you looking for `mapTo()`?");
            return n.lift(new o(e, t))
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

    return t.subscribe(new a(e, this.project, this.thisArg))
}
,
l),
a = (i = n.a,
t.a(s, i),
s.prototype._next = function(e) {

    var t;
    try {

        t = this.project.call(this.thisArg, e, this.count++)
    } catch (e) {

    return void this.destination.error(e)
}
this.destination.next(t)
}
,
s);
function s(e, t, n) {

    return e = i.call(this, e)  ||  this,
    e.project = t,
    e.count = 0,
    e.thisArg = n  ||  e,
    e
}
function l(e, t) {

    this.project = e,
    this.thisArg = t
}
}
