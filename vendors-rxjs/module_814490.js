/**
 * Module: module_814490
 * Original ID: 814490
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.scheduled = void 0;
var r = n(786517),
i = n(89123),
o = n(742763),
a = n(503222),
u = n(499372),
s = n(686434),
l = n(647459),
c = n(301140),
f = n(14838),
d = n(604716),
p = n(244091),
h = n(530747),
v = n(81915);
t.scheduled = function(e, t) {

    if (null  !=  e) {

        if (s.isInteropObservable(e)) return r.scheduleObservable(e, t);
        if (c.isArrayLike(e)) return o.scheduleArray(e, t);
        if (l.isPromise(e)) return i.schedulePromise(e, t);
        if (d.isAsyncIterable(e)) return u.scheduleAsyncIterable(e, t);
        if (f.isIterable(e)) return a.scheduleIterable(e, t);
        if (h.isReadableStreamLike(e)) return v.scheduleReadableStreamLike(e, t)
    }
throw p.createInvalidObservableTypeError(e)
}
}
