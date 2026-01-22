/**
 * Module: module_158817
 * Original ID: 158817
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.reportUnhandledError = void 0;
var r = n(872859),
i = n(942645);
t.reportUnhandledError = function(e) {

    i.timeoutProvider.setTimeout((function() {

        var t = r.config.onUnhandledError;
        if (!t) throw e;
        t(e)
    }))
}
}
