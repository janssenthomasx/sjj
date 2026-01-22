/**
 * Module: module_350879
 * Original ID: 350879
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = i(n(796219)),
    a = i(n(751224)),
    r = i(n(684190)),
    s = i(n(999944)),
    l = i(n(126007)),
    c = i(n(474653)),
    u = i(n(713688)),
    d = i(n(690294)),
    p = i(n(489477));

    function h(e, t, n) {

        return t = (0, c.default)(t),
        (0, l.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
    }

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
var g = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = h(this, t, [{

                name: "First open floorplan web plugin",
                description: "get authorization of a role",
                dependencies: [HSFPConstants.PluginType.SignIn, HSFPConstants.PluginType.Welcome]
            }]))._signinPlugin = void 0,
    e._welcomePlugin = void 0,
    e._loginsignal = void 0,
    e.signalViewerClosed = void 0,
    e
}
return (0, d.default)(t, e),
(0, s.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var i, o, a, r, s, l = this;
            (i = t, o = "onActive", a = this, r = 3, s = (0, u.default)((0, c.default)(1 & r ? i.prototype : i), o, a), 2 & r  &&  "function"  ==  typeof s ? function(e) {

                return s.apply(a, e)
            } : s)([e, void 0]);
        var d = e.app;
        this._signinPlugin = n[HSFPConstants.PluginType.SignIn], this._welcomePlugin = n[HSFPConstants.PluginType.Welcome], this._loginsignal = this._signinPlugin.signals.signalSigninSucceeded;
        var h = function() {

            var e = HSApp.App.getApp().pluginManager,
            t = e.getPlugin(HSFPConstants.PluginType.Welcome);
            try {

                t  &&  (t.resume(), HSApp.App.getApp().hotkey.enable("esc")), l._loginsignal.unlisten(h)
            } catch (e) {
        }
    var n = e.getPlugin(HSFPConstants.PluginType.Guide);
    n  &&  n.isNewbie()
};
"tpzz"  ! ==   d.appParams.biz  &&  this._loginsignal.listen(h), this._welcomePlugin  &&  this._welcomePlugin.pause(), this.signalViewerClosed = new HSCore.Util.Signal(this);
var f = function(e) {

    e.data.isLogin ? this._welcomePlugin  &&  this._welcomePlugin.resume() : this.init();
    var t;
    t = HSApp.Util.Url.getQueryStrings().disableLoginPopup  &&  "prod"  ! ==   HSApp.Config.ENV, NWTK.ajax.registerErrorHandler((function(e) {

        401  ! ==   e.status  ||  t  ||  adskUser.openLoginWindow()
    })), NWTK.mtop.registerErrorHandler((function() {

    !t  &&  adskUser.openLoginWindow()
})), p.default.signalLoginCompleted.unlisten(f, this)
};
p.default.signalLoginCompleted.listen(f, this), p.default.init(this._signinPlugin), adskUser.ezhomeUser = p.default
}
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "init",
value: function() {

    var e = function() {

        $("body").off(adskUser.EVENT_LOGIN_SUCCESS, e)
    }.bind(this);
$("body").on(adskUser.EVENT_LOGIN_SUCCESS, e)
}
}, {

key: "signalCheckPermissionsCompleted",
get: function() {

    return p.default.signalCheckPermissionsCompleted
}
}, {

key: "signalWhiteLabelSetting",
get: function() {

    return p.default.signalWhiteLabelSetting
}
}, {

key: "signalSparkpicPermissionCompleted",
get: function() {

    return p.default.signalSparkpicPermissionCompleted
}
}, {

key: "signalRenderGradeSetting",
get: function() {

    return p.default.signalRenderGradeSetting
}
}, {

key: "signalUserRightsCompleted",
get: function() {

    return p.default.signalUserRightsCompleted
}
}, {

key: "signalUserMemberShipCompleted",
get: function() {

    return p.default.signalUserMemberShipCompleted
}
}, {

key: "checkEnterRights",
value: function(e) {

    var t = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1];
    return p.default.checkEnterRights(e, t)
}
}, {

key: "payTrialCost",
value: function(e) {

    return p.default.payTrialCost(e)
}
}, {

key: "getMemberInfo",
value: function() {

    p.default.getMemberInfo()
}
}, {

key: "getUserEquity",
value: function() {

    p.default.getUserEquity()
}
}, {

key: "getUserBenefitsV2",
value: function() {

    p.default.getUserBenefitsV2()
}
}, {

key: "getUserIdentity",
value: (n = (0, a.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, p.default.getUserIdentity();
            case 1:
            case "end":
            return e.stop()
        }
}), e)
}))), function() {

return n.apply(this, arguments)
})
}]);
var n
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.brand.ezhome.firstlogin.Plugin", g)
}
