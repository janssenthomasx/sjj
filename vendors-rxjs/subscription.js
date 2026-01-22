/**
 * Module: Subscription
 * Original ID: 535260
 * Exports: EMPTY_SUBSCRIPTION, Subscription
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__values  ||  function(e) {

        var t = "function"  ==  typeof Symbol  &&  Symbol.iterator,
        n = t  &&  e[t],
        r = 0;
        if (n) return n.call(e);
        if (e  &&  "number"  ==  typeof e.length) return {

            next: function() {

                return e  &&  r  >=  e.length  &&  (e = void 0),
                {

                    value: e  &&  e[r++],
                    done: !e
                }
        }
};
throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
},
i = this  &&  this.__read  ||  function(e, t) {

    var n = "function"  ==  typeof Symbol  &&  e[Symbol.iterator];
    if (!n) return e;
    var r,
    i,
    o = n.call(e),
    a = [];
    try {

        for (;
        (void 0   == =  t  ||  t-- > 0)  &&  !(r = o.next()).done;) a.push(r.value)
    } catch (e) {

    i = {

        error: e
    }
} finally {

try {

    r  &&  !r.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (i) throw i.error
}
}
return a
},
o = this  &&  this.__spreadArray  ||  function(e, t) {

    for (var n = 0, r = t.length, i = e.length; n < r; n++, i++) e[i] = t[n];
    return e
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.isSubscription = t.EMPTY_SUBSCRIPTION = t.Subscription = void 0;
var a = n(419132),
u = n(885026),
s = n(20673),
l = function() {

    function e(e) {

        this.initialTeardown = e,
        this.closed = !1,
        this._parentage = null,
        this._finalizers = null
    }
var t;
return e.prototype.unsubscribe = function() {

    var e,
    t,
    n,
    s,
    l;
    if (!this.closed) {

        this.closed = !0;
        var f = this._parentage;
        if (f)
        if (this._parentage = null, Array.isArray(f)) try {

            for (var d = r(f), p = d.next(); !p.done; p = d.next()) {

                p.value.remove(this)
            }
    } catch (t) {

    e = {

        error: t
    }
} finally {

try {

    p  &&  !p.done  &&  (t = d.return)  &&  t.call(d)
} finally {

if (e) throw e.error
}
} else f.remove(this);
var h = this.initialTeardown;
if (a.isFunction(h)) try {

    h()
} catch (e) {

l = e instanceof u.UnsubscriptionError ? e.errors : [e]
}
var v = this._finalizers;
if (v) {

    this._finalizers = null;
    try {

        for (var m = r(v), g = m.next(); !g.done; g = m.next()) {

            var b = g.value;
            try {

                c(b)
            } catch (e) {

            l = null  !=  l ? l : [],
            e instanceof u.UnsubscriptionError ? l = o(o([], i(l)), i(e.errors)) : l.push(e)
        }
}
} catch (e) {

n = {

    error: e
}
} finally {

try {

    g  &&  !g.done  &&  (s = m.return)  &&  s.call(m)
} finally {

if (n) throw n.error
}
}
}
if (l) throw new u.UnsubscriptionError(l)
}
},
e.prototype.add = function(t) {

    var n;
    if (t  &&  t  ! ==   this)
    if (this.closed) c(t);
    else {

        if (t instanceof e) {

            if (t.closed  ||  t._hasParent(this)) return;
            t._addParent(this)
        }(this._finalizers = null  ! ==   (n = this._finalizers)  &&  void 0  ! ==   n ? n : []).push(t)
}
},
e.prototype._hasParent = function(e) {

    var t = this._parentage;
    return t   == =  e  ||  Array.isArray(t)  &&  t.includes(e)
},
e.prototype._addParent = function(e) {

    var t = this._parentage;
    this._parentage = Array.isArray(t) ? (t.push(e), t) : t ? [t,
        e] : e
},
e.prototype._removeParent = function(e) {

    var t = this._parentage;
    t   == =  e ? this._parentage = null : Array.isArray(t)  &&  s.arrRemove(t, e)
},
e.prototype.remove = function(t) {

    var n = this._finalizers;
    n  &&  s.arrRemove(n, t),
    t instanceof e  &&  t._removeParent(this)
},
e.EMPTY = ((t = new e).closed = !0, t),
e
}();

function c(e) {

    a.isFunction(e) ? e() : e.unsubscribe()
}
t.Subscription = l,
t.EMPTY_SUBSCRIPTION = l.EMPTY,
t.isSubscription = function(e) {

    return e instanceof l  ||  e  &&  "closed" in e  &&  a.isFunction(e.remove)  &&  a.isFunction(e.add)  &&  a.isFunction(e.unsubscribe)
}
}
