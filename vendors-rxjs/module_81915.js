/**
 * Module: module_81915
 * Original ID: 81915
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.scheduleReadableStreamLike = void 0;
var r = n(499372),
i = n(530747);
t.scheduleReadableStreamLike = function(e, t) {

    return r.scheduleAsyncIterable(i.readableStreamLikeToAsyncGenerator(e), t)
}
}
