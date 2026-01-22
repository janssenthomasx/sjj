/**
 * Module: module_924721
 * Original ID: 924721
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
t.bufferToggle = void 0;
var i = n(535260),
o = n(371241),
a = n(267411),
u = n(257029),
s = n(642956),
l = n(20673);
t.bufferToggle = function(e, t) {

    return o.operate((function(n, o) {

        var c = [];
        a.innerFrom(e).subscribe(u.createOperatorSubscriber(o, (function(e) {

            var n = [];
            c.push(n);
            var r = new i.Subscription;
            r.add(a.innerFrom(t(e)).subscribe(u.createOperatorSubscriber(o, (function() {

                l.arrRemove(c, n), o.next(n), r.unsubscribe()
            }), s.noop)))
    }), s.noop)), n.subscribe(u.createOperatorSubscriber(o, (function(e) {

    var t, n;
    try {

        for (var i = r(c), o = i.next(); !o.done; o = i.next()) {

            o.value.push(e)
        }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    o  &&  !o.done  &&  (n = i.return)  &&  n.call(i)
} finally {

if (t) throw t.error
}
}
}), (function() {

for (; c.length > 0;) o.next(c.shift());
o.complete()
})))
}))
}
}
