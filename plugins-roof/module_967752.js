/**
 * Module: module_967752
 * Original ID: 967752
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = function() {

    function e() {

        (0, r.default)(this, e)
    }
return (0, o.default)(e, null, [{

        key: "getLoginUserId",
        value: function() {

            return adskUser.adaId  ||  adskUser.guid
        }
}, {

key: "getSessionId",
value: function() {

    return adskUser.getUserSessionId()
}
}, {

key: "getDesignId",
value: function(e) {

    return e.designMetadata.get("designId")
}
}, {

key: "getDesignVersion",
value: function(e) {

    return e.designMetadata.get("designVersion")
}
}, {

key: "getDesignName",
value: function(e) {

    return e.designMetadata.get("designName")
}
}, {

key: "isLogin",
value: function() {

    return adskUser.isLogin()
}
}, {

key: "isOwner",
value: function() {

    var t = HSApp.App.getApp().designMetadata.get("userId");
    return e.isLogin()  &&  (t   == =  adskUser.adaId  ||  t   == =  adskUser.guid)
}
}, {

key: "logOut",
value: function() {

    return adskUser.logOut()
}
}, {

key: "openLoginWindow",
value: function(e) {

    e  &&  (adskUser.openLoginWindow(), $("body").unbind(adskUser.EVENT_CALLBACK_FUN).bind(adskUser.EVENT_CALLBACK_FUN, (function() {

        e()
    })))
}
}])
}();
t.default = i
}
