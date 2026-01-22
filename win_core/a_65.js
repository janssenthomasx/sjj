/**
 * Module: a
 * Original ID: 29
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    n.d(t, "a", (function() {

        return a
    }
));
var r = n(12)
,
i = n(103)
,
o = n(102)
,
a = n(42)
,
s = n(41)
,
l = n(32)
,
h = n(19)
,
c = n(104)
,
u = n(105)
,
p = n(101)
,
d = n(100);
function a(e, t) {

    if (!t)
    return e instanceof r.a ? e : new r.a(Object(d.a)(e));
    if (null  !=  e) {

        if (e  &&  "function"  ==  typeof e[a.a])
        return g = e,
        (y = t) ? new r.a((function(e) {

            var t = new h.a;
            return t.add(y.schedule((function() {

                var n = g[a.a]();
                t.add(n.subscribe({

                    next: function(n) {

                        t.add(y.schedule((function() {

                            return e.next(n)
                        }
                )))
            },
        error: function(n) {

            t.add(y.schedule((function() {

                return e.error(n)
            }
    )))
},
complete: function() {

    t.add(y.schedule((function() {

        return e.complete()
    }
)))
}
}))
}
))),
t
}
)) : new r.a(Object(p.a)(g));
if (Object(i.a)(e))
return n = e,
(a = t) ? new r.a((function(e) {

    var t = new h.a;
    return t.add(a.schedule((function() {

        return n.then((function(n) {

            t.add(a.schedule((function() {

                e.next(n),
                t.add(a.schedule((function() {

                    return e.complete()
                }
        )))
    }
)))
}
), (function(n) {

    t.add(a.schedule((function() {

        return e.error(n)
    }
)))
}
))
}
))),
t
}
)) : new r.a(Object(c.a)(n));
if (Object(o.a)(e))
return Object(l.a)(e, t);
if (e  &&  "function"  ==  typeof e[s.a]  ||  "string"  ==  typeof e)
return function(e, t) {

    if (!e)
    throw new Error("Iterable cannot be null");
    return t ? new r.a((function(n) {

        var r, i = new h.a;
        return i.add((function() {

            r  &&  "function"  ==  typeof r.return  &&  r.return()
        }
)),
i.add(t.schedule((function() {

    r = e[s.a](),
    i.add(t.schedule((function() {

        if (!n.closed) {

            try {

                var e = r.next()
                , t = e.value
                , i = e.done
            } catch (t) {

            return void n.error(t)
        }
    i ? n.complete() : (n.next(t),
    this.schedule())
}
}
)))
}
))),
i
}
)) : new r.a(Object(u.a)(e))
}(e, t)
}
var n,
a,
g,
y;
throw new TypeError((null  ! ==   e  &&  typeof e  ||  e) + " is not observable")
}
}
