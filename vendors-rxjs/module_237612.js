/**
 * Module: module_237612
 * Original ID: 237612
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.timeoutWith = void 0;
var r = n(483235),
i = n(718168),
o = n(714052);
t.timeoutWith = function(e, t, n) {

    var a,
    u,
    s;
    if (n = null  !=  n ? n : r.async, i.isValidDate(e) ? a = e : "number"  ==  typeof e  &&  (u = e), !t) throw new TypeError("No observable provided to switch to");
    if (s = function() {

        return t
    }, null  ==  a  &&  null  ==  u) throw new TypeError("No timeout provided.");
return o.timeout({

    first: a,
    each: u,
    scheduler: n,
    with: s
})
}
}
