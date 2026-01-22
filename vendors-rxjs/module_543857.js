/**
 * Module: module_543857
 * Original ID: 543857
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.switchMap = void 0;
var r = n(267411),
i = n(371241),
o = n(257029);
t.switchMap = function(e, t) {

    return i.operate((function(n, i) {

        var a = null,
        u = 0,
        s = !1,
        l = function() {

            return s  &&  !a  &&  i.complete()
        };
    n.subscribe(o.createOperatorSubscriber(i, (function(n) {

        null  ==  a  ||  a.unsubscribe();
        var s = 0,
        c = u++;
        r.innerFrom(e(n, c)).subscribe(a = o.createOperatorSubscriber(i, (function(e) {

            return i.next(t ? t(n, e, c, s++) : e)
        }), (function() {

        a = null, l()
    })))
}), (function() {

s = !0, l()
})))
}))
}
}
