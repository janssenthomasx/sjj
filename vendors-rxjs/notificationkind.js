/**
 * Module: NotificationKind
 * Original ID: 166234
 * Exports: Notification, NotificationKind
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.observeNotification = t.Notification = t.NotificationKind = void 0;
var r = n(740718),
i = n(245054),
o = n(228461),
a = n(419132);
! function(e) {

    e.NEXT = "N",
    e.ERROR = "E",
    e.COMPLETE = "C"
}(t.NotificationKind  ||  (t.NotificationKind = {
}));
var u = function() {

    function e(e, t, n) {

        this.kind = e,
        this.value = t,
        this.error = n,
        this.hasValue = "N"   == =  e
    }
return e.prototype.observe = function(e) {

    return s(this, e)
},
e.prototype.do = function(e, t, n) {

    var r = this,
    i = r.kind,
    o = r.value,
    a = r.error;
    return "N"   == =  i ? null  ==  e ? void 0 : e(o) : "E"   == =  i ? null  ==  t ? void 0 : t(a) : null  ==  n ? void 0 : n()
},
e.prototype.accept = function(e, t, n) {

    var r;
    return a.isFunction(null   == =  (r = e)  ||  void 0   == =  r ? void 0 : r.next) ? this.observe(e) : this.do(e, t, n)
},
e.prototype.toObservable = function() {

    var e = this,
    t = e.kind,
    n = e.value,
    a = e.error,
    u = "N"   == =  t ? i.of(n) : "E"   == =  t ? o.throwError((function() {

        return a
    })) : "C"   == =  t ? r.EMPTY : 0;
if (!u) throw new TypeError("Unexpected notification kind " + t);
return u
},
e.createNext = function(t) {

    return new e("N", t)
},
e.createError = function(t) {

    return new e("E", void 0, t)
},
e.createComplete = function() {

    return e.completeNotification
},
e.completeNotification = new e("C"),
e
}();

function s(e, t) {

    var n,
    r,
    i,
    o = e,
    a = o.kind,
    u = o.value,
    s = o.error;
    if ("string"  !=  typeof a) throw new TypeError('Invalid notification, missing "kind"');
    "N"   == =  a ? null   == =  (n = t.next)  ||  void 0   == =  n  ||  n.call(t, u) : "E"   == =  a ? null   == =  (r = t.error)  ||  void 0   == =  r  ||  r.call(t, s) : null   == =  (i = t.complete)  ||  void 0   == =  i  ||  i.call(t)
}
t.Notification = u,
t.observeNotification = s
}
