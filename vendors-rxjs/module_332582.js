/**
 * Module: module_332582
 * Original ID: 332582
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
t.bufferCount = void 0;
var i = n(371241),
o = n(257029),
a = n(20673);
t.bufferCount = function(e, t) {

    return void 0   == =  t  &&  (t = null),
    t = null  !=  t ? t : e,
    i.operate((function(n, i) {

        var u = [],
        s = 0;
        n.subscribe(o.createOperatorSubscriber(i, (function(n) {

            var o, l, c, f, d = null;
            s++ % t  ==  0  &&  u.push([]);
            try {

                for (var p = r(u), h = p.next(); !h.done; h = p.next()) {

                    (g = h.value).push(n), e  <=  g.length  &&  (d = null  !=  d ? d : []).push(g)
                }
        } catch (e) {

        o = {

            error: e
        }
} finally {

try {

    h  &&  !h.done  &&  (l = p.return)  &&  l.call(p)
} finally {

if (o) throw o.error
}
}
if (d) try {

    for (var v = r(d), m = v.next(); !m.done; m = v.next()) {

        var g = m.value;
        a.arrRemove(u, g), i.next(g)
    }
} catch (e) {

c = {

    error: e
}
} finally {

try {

    m  &&  !m.done  &&  (f = v.return)  &&  f.call(v)
} finally {

if (c) throw c.error
}
}
}), (function() {

var e, t;
try {

    for (var n = r(u), o = n.next(); !o.done; o = n.next()) {

        var a = o.value;
        i.next(a)
    }
} catch (t) {

e = {

    error: t
}
} finally {

try {

    o  &&  !o.done  &&  (t = n.return)  &&  t.call(n)
} finally {

if (e) throw e.error
}
}
i.complete()
}), void 0, (function() {

u = null
})))
}))
}
}
