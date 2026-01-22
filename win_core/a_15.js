/**
 * Module: a
 * Original ID: 40
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    n.d(t, "a", (function() {

        return a
    }
));
var r = n(22)
,
i = n(69)
,
o = n(70)
,
a = (s.prototype.observe = function(e) {

    switch (this.kind) {

        case "N":
        return e.next  &&  e.next(this.value);
        case "E":
        return e.error  &&  e.error(this.error);
        case "C":
        return e.complete  &&  e.complete()
    }
}
,
s.prototype.do = function(e, t, n) {

    switch (this.kind) {

        case "N":
        return e  &&  e(this.value);
        case "E":
        return t  &&  t(this.error);
        case "C":
        return n  &&  n()
    }
}
,
s.prototype.accept = function(e, t, n) {

    return e  &&  "function"  ==  typeof e.next ? this.observe(e) : this.do(e, t, n)
}
,
s.prototype.toObservable = function() {

    switch (this.kind) {

        case "N":
        return Object(i.a)(this.value);
        case "E":
        return Object(o.a)(this.error);
        case "C":
        return Object(r.b)()
    }
throw new Error("unexpected notification kind value")
}
,
s.createNext = function(e) {

    return void 0  ! ==   e ? new s("N", e) : s.undefinedValueNotification
}
,
s.createError = function(e) {

    return new s("E", void 0, e)
}
,
s.createComplete = function() {

    return s.completeNotification
}
,
s.completeNotification = new s("C"),
s.undefinedValueNotification = new s("N", void 0),
s);
function s(e, t, n) {

    this.kind = e,
    this.value = t,
    this.error = n,
    this.hasValue = "N"   == =  e
}
}
