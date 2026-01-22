/**
 * Module: module_280295
 * Original ID: 280295
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.publishReplay = void 0;
var r = n(282412),
i = n(933477),
o = n(419132);
t.publishReplay = function(e, t, n, a) {

    n  &&  !o.isFunction(n)  &&  (a = n);
    var u = o.isFunction(n) ? n : void 0;
    return function(n) {

        return i.multicast(new r.ReplaySubject(e, t, a), u)(n)
    }
}
}
