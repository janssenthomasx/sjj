/**
 * Module: module_228461
 * Original ID: 228461
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.throwError = void 0;
var r = n(514496),
i = n(419132);
t.throwError = function(e, t) {

    var n = i.isFunction(e) ? e : function() {

        return e
    },
o = function(e) {

    return e.error(n())
};
return new r.Observable(t ? function(e) {

    return t.schedule(o, 0, e)
} : o)
}
}
