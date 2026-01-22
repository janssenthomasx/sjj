/**
 * Module: module_777663
 * Original ID: 777663
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.windowWhen = void 0;
var r = n(546745),
i = n(371241),
o = n(257029),
a = n(267411);
t.windowWhen = function(e) {

    return i.operate((function(t, n) {

        var i, u, s = function(e) {

            i.error(e), n.error(e)
        },
    l = function() {

        var t;
        null  ==  u  ||  u.unsubscribe(), null  ==  i  ||  i.complete(), i = new r.Subject, n.next(i.asObservable());
        try {

            t = a.innerFrom(e())
        } catch (e) {

        return void s(e)
    }
t.subscribe(u = o.createOperatorSubscriber(n, l, l, s))
};
l(), t.subscribe(o.createOperatorSubscriber(n, (function(e) {

    return i.next(e)
}), (function() {

i.complete(), n.complete()
}), s, (function() {

null  ==  u  ||  u.unsubscribe(), i = null
})))
}))
}
}
