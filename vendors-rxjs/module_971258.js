/**
 * Module: module_971258
 * Original ID: 971258
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.raceInit = t.race = void 0;
var r = n(514496),
i = n(267411),
o = n(113989),
a = n(257029);

function u(e) {

    return function(t) {

        for (var n = [], r = function(r) {

            n.push(i.innerFrom(e[r]).subscribe(a.createOperatorSubscriber(t, (function(e) {

                if (n) {

                    for (var i = 0; i < n.length; i++) i  ! ==   r  &&  n[i].unsubscribe();
                    n = null
                }
            t.next(e)
        }))))
}, o = 0; n  &&  !t.closed  &&  o < e.length; o++) r(o)
}
}
t.race = function() {

    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
    return 1   == =  (e = o.argsOrArgArray(e)).length ? i.innerFrom(e[0]) : new r.Observable(u(e))
},
t.raceInit = u
}
