/**
 * Module: module_371241
 * Original ID: 371241
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.operate = t.hasLift = void 0;
var r = n(419132);

function i(e) {

    return r.isFunction(null  ==  e ? void 0 : e.lift)
}
t.hasLift = i,
t.operate = function(e) {

    return function(t) {

        if (i(t)) return t.lift((function(t) {

            try {

                return e(t, this)
            } catch (e) {

            this.error(e)
        }
}));
throw new TypeError("Unable to lift unknown Observable type")
}
}
}
