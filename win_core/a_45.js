/**
 * Module: a
 * Original ID: 19
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    n.d(t, "a", (function() {

        return a
    }
));
var r = n(24)
,
i = n(97)
,
o = n(48)
,
a = n(27)
,
s = n(20)
,
l = n(64)
,
a = (c.prototype.unsubscribe = function() {

    var e = !1;
    if (!this.closed) {

        var t = this._parent
        , n = this._parents
        , a = this._unsubscribe
        , c = this._subscriptions;
        this.closed = !0,
        this._parent = null,
        this._parents = null,
        this._subscriptions = null;
        for (var p = -1, d = n ? n.length : 0; t; )
        t.remove(this),
        t = ++p < d  &&  n[p]  ||  null;
        if (Object(o.a)(a)  &&  Object(a.a)(a).call(this)   == =  s.a  &&  (e = !0,
        f = f  ||  (s.a.e instanceof l.a ? u(s.a.e.errors) : [s.a.e])),
        Object(r.a)(c))
        for (p = -1,
        d = c.length; ++p < d; ) {

            var f, g = c[p];
            Object(i.a)(g)  &&  Object(a.a)(g.unsubscribe).call(g)   == =  s.a  &&  (e = !0,
            f = f  ||  [],
            (g = s.a.e)instanceof l.a ? f = f.concat(u(g.errors)) : f.push(g))
        }
    if (e)
    throw new l.a(f)
}
}
,
c.prototype.add = function(e) {

    if (!e  ||  e   == =  c.EMPTY)
    return c.EMPTY;
    if (e   == =  this)
    return this;
    var t, n = e;
    switch (typeof e) {

        case "function":
        n = new c(e);
        case "object":
        if (n.closed  ||  "function"  !=  typeof n.unsubscribe)
        return n;
        if (this.closed)
        return n.unsubscribe(),
        n;
        "function"  !=  typeof n._addParent  &&  (t = n,
        (n = new c)._subscriptions = [t]);
        break;
        default:
        throw new Error("unrecognized teardown " + e + " added to Subscription.")
    }
return (this._subscriptions  ||  (this._subscriptions = [])).push(n),
n._addParent(this),
n
}
,
c.prototype.remove = function(e) {

    var t = this._subscriptions;
    !t  ||  -1  ! ==   (e = t.indexOf(e))  &&  t.splice(e, 1)
}
,
c.prototype._addParent = function(e) {

    var t = this._parent
    , n = this._parents;
    t  &&  t  ! ==   e ? n ? -1   == =  n.indexOf(e)  &&  n.push(e) : this._parents = [e] : this._parent = e
}
,
c.EMPTY = ((n = new c).closed = !0,
n),
c);
function c(e) {

    this.closed = !1,
    this._parent = null,
    this._parents = null,
    this._subscriptions = null,
    e  &&  (this._unsubscribe = e)
}
function u(e) {

    return e.reduce((function(e, t) {

        return e.concat(t instanceof l.a ? t.errors : t)
    }
), [])
}
}
