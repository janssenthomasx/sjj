/**
 * Module: module_21205
 * Original ID: 21205
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.isObservable = void 0;
var r = n(514496),
i = n(419132);
t.isObservable = function(e) {

    return !!e  &&  (e instanceof r.Observable  ||  i.isFunction(e.lift)  &&  i.isFunction(e.subscribe))
}
}
