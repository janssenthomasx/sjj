/**
 * Module: module_49971
 * Original ID: 49971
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
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.windowToggle = void 0;
var i = n(546745),
o = n(535260),
a = n(371241),
u = n(267411),
s = n(257029),
l = n(642956),
c = n(20673);
t.windowToggle = function(e, t) {

    return a.operate((function(n, a) {

        var f = [],
        d = function(e) {

            for (; 0 < f.length;) f.shift().error(e);
            a.error(e)
        };
    u.innerFrom(e).subscribe(s.createOperatorSubscriber(a, (function(e) {

        var n = new i.Subject;
        f.push(n);
        var r, p = new o.Subscription;
        try {

            r = u.innerFrom(t(e))
        } catch (e) {

        return void d(e)
    }
a.next(n.asObservable()), p.add(r.subscribe(s.createOperatorSubscriber(a, (function() {

    c.arrRemove(f, n), n.complete(), p.unsubscribe()
}), l.noop, d)))
}), l.noop)), n.subscribe(s.createOperatorSubscriber(a, (function(e) {

var t, n, i = f.slice();
try {

    for (var o = r(i), a = o.next(); !a.done; a = o.next()) {

        a.value.next(e)
    }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    a  &&  !a.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (t) throw t.error
}
}
}), (function() {

for (; 0 < f.length;) f.shift().complete();
a.complete()
}), d, (function() {

for (; 0 < f.length;) f.shift().unsubscribe()
})))
}))
}
}
