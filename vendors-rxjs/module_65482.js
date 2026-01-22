/**
 * Module: module_65482
 * Original ID: 65482
 */

(e, t) => {

    "use strict";
    var n;
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function() {

    if (!n  &&  !(n = "undefined"  !=  typeof crypto  &&  crypto.getRandomValues  &&  crypto.getRandomValues.bind(crypto)  ||  "undefined"  !=  typeof msCrypto  &&  "function"  ==  typeof msCrypto.getRandomValues  &&  msCrypto.getRandomValues.bind(msCrypto))) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
    return n(r)
};
var r = new Uint8Array(16)
}
