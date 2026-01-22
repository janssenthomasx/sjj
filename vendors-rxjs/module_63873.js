/**
 * Module: module_63873
 * Original ID: 63873
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.connectable = void 0;
var r = n(546745),
i = n(514496),
o = n(357655),
a = {

    connector: function() {

        return new r.Subject
    },
resetOnDisconnect: !0
};
t.connectable = function(e, t) {

    void 0   == =  t  &&  (t = a);
    var n = null,
    r = t.connector,
    u = t.resetOnDisconnect,
    s = void 0   == =  u  ||  u,
    l = r(),
    c = new i.Observable((function(e) {

        return l.subscribe(e)
    }));
return c.connect = function() {

    return n  &&  !n.closed  ||  (n = o.defer((function() {

        return e
    })).subscribe(l), s  &&  n.add((function() {

    return l = r()
}))),
n
},
c
}
}
