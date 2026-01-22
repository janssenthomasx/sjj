/**
 * Module: module_266727
 * Original ID: 266727
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.forkJoin = void 0;
var r = n(514496),
i = n(849630),
o = n(267411),
a = n(966673),
u = n(257029),
s = n(634261),
l = n(319551);
t.forkJoin = function() {

    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
    var n = a.popResultSelector(e),
    c = i.argsArgArrayOrObject(e),
    f = c.args,
    d = c.keys,
    p = new r.Observable((function(e) {

        var t = f.length;
        if (t)
        for (var n = new Array(t), r = t, i = t, a = function(t) {

            var a = !1;
            o.innerFrom(f[t]).subscribe(u.createOperatorSubscriber(e, (function(e) {

                a  ||  (a = !0, i--), n[t] = e
            }), (function() {

            return r--
        }), void 0, (function() {

        r  &&  a  ||  (i  ||  e.next(d ? l.createObject(d, n) : n), e.complete())
    })))
}, s = 0; s < t; s++) a(s);
else e.complete()
}));
return n ? p.pipe(s.mapOneOrManyArgs(n)) : p
}
}
