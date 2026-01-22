/**
 * Module: module_933477
 * Original ID: 933477
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.multicast = void 0;
var r = n(684044),
i = n(419132),
o = n(915805);
t.multicast = function(e, t) {

    var n = i.isFunction(e) ? e : function() {

        return e
    };
return i.isFunction(t) ? o.connect(t, {

    connector: n
}) : function(e) {

return new r.ConnectableObservable(e, n)
}
}
}
