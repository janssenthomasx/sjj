/**
 * Module: module_666815
 * Original ID: 666815
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.window = void 0;
var r = n(546745),
i = n(371241),
o = n(257029),
a = n(642956),
u = n(267411);
t.window = function(e) {

    return i.operate((function(t, n) {

        var i = new r.Subject;
        n.next(i.asObservable());
        var s = function(e) {

            i.error(e), n.error(e)
        };
    return t.subscribe(o.createOperatorSubscriber(n, (function(e) {

        return null  ==  i ? void 0 : i.next(e)
    }), (function() {

    i.complete(), n.complete()
}), s)), u.innerFrom(e).subscribe(o.createOperatorSubscriber(n, (function() {

i.complete(), n.next(i = new r.Subject)
}), a.noop, s)),
function() {

    null  ==  i  ||  i.unsubscribe(), i = null
}
}))
}
}
