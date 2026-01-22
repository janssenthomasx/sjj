/**
 * Module: module_135297
 * Original ID: 135297
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.bufferWhen = void 0;
var r = n(371241),
i = n(642956),
o = n(257029),
a = n(267411);
t.bufferWhen = function(e) {

    return r.operate((function(t, n) {

        var r = null,
        u = null,
        s = function() {

            null  ==  u  ||  u.unsubscribe();
            var t = r;
            r = [], t  &&  n.next(t), a.innerFrom(e()).subscribe(u = o.createOperatorSubscriber(n, s, i.noop))
        };
    s(), t.subscribe(o.createOperatorSubscriber(n, (function(e) {

        return null  ==  r ? void 0 : r.push(e)
    }), (function() {

    r  &&  n.next(r), n.complete()
}), void 0, (function() {

return r = u = null
})))
}))
}
}
