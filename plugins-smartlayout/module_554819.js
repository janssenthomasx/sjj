/**
 * Module: module_554819
 * Original ID: 554819
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(684190)),
    i = o(n(999944)),
    r = o(n(126007)),
    l = o(n(474653)),
    s = o(n(690294));

    function c(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
n(356605);
var d = HSApp.Util.Core.define("hsw.plugin.signin"),
p = function(e) {

    function t() {

        return (0, a.default)(this, t),
        c(this, t, [{

                name: "Sign in/Register Plugin",
                description: "Sign in/Register",
                dependencies: []
            }])
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e) {

            var t = e.app;
            this.localStorage = new HSApp.Util.Storage("hsw.plugin.signin"), this.signals = {

                signalSigninShown: new HSCore.Util.Signal,
                signalSubmitClicked: new HSCore.Util.Signal,
                signalSigninSucceeded: new HSCore.Util.Signal,
                signalSignoutSucceeded: new HSCore.Util.Signal,
                signalSignoutClicked: new HSCore.Util.Signal
            }, d.Handler.init(t, this.signals)
    }
}, {

key: "clearStorage",
value: function() {

    this.localStorage.clear("signinedUser")
}
}, {

key: "getStorage",
value: function() {

    return this.localStorage.get("signinedUser")
}
}, {

key: "appendStorage",
value: function(e, t) {

    var n = this.getStorage();
    if (n) n[e] = t;
    else {

        var o = {
        };
    o[e] = t, n = o
}
this.localStorage.set("signinedUser", n)
}
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "openwindow",
value: function(e) {

    d.UI.openwindow(e)
}
}, {

key: "closewindow",
value: function() {

    d.UI.closewindow()
}
}, {

key: "getUserSession",
value: function() {

    return d.Handler._sessionPromise ? d.Handler._sessionPromise.then((function() {

        return adskUser
    })) : Promise.reject("session is not ready")
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.signin.Plugin", p),
d.UI = {

    myforms: {

        signin: "signinform",
        singintaobaoform: "singintaobaoform",
        signup: "signupform",
        forgotpw: "forgotpwform"
    },
targetElement: void 0,
init: function(e, t, n) {

    var o = this;
    this.Signals = t,
    this.app = e;
    $("#plugin-container").append('<div class="signinpopup"> </div> <div class="md-modal md-effect-1 md-modal-l md-effect-1-l user-modal" style="left: 442px;
    "> <div class="md-modal-dialog"> <div class="md-modal-content clearfix"> <h2 class="md-modal-title"></h2> </div> <div class="md-modal-body"> </div> </div> </div> </div>'),
    this.targetElement = $("#plugin-container").find(".user-modal"),
    $("#loginFrame").on("load", (function(e) {

        $("#loginFrame").off("load"), n._resolve()
    })),
this._onClosewindow = function() {

    (o.closewindow(), HSApp.PartnerConfig.ENABLE_FIRST_SAVE_SURVEY)  &&  (window.localStorage  &&  (window.localStorage.getItem("firstSaveSuccessfullyTime")  ||  window.open(HSApp.PartnerConfig.FIRST_SAVE_NOT_SIGNIN_SURVEY, "_blank", "noopener=yes, noreferrer=yes")))
},
this.targetElement.on("click", ".close-btn a", this._onClosewindow)
},
openwindow: function(e, t) {

    var n = {

        name: e,
        isNotResetParams: t
    };
if (d.UI.Signals.signalSigninShown.dispatch(n), !n.partner) {

    var o = HSApp.PartnerConfig.LOGIN_URL  ||  HSApp.Config.LOGIN_URL;
    $(".user-modal .md-modal-body #loginFrame").attr("src", HSApp.Util.Url.addParams(o, {

        t: (new Date).getTime(),
        tenant: this.app.appParams.tenant
    }))
}
this.targetElement.addClass("md-show"),
this.targetElement.css("left", ($(window).width() - this.targetElement.width()) / 2),
$(".user-overlay").on("click", this._onClosewindow),
this.app.hotkey.registerHotkey("esc", this._onClosewindow)
},
closewindow: function() {

    return $(".signinpopup").css("display", "none"),
    d.UI.targetElement  &&  d.UI.targetElement.removeClass("md-show"),
    $(".user-overlay").off("click"),
    d.UI.app.hotkey.unregisterHotkey("esc", this._onClosewindow),
    !1
}
},
d.Handler = {

    init: function(e, t) {

        var n = {
        };
    this._sessionPromise = new Promise(function(e, t) {

        n._resolve = e, n._reject = t
    }.bind(this));
window.addEventListener("message", (function(e) {

    var t = e.data,
    n = t.eType;
    if (n) {

        var o = t.eData;
        switch (n) {

            case "logInSuccess":
            var a = o.token;
            adskUser.checkLogin(a);
            break;
            case "logOutSuccess":
            adskUser.logOut().then((function(e) {

                adskUser.cleanUserData()
            })).catch((function(e) {

            adskUser.cleanUserData()
        }))
}
}
}), !1),
d.UI.init(e, t, n),
Promise.resolve().then((function() {

    adskUser.init()
}))
},
signoutrequest: function() {

    if ("fp"   == =  HSApp.Config.TENANT) {

        var e = "".concat(HSApp.PartnerConfig.PASSPORT_SERVER, "api/rest/v1.0/tenant/fp/logout");
        return NWTK.ajax.post(e, {

            extra: adskUser.sid
        }, {

        headers: {

            "x-ums-id": adskUser.sid
        }
}).then((function(e) {

return -1   == =  e.er ? e : Promise.reject(e)
}), (function(e) {

return Promise.reject(e)
}))
}
return new Promise((function(e, t) {

    setTimeout((function() {

        e()
    }), 1e3)
}))
}
}
}
