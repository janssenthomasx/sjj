/**
 * Module: a
 * Original ID: 100
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    n.a(t, "a", (function() {

        return a
    }
));
var r = n(12)
,
i = n(99)
,
o = n(104)
,
a = n(105)
,
s = n(101)
,
l = n(102)
,
h = n(103)
,
c = n(97)
,
u = n(41)
,
p = n(42)
,
a = function(e) {

    if (e instanceof r.a)
    return function(t) {

        return e._isScalar ? (t.next(e.value),
        void t.complete()) : e.subscribe(t)
    }
;
if (e  &&  "function"  ==  typeof e[p.a])
return Object(s.a)(e);
if (Object(l.a)(e))
return Object(i.a)(e);
if (Object(h.a)(e))
return Object(o.a)(e);
if (e  &&  "function"  ==  typeof e[u.a])
return Object(a.a)(e);
var t = Object(c.a)(e) ? "an invalid object" : "'" + e + "'";
throw new TypeError("You provided " + t + " where a stream was expected. You can provide an Observable, Promise, Array, or Iterable.")
}
}
