/**
 * Module: module_628549
 * Original ID: 628549
 */

(e, t, r) => {

    "use strict";
    var n = r(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.requestWithCancelToken = t.requestWithAbortSignal = t.getCancelToken = t.default = t.createAbortController = void 0;
var i = n(r(332541)),
o = n(r(696093)),
a = o.default.create();
t.getCancelToken = function() {

    return o.default.CancelToken.source()
},
t.requestWithCancelToken = function(e, t) {

    return a((0, i.default)({
    }, e, {

    cancelToken: t.token
}))
},
t.createAbortController = function() {

    return new AbortController
},
t.requestWithAbortSignal = function(e, t) {

    return a((0, i.default)({
    }, e, {

    signal: t.signal
}))
},
t.default = a
}
