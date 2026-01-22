/**
 * Module: module_881121
 * Original ID: 881121
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.combineLatestInit = t.combineLatest = void 0;
var r = n(514496),
i = n(849630),
o = n(796883),
a = n(281502),
u = n(634261),
s = n(966673),
l = n(319551),
c = n(257029),
f = n(570664);

function d(e, t, n) {

    return void 0   == =  n  &&  (n = a.identity),
    function(r) {

        p(t, (function() {

            for (var i = e.length, a = new Array(i), u = i, s = i, l = function(i) {

                p(t, (function() {

                    var l = o.from(e[i], t),
                    f = !1;
                    l.subscribe(c.createOperatorSubscriber(r, (function(e) {

                        a[i] = e, f  ||  (f = !0, s--), s  ||  r.next(n(a.slice()))
                    }), (function() {

                    --u  ||  r.complete()
                })))
        }), r)
}, f = 0; f < i; f++) l(f)
}), r)
}
}

function p(e, t, n) {

    e ? f.executeSchedule(n, e, t) : t()
}
t.combineLatest = function() {

    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
    var n = s.popScheduler(e),
    c = s.popResultSelector(e),
    f = i.argsArgArrayOrObject(e),
    p = f.args,
    h = f.keys;
    if (0   == =  p.length) return o.from([], n);
    var v = new r.Observable(d(p, n, h ? function(e) {

        return l.createObject(h, e)
    } : a.identity));
return c ? v.pipe(u.mapOneOrManyArgs(c)) : v
},
t.combineLatestInit = d
}
