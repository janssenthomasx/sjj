/**
 * Module: module_31637
 * Original ID: 31637
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.captureError = t.errorContext = void 0;
var r = n(872859),
i = null;
t.errorContext = function(e) {

    if (r.config.useDeprecatedSynchronousErrorHandling) {

        var t = !i;
        if (t  &&  (i = {

            errorThrown: !1,
            error: null
        }), e(), t) {

        var n = i,
        o = n.errorThrown,
        a = n.error;
        if (i = null, o) throw a
    }
} else e()
},
t.captureError = function(e) {

    r.config.useDeprecatedSynchronousErrorHandling  &&  i  &&  (i.errorThrown = !0, i.error = e)
}
}
