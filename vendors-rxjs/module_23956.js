/**
 * Module: module_23956
 * Original ID: 23956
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
t.windowCount = void 0;
var i = n(546745),
o = n(371241),
a = n(257029);
t.windowCount = function(e, t) {

    void 0   == =  t  &&  (t = 0);
    var n = t > 0 ? t : e;
    return o.operate((function(t, o) {

        var u = [new i.Subject],
        s = 0;
        o.next(u[0].asObservable()), t.subscribe(a.createOperatorSubscriber(o, (function(t) {

            var a, l;
            try {

                for (var c = r(u), f = c.next(); !f.done; f = c.next()) {

                    f.value.next(t)
                }
        } catch (e) {

        a = {

            error: e
        }
} finally {

try {

    f  &&  !f.done  &&  (l = c.return)  &&  l.call(c)
} finally {

if (a) throw a.error
}
}
var d = s - e + 1;
if (d  >=  0  &&  d % n  ==  0  &&  u.shift().complete(), ++s % n  ==  0) {

    var p = new i.Subject;
    u.push(p), o.next(p.asObservable())
}
}), (function() {

for (; u.length > 0;) u.shift().complete();
o.complete()
}), (function(e) {

for (; u.length > 0;) u.shift().error(e);
o.error(e)
}), (function() {

null,
u = null
})))
}))
}
}
