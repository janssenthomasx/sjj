/**
 * Module: module_554495
 * Original ID: 554495
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.refCount = void 0;
var r = n(371241),
i = n(257029);
t.refCount = function() {

    return r.operate((function(e, t) {

        var n = null;
        e._refCount++;
        var r = i.createOperatorSubscriber(t, void 0, void 0, void 0, (function() {

            if (!e  ||  e._refCount  <=  0  ||  0 < --e._refCount) n = null;
            else {

                var r = e._connection,
                i = n;
                n = null, !r  ||  i  &&  r  ! ==   i  ||  r.unsubscribe(), t.unsubscribe()
            }
    }));
e.subscribe(r), r.closed  ||  (n = e.connect())
}))
}
}
