/**
 * Module: module_217905
 * Original ID: 217905
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.toArray = void 0;
var r = n(603637),
i = n(371241),
o = function(e, t) {

    return e.push(t),
    e
};
t.toArray = function() {

    return i.operate((function(e, t) {

        r.reduce(o, [])(e).subscribe(t)
    }))
}
}
