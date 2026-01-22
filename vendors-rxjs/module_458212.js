/**
 * Module: module_458212
 * Original ID: 458212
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
t.takeLast = void 0;
var i = n(740718),
o = n(371241),
a = n(257029);
t.takeLast = function(e) {

    return e  <=  0 ? function() {

        return i.EMPTY
    } : o.operate((function(t, n) {

    var i = [];
    t.subscribe(a.createOperatorSubscriber(n, (function(t) {

        i.push(t), e < i.length  &&  i.shift()
    }), (function() {

    var e, t;
    try {

        for (var o = r(i), a = o.next(); !a.done; a = o.next()) {

            var u = a.value;
            n.next(u)
        }
} catch (t) {

e = {

    error: t
}
} finally {

try {

    a  &&  !a.done  &&  (t = o.return)  &&  t.call(o)
} finally {

if (e) throw e.error
}
}
n.complete()
}), void 0, (function() {

i = null
})))
}))
}
}
