/**
 * Module: Handler
 * Original ID: 587852
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var a = o(n(796219)),
i = o(n(751224)),
r = o(n(684190)),
l = o(n(999944)),
s = n(251576),
c = n(518193),
u = n(383856);
t.Handler = function() {

    return (0, l.default)((function e() {

        (0, r.default)(this, e), this.unitId = void 0, this.storage = void 0, this.unitIdKey = "unitId", this.checkLockTimer = void 0, this.checkLockTimeout = 6e4, this.ui = void 0, this.showUserSelecting = !1, this.messageType = "UNIT_LOCK", this.message = void 0, this.ui = new u.UI, this.storage = new c.HSApp.Util.Storage(HSFPConstants.PluginType.SingleDeviceLogin), this.listenMessage = this.listenMessage.bind(this), this.logged = this.logged.bind(this), this.onSocketConnect = this.onSocketConnect.bind(this)
    }), [{

        key: "init",
        value: function(e) {

            this.message = e;
            var t = this.storage.get(this.unitIdKey);
            t  ||  (t = ShortUUID.uuid(), this.storage.set(this.unitIdKey, t)), this.unitId = t, adskUser.signalLoginCompleted.listen(this.logged), this.initSocket(e)
        }
}, {

key: "initSocket",
value: function(e) {

    e.listen(this.messageType, this.listenMessage), e.getConnectSignal().listen(this.onSocketConnect)
}
}, {

key: "onSocketConnect",
value: function(e) {

    var t, n;
    null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t  ||  null   == =  (t = t.messageCenter)  ||  void 0   == =  t  ||  null   == =  (n = t.send)  ||  void 0   == =  n  ||  n.call(t, {

        type: this.messageType,
        unitId: this.unitId
    })
}
}, {

key: "uninit",
value: function() {

    var e;
    this.checkLockTimer  &&  clearInterval(this.checkLockTimer), adskUser.signalLoginCompleted.unlisten(this.logged), null   == =  (e = this.message)  ||  void 0   == =  e  ||  e.unlisten(this.messageType, this.listenMessage)
}
}, {

key: "listenMessage",
value: function(e) {

    !1   == =  (null  ==  e ? void 0 : e.online)  &&  this.showLogoutUseSelect()
}
}, {

key: "logged",
value: function(e) {

    var t;
    "fp"  ! ==   c.HSApp.Config.TENANT  &&  (null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t ? void 0 : t.isLogin)  &&  this.startLoginLock()
}
}, {

key: "startLoginLock",
value: (m = (0, i.default)(a.default.mark((function e() {

    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, (0, s.getLoginLock)(this.unitId);
            case 1:
            if (e.sent.success) {

                e.next = 2;
                break
            }
        return e.next = 2, this.showLoginUseSelect();
        case 2:
        case "end":
        return e.stop()
    }
}), e, this)
}))), function() {

return m.apply(this, arguments)
})
}, {

key: "showLoginUseSelect",
value: (g = (0, i.default)(a.default.mark((function e() {

    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (!this.showUserSelecting) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        return c.HSApp.App.getApp().userTrackLogger.push("single-device-login-other-logged", {

            description: "检测到其他设备已经登陆",
            unitId: this.unitId
        }, {
    }), this.showUserSelecting = !0, e.next = 2, this.showLoginUserTitle();
case 2:
this.showUserSelecting = !1;
case 3:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return g.apply(this, arguments)
})
}, {

key: "showLoginUserTitle",
value: (p = (0, i.default)(a.default.mark((function e() {

    var t, n = this;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return t = c.HSApp.App.getApp(), e.abrupt("return", new Promise((function(e) {

                var o, r;
                n.ui.showLogin({

                    onOk: (r = (0, i.default)(a.default.mark((function o(i) {

                        return a.default.wrap((function(o) {

                            for (;;) switch (o.prev = o.next) {

                                case 0:
                                return t.userTrackLogger.push("single-device-login-other-logged-login", {

                                    description: "选择踢掉其他设备",
                                    unitId: n.unitId
                                }, {
                            }), o.next = 1, n.tryLock();
                        case 1:
                        o.sent  &&  (n.ui.closeModal(i.key), e(!0));
                        case 2:
                        case "end":
                        return o.stop()
                    }
            }), o)
    }))), function(e) {

    return r.apply(this, arguments)
}),
onCancel: (o = (0, i.default)(a.default.mark((function o(i) {

    return a.default.wrap((function(o) {

        for (;;) switch (o.prev = o.next) {

            case 0:
            return t.userTrackLogger.push("single-device-login-other-logged-logout", {

                description: "选择退出设备登陆",
                unitId: n.unitId
            }, {
        }), o.next = 1, n.logout();
    case 1:
    e(!0);
    case 2:
    case "end":
    return o.stop()
}
}), o)
}))), function(e) {

return o.apply(this, arguments)
})
})
})));
case 1:
case "end":
return e.stop()
}
}), e)
}))), function() {

return p.apply(this, arguments)
})
}, {

key: "showLogoutUseSelect",
value: (d = (0, i.default)(a.default.mark((function e() {

    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (!this.showUserSelecting) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        return c.HSApp.App.getApp().userTrackLogger.push("single-device-login-other-logging", {

            description: "检测到其他设备正在登陆",
            unitId: this.unitId
        }, {
    }), this.showUserSelecting = !0, e.next = 2, this.showLogoutUserTitle();
case 2:
this.showUserSelecting = !1;
case 3:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return d.apply(this, arguments)
})
}, {

key: "showLogoutUserTitle",
value: (o = (0, i.default)(a.default.mark((function e() {

    var t, n = this;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return t = c.HSApp.App.getApp(), e.abrupt("return", new Promise((function(e) {

                var o, r;
                n.ui.showLogout({

                    onOk: (r = (0, i.default)(a.default.mark((function o(i) {

                        return a.default.wrap((function(o) {

                            for (;;) switch (o.prev = o.next) {

                                case 0:
                                return t.userTrackLogger.push("single-device-login-other-logging-login", {

                                    description: "选择继续设计，踢掉其他登陆设备",
                                    unitId: n.unitId
                                }, {
                            }), o.next = 1, n.tryLock();
                        case 1:
                        o.sent  &&  (n.ui.closeModal(i.key), e(!0));
                        case 2:
                        case "end":
                        return o.stop()
                    }
            }), o)
    }))), function(e) {

    return r.apply(this, arguments)
}),
onCancel: (o = (0, i.default)(a.default.mark((function o(i) {

    return a.default.wrap((function(o) {

        for (;;) switch (o.prev = o.next) {

            case 0:
            if (t.userTrackLogger.push("single-device-login-other-logging-logout", {

                description: "选择退出设备",
                unitId: n.unitId
            }, {
        }), !i.saveDesign) {

        o.next = 1;
        break
    }
return o.next = 1, n.save();
case 1:
return o.next = 2, n.logout();
case 2:
e(!0);
case 3:
case "end":
return o.stop()
}
}), o)
}))), function(e) {

return o.apply(this, arguments)
})
})
})));
case 1:
case "end":
return e.stop()
}
}), e)
}))), function() {

return o.apply(this, arguments)
})
}, {

key: "tryLock",
value: (n = (0, i.default)(a.default.mark((function e() {

    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.abrupt("return", (0, s.tryLoginLock)(this.unitId).then((function(e) {

                return e.success
            })));
        case 1:
        case "end":
        return e.stop()
    }
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "save",
value: (t = (0, i.default)(a.default.mark((function e() {

    var t;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (t = c.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Persistence), c.HSApp.App.getApp().designMetadata.get("designId")) {

                e.next = 1;
                break
            }
        return e.abrupt("return", t.autoCreate());
        case 1:
        return e.abrupt("return", null  ==  t ? void 0 : t.save());
        case 2:
        case "end":
        return e.stop()
    }
}), e)
}))), function() {

return t.apply(this, arguments)
})
}, {

key: "logout",
value: (e = (0, i.default)(a.default.mark((function e() {

    var t;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            c.HSApp.App.getApp().isFloorplanDirty = !1, null  ==  (t = c.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.UserInfo))  ||  t.logOut();
            case 1:
            case "end":
            return e.stop()
        }
}), e)
}))), function() {

return e.apply(this, arguments)
})
}, {

key: "startCheckLock",
value: function() {

    var e = this,
    t = !1;
    this.checkLockTimer = window.setInterval((0, i.default)(a.default.mark((function n() {

        var o;
        return a.default.wrap((function(n) {

            for (;;) switch (n.prev = n.next) {

                case 0:
                if (!t) {

                    n.next = 1;
                    break
                }
            return n.abrupt("return");
            case 1:
            return t = !0, n.next = 2, (0, s.checkLoginLock)(e.unitId).catch();
            case 2:
            if (o = n.sent) {

                n.next = 3;
                break
            }
        return t = !1, n.abrupt("return");
        case 3:
        if (!1  ! ==   o.success) {

            n.next = 4;
            break
        }
    return n.next = 4, e.showLogoutUseSelect();
    case 4:
    t = !1;
    case 5:
    case "end":
    return n.stop()
}
}), n)
}))), this.checkLockTimeout)
}
}]);
var e,
t,
n,
o,
d,
p,
g,
m
}()
}
