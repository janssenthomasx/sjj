/**
 * Module: module_84607
 * Original ID: 84607
 */

(A, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.nativeFinalizationRegistry = void 0,
t.nativeFinalizationRegistry = "undefined"  ==  typeof FinalizationRegistry ? void 0 : new FinalizationRegistry((function(A) {

    A.isDeleted()  ||  A.delete()
}))
}
