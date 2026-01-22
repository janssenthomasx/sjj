/**
 * Module: module_779462
 * Original ID: 779462
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getWebsocketToken = function() {

    return e = NWTK.mtop.MessageCenter.getWebsocketToken(),
    e.then((function(e) {

        return e  &&  e.ret  &&  e.ret[0].includes("SUCCESS") ? Promise.resolve(null  ==  e ? void 0 : e.data) : Promise.reject(e)
    }));
var e
}
}
