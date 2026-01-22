/**
 * Module: Observable
 * Original ID: 514496
 * Exports: Observable
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Observable = void 0;
var r = n(684755),
i = n(535260),
o = n(870877),
a = n(948844),
u = n(872859),
s = n(419132),
l = n(31637),
c = function() {

    function e(e) {

        e  &&  (this._subscribe = e)
    }
return e.prototype.lift = function(t) {

    var n = new e;
    return n.source = this,
    n.operator = t,
    n
},
e.prototype.subscribe = function(e, t, n) {

    var o,
    a = this,
    u = (o = e)  &&  o instanceof r.Subscriber  ||  function(e) {

        return e  &&  s.isFunction(e.next)  &&  s.isFunction(e.error)  &&  s.isFunction(e.complete)
    }(o)  &&  i.isSubscription(o) ? e : new r.SafeSubscriber(e, t, n);
return l.errorContext((function() {

    var e = a,
    t = e.operator,
    n = e.source;
    u.add(t ? t.call(u, n) : n ? a._subscribe(u) : a._trySubscribe(u))
})),
u
},
e.prototype._trySubscribe = function(e) {

    try {

        return this._subscribe(e)
    } catch (t) {

    e.error(t)
}
},
e.prototype.forEach = function(e, t) {

    var n = this;
    return new(t = f(t))((function(t, i) {

        var o = new r.SafeSubscriber({

            next: function(t) {

                try {

                    e(t)
                } catch (e) {

                i(e), o.unsubscribe()
            }
    },
error: i,
complete: t
});
n.subscribe(o)
}))
},
e.prototype._subscribe = function(e) {

    var t;
    return null   == =  (t = this.source)  ||  void 0   == =  t ? void 0 : t.subscribe(e)
},
e.prototype[o.observable] = function() {

    return this
},
e.prototype.pipe = function() {

    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
    return a.pipeFromArray(e)(this)
},
e.prototype.toPromise = function(e) {

    var t = this;
    return new(e = f(e))((function(e, n) {

        var r;
        t.subscribe((function(e) {

            return r = e
        }), (function(e) {

        return n(e)
    }), (function() {

    return e(r)
}))
}))
},
e.create = function(t) {

    return new e(t)
},
e
}();

function f(e) {

    var t;
    return null  ! ==   (t = null  !=  e ? e : u.config.Promise)  &&  void 0  ! ==   t ? t : Promise
}
t.Observable = c
}
