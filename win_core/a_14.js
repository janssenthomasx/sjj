/**
 * Module: a
 * Original ID: 12
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    n.d(t, "a", (function() {

        return a
    }
));
var r = n(75)
,
i = n(6)
,
o = n(63)
,
a = n(79)
,
s = (t = n(42),
n(61))
,
l = n(34)
,
a = (c.prototype.lift = function(e) {

    var t = new c;
    return t.source = this,
    t.operator = e,
    t
}
,
c.prototype.subscribe = function(e, t, n) {

    var r = this.operator;
    n = function(e, t, n) {

        if (e) {

            if (e instanceof i.a)
            return e;
            if (e[o.a])
            return e[o.a]()
        }
    return e  ||  t  ||  n ? new i.a(e, t, n) : new i.a(a.a)
}(e, t, n);
if (r ? r.call(n, this.source) : n.add(this.source  ||  l.a.useDeprecatedSynchronousErrorHandling  &&  !n.syncErrorThrowable ? this._subscribe(n) : this._trySubscribe(n)),
l.a.useDeprecatedSynchronousErrorHandling  &&  n.syncErrorThrowable  &&  (n.syncErrorThrowable = !1,
n.syncErrorThrown))
throw n.syncErrorValue;
return n
}
,
c.prototype._trySubscribe = function(t) {

    try {

        return this._subscribe(t)
    } catch (e) {

    l.a.useDeprecatedSynchronousErrorHandling  &&  (t.syncErrorThrown = !0,
    t.syncErrorValue = e),
    Object(r.a)(t) ? t.error(e) : console.warn(e)
}
}
,
c.prototype.forEach = function(e, t) {

    var n = this;
    return new (t = u(t))((function(t, r) {

        var i = n.subscribe((function(t) {

            try {

                e(t)
            } catch (t) {

            r(t),
            i  &&  i.unsubscribe()
        }
}
), r, t)
}
))
}
,
c.prototype._subscribe = function(e) {

    var t = this.source;
    return t  &&  t.subscribe(e)
}
,
c.prototype[t.a] = function() {

    return this
}
,
c.prototype.pipe = function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e[t] = arguments[t];
    return 0   == =  e.length ? this : Object(s.b)(e)(this)
}
,
c.prototype.toPromise = function(e) {

    var t = this;
    return new (e = u(e))((function(e, n) {

        var r;
        t.subscribe((function(e) {

            return r = e
        }
), (function(e) {

    return n(e)
}
), (function() {

    return e(r)
}
))
}
))
}
,
c.create = function(e) {

    return new c(e)
}
,
c);
function c(e) {

    this._isScalar = !1,
    e  &&  (this._subscribe = e)
}
function u(e) {

    if (!(e = e  ||  l.a.Promise  ||  Promise))
    throw new Error("no Promise impl found");
    return e
}
}
