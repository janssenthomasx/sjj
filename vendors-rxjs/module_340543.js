/**
 * Module: module_340543
 * Original ID: 340543
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.throwIfEmpty = void 0;
var r = n(469297),
i = n(371241),
o = n(257029);

function a() {

    return new r.EmptyError
}
t.throwIfEmpty = function(e) {

    return void 0   == =  e  &&  (e = a),
    i.operate((function(t, n) {

        var r = !1;
        t.subscribe(o.createOperatorSubscriber(n, (function(e) {

            r = !0, n.next(e)
        }), (function() {

        return r ? n.complete() : n.error(e())
    })))
}))
}
}
