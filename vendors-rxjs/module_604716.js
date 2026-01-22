/**
 * Module: module_604716
 * Original ID: 604716
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.isAsyncIterable = void 0;
var r = n(419132);
t.isAsyncIterable = function(e) {

    return Symbol.asyncIterator  &&  r.isFunction(null  ==  e ? void 0 : e[Symbol.asyncIterator])
}
}
