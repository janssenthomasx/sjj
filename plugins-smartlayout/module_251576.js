/**
 * Module: module_251576
 * Original ID: 251576
 */

(e, t) => {

    "use strict";

    function n(e) {

        return e.then((function(e) {

            return e  &&  e.ret  &&  e.ret[0].includes("SUCCESS") ? Promise.resolve(null  ==  e ? void 0 : e.data) : Promise.reject(e)
        }))
}
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.checkLoginLock = function(e) {

    return n(NWTK.mtop.SingleDeviceLogin.checkDeviceLock({

        data: {

            unitId: e
        }
}))
},
t.getLoginLock = function(e) {

    return n(NWTK.mtop.SingleDeviceLogin.getDeviceLock({

        data: {

            unitId: e,
            force: !1
        }
}))
},
t.tryLoginLock = function(e) {

    return n(NWTK.mtop.SingleDeviceLogin.getDeviceLock({

        data: {

            unitId: e,
            force: !0
        }
}))
}
}
