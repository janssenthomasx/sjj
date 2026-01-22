/**
 * Module: Handler
 * Original ID: 262734
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = n(932331),
l = a(n(304883)),
s = a(n(276033)),
c = n(635589),
d = n(518193);
t.Handler = function() {

    return (0, i.default)((function e() {

        var t = this;
        (0, o.default)(this, e), this.root = void 0, this.messageType = "UNIT_NOTICE", this.currentMessage = void 0, this.app = void 0, this.storage = new d.HSApp.Util.Storage(HSFPConstants.PluginType.EmergencyNoticePlugin), this.storageKey = "WEBSOCKET_ID", this.listenMessage = function(e) {

            t.currentMessage = e, t.controlNotice()
        }, this.hideNotice = function() {

        t.root  &&  s.default.unmountComponentAtNode(t.root)
    }, this.handleClose = function() {

    if (t.currentMessage) {

        var e = t.currentMessage.id;
        t.storage.set(t.storageKey, e.toString()), t.hideNotice()
    }
}
}), [{

    key: "init",
    value: function(e, t) {

        this.app = e;
        var n = t[HSFPConstants.PluginType.MessageCenter];
        new c.HSCore.Util.SignalHook(this).listen(e.signalEnvironmentActivated, this.onActiveEnvironmentChanged).listen(adskUser.signalLoginCompleted, this.logged), n.listen(this.messageType, this.listenMessage)
    }
}, {

key: "getEmergencyNotice",
value: function() {

    return NWTK.mtop.User.getEmergencyNotice().then((function(e) {

        var t = e.data;
        return e  &&  e.ret[0].includes("SUCCESS")  &&  t ? t  ||  {
        } : Promise.reject(t)
})).catch((function(e) {

return Promise.reject(e)
}))
}
}, {

key: "logged",
value: function(e) {

    var t, n = this;
    "fp"  ! ==   d.HSApp.Config.TENANT  &&  null  !=  e  &&  null  ! ==   (t = e.data)  &&  void 0  ! ==   t  &&  t.isLogin  &&  this.getEmergencyNotice().then((function(e) {

        n.currentMessage = e, n.controlNotice()
    }))
}
}, {

key: "onActiveEnvironmentChanged",
value: function(e) {

    this.controlNotice(e.data.newEnvironmentId)
}
}, {

key: "controlNotice",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : this.app.activeEnvironmentId;
    if (this.currentMessage  &&  this.currentMessage.id) {

        var t = this.currentMessage,
        n = t.id,
        a = t.status,
        o = t.envList,
        i = t.domains,
        r = t.versions,
        l = {

            title: t.title,
            message: t.message,
            detailsUrl: t.detailsUrl
        };
    (!window.publishVersion  ||  (null  ==  r ? void 0 : r.includes(window.publishVersion)))  &&  this.checkDomain(i)  &&  this.checkEnv(e, o)  &&  this.storage.get(this.storageKey)  ! ==   n  &&  "online"   == =  a ? this.showNotice(l) : this.hideNotice()
}
}
}, {

key: "checkEnv",
value: function(e, t) {

    return t.includes(e)  ||  e.includes("tpzz")  &&  t.includes("tpzz-cabinet")
}
}, {

key: "checkDomain",
value: function(e) {

    var t = d.HSApp.Util.Url.getQueryStrings().env;
    return e.includes("all")  ||  e.includes(t)  ||  !t  &&  e.includes("default")
}
}, {

key: "showNotice",
value: function(e) {

    if (this.root = document.getElementsByClassName("emergency-notice-root")[0], !this.root) {

        this.root = document.createElement("div"), this.root.className = "emergency-notice-root";
        var t = document.getElementById("header");
        t.parentElement.insertBefore(this.root, t)
    }
s.default.render(l.default.createElement(r.EmergencyNotice, {

    handleClose: this.handleClose,
    data: e
}), this.root)
}
}])
}()
}
