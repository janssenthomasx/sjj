/**
 * Module: module_704872
 * Original ID: 704872
 */

(e, t, n) => {

    "use strict";
    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.repeat = void 0;
var i = n(740718),
o = n(371241),
a = n(257029),
u = n(267411),
s = n(228046);
t.repeat = function(e) {

    var t,
    n,
    l = 1 / 0;
    return null  !=  e  &&  ("object"   == =  r(e) ? (t = e.count, l = void 0   == =  t ? 1 / 0 : t, n = e.delay) : l = e),
    l  <=  0 ? function() {

        return i.EMPTY
    } : o.operate((function(e, t) {

    var r, i = 0,
    o = function() {

        if (null  ==  r  ||  r.unsubscribe(), r = null, null  !=  n) {

            var e = "number"  ==  typeof n ? s.timer(n) : u.innerFrom(n(i)),
            o = a.createOperatorSubscriber(t, (function() {

                o.unsubscribe(), c()
            }));
        e.subscribe(o)
    } else c()
},
c = function() {

    var n = !1;
    r = e.subscribe(a.createOperatorSubscriber(t, void 0, (function() {

        ++i < l ? r ? o() : n = !0 : t.complete()
    }))), n  &&  o()
};
c()
}))
}
}
