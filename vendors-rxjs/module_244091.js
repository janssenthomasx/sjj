/**
 * Module: module_244091
 * Original ID: 244091
 */

(e, t, n) => {

    "use strict";
    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.createInvalidObservableTypeError = void 0,
t.createInvalidObservableTypeError = function(e) {

    return new TypeError("You provided " + (null  ! ==   e  &&  "object"   == =  r(e) ? "an invalid object" : "'" + e + "'") + " where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.")
}
}
