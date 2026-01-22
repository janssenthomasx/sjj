/**
 * Module: module_79276
 * Original ID: 79276
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.createFind = t.find = void 0;
var r = n(371241),
i = n(257029);

function o(e, t, n) {

    var r = "index"   == =  n;
    return function(n, o) {

        var a = 0;
        n.subscribe(i.createOperatorSubscriber(o, (function(i) {

            var u = a++;
            e.call(t, i, u, n)  &&  (o.next(r ? u : i), o.complete())
        }), (function() {

        o.next(r ? -1 : void 0), o.complete()
    })))
}
}
t.find = function(e, t) {

    return r.operate(o(e, t, "value"))
},
t.createFind = o
}
