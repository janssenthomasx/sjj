/**
 * Module: module_461254
 * Original ID: 461254
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.createErrorClass = void 0,
t.createErrorClass = function(e) {

    var t = e((function(e) {

        Error.call(e), e.stack = (new Error).stack
    }));
return t.prototype = Object.create(Error.prototype),
t.prototype.constructor = t,
t
}
}
