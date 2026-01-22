/**
 * Module: module_191557
 * Original ID: 191557
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__read  ||  function(e, t) {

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
i = this  &&  this.__spreadArray  ||  function(e, t) {

    for (var n = 0, r = t.length, i = e.length; n < r; n++, i++) e[i] = t[n];
    return e
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.bindCallbackInternals = void 0;
var o = n(670667),
a = n(514496),
u = n(456966),
s = n(634261),
l = n(555602),
c = n(648389);
t.bindCallbackInternals = function e(t, n, f, d) {

    if (f) {

        if (!o.isScheduler(f)) return function() {

            for (var r = [], i = 0; i < arguments.length; i++) r[i] = arguments[i];
            return e(t, n, d).apply(this, r).pipe(s.mapOneOrManyArgs(f))
        };
    d = f
}
return d ? function() {

    for (var r = [], i = 0; i < arguments.length; i++) r[i] = arguments[i];
    return e(t, n).apply(this, r).pipe(u.subscribeOn(d), l.observeOn(d))
} : function() {

for (var e = this, o = [], u = 0; u < arguments.length; u++) o[u] = arguments[u];
var s = new c.AsyncSubject,
l = !0;
return new a.Observable((function(a) {

    var u = s.subscribe(a);
    if (l) {

        l = !1;
        var c = !1,
        f = !1;
        n.apply(e, i(i([], r(o)), [function() {

                for (var e = [], n = 0; n < arguments.length; n++) e[n] = arguments[n];
                if (t) {

                    var r = e.shift();
                    if (null  !=  r) return void s.error(r)
                }
            s.next(1 < e.length ? e : e[0]), f = !0, c  &&  s.complete()
        }])), f  &&  s.complete(), c = !0
}
return u
}))
}
}
}
