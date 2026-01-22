/**
 * Module: module_915805
 * Original ID: 915805
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.connect = void 0;
var r = n(546745),
i = n(267411),
o = n(371241),
a = n(864162),
u = {

    connector: function() {

        return new r.Subject
    }
};
t.connect = function(e, t) {

    void 0   == =  t  &&  (t = u);
    var n = t.connector;
    return o.operate((function(t, r) {

        var o = n();
        i.innerFrom(e(a.fromSubscribable(o))).subscribe(r), r.add(t.subscribe(o))
    }))
}
}
