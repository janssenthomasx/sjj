/**
 * Module: module_346928
 * Original ID: 346928
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = a(n(684190)),
    o = a(n(999944)),
    i = a(n(126007)),
    s = a(n(474653)),
    l = a(n(713688)),
    u = a(n(690294)),
    c = a(n(304883));
    n(722481);
    var d = n(684849),
    p = n(477871),
    f = a(n(93942)),
    g = a(n(880555)),
    h = a(n(796705)),
    v = a(n(787614)),
    m = a(n(916746)),
    y = n(677312),
    S = n(781653),
    b = a(n(830912)),
    _ = n(642151),
    C = n(100766);

    function k(e, t, n) {

        return t = (0, s.default)(t),
        (0, i.default)(e, P() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
    }

function P() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (P = function() {

    return !!e
})()
}
var w = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = k(this, t, [{

                name: "pageHeader wrapper plugin",
                description: "provide pageHeader wrapper",
                dependencies: ["hsw.plugin.switchlanguage.Plugin", "hsw.plugin.signin.Plugin", "hsw.plugin.persistence.Plugin", "hsw.plugin.userInfo.Plugin", HSFPConstants.PluginType.Welcome]
            }]))._handler = void 0,
    e._app = void 0,
    e._dependencies = void 0,
    e._help = void 0,
    e.signInPlugin = void 0,
    e.loginStatus = void 0,
    e.fpLoginStatus = void 0,
    e.signalHook = void 0,
    e.showPriceBar = void 0,
    e._handler = null,
    e
}
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var a, r, o, i, u, c = this;
            (a = t, r = "onActive", o = this, i = 3, u = (0, l.default)((0, s.default)(1 & i ? a.prototype : a), r, o), 2 & i  &&  "function"  ==  typeof u ? function(e) {

                return u.apply(o, e)
            } : u)([e, n]), this._app = e.app, this._dependencies = n, this._help = new C.Help(this._app, n), this.loginStatus = n[HSFPConstants.PluginType.UserInfo], this.signInPlugin = n["hsw.plugin.signin.Plugin"], this.signalHook = new HSCore.Util.SignalHook(this);
        var m = this._app.pluginManager.getPlugin("hsw.brand.ezhome.firstlogin.Plugin");
        if (this.showPriceBar = !1, this.signalHook.listen(m.signalWhiteLabelSetting, (function() {

            var e, t, n, a, r = null   == =  (e = adskUser.checkBenefit("whiteLabel", "hideInbox"))  ||  void 0   == =  e ? void 0 : e.useful,
            o = null   == =  (t = adskUser.checkBenefit("whiteLabel", "hideOfficialCourse"))  ||  void 0   == =  t ? void 0 : t.useful,
            i = null   == =  (n = adskUser.checkBenefit("whiteLabel", "calculateModelPrice"))  ||  void 0   == =  n ? void 0 : n.useful,
            s = null   == =  (a = adskUser.checkBenefit("whiteLabel", "calculateModelPriceRealtime"))  ||  void 0   == =  a ? void 0 : a.useful,
            l = i  ||  s;
            c.showPriceBar = l, r  &&  c._handler.removeItemById("notification"), o  &&  (["toolbar_help_center", "toolBar_guidNewVideo", "toolBar_help_divider2", "toolBar_guidfordiy", "toolBar_aboutus"].forEach((function(e) {

                c._help.removeItem_("toolBar_help/".concat(e))
            })), c._handler.removeItemById("TeachingAbilityButton")), l  &&  c._handler.addItem(new y.PriceBar, "right", "priceBar")
    })).listen(this._app.signalEnvironmentActivated, (function(e) {

    c.showPriceBar  &&  (e.data.newEnvironmentId  ! ==   HSFPConstants.Environment.Default ? c._handler.removeItemById("priceBar") : c._handler.addItem(new y.PriceBar, "right", "priceBar"))
})), "iframe"  ! ==   this._app.appParams.mode) {

this._handler = new _.Handler(this._app, n), this._handler.addItem(new b.default(this._app, n), "left", "logo"), this._handler.addItem(new d.DesignInfo(this._app, n), "left", "designinfo"), "ea"  ! ==   HSApp.Config.VERSION  &&  (this._handler.addItem(new p.Privacy(this._app, n), "left", "privacy"), this._handler.addItem(new v.default(this._app, n), "right", "notification")), "fp"   == =  HSApp.Config.TENANT  &&  (this.fpLoginStatus = new h.default(this._app, n), this._handler.addItem(this.fpLoginStatus, "right", "loginStatus"), this._handler.addItem(this._help, "right", "help"));
var S = HSApp.Util.Url.getQueryStrings(),
k = S.env,
P = S.taobaoId,
w = S.reenterurl,
M = S.webClient;
if (k  &&  P  &&  w) return;
"fp"  ! ==   HSApp.Config.TENANT  &&  this._handler.addItem(new g.default, "right", "loginStatus"), M  ||  this._handler.addItem(new f.default, "right", "fullscreen")
}
}
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "addItem",
value: function(e, t, n) {

    this._handler.addItem(e, t, n)
}
}, {

key: "removeItem",
value: function(e) {

    this._handler.removeItemById(e)
}
}, {

key: "removeLoginStatus",
value: function() {

    this._handler.removeItemById("loginStatus"), this._handler.removeItemById("globalV1Link")
}
}, {

key: "addLoginStatus",
value: function() {

    var e = HSApp.Util.Url.getQueryStrings(),
    t = e.env,
    n = e.taobaoId,
    a = e.reenterurl,
    r = HSApp.App.getApp().environmentManager.defaultEnvironmentId;
    t  &&  n  &&  a  ||  "tpzz"   == =  r  ||  this._handler.addItem(new g.default, "right", "loginStatus")
}
}, {

key: "removeItemById",
value: function(e) {

    this._handler.removeItemById(e)
}
}, {

key: "addUserCenterItems",
value: function(e) {

    var t = this;
    e.forEach((function(e) {

        t.addUserCenterItem(e)
    }))
}
}, {

key: "openUserDropMenu",
value: function() {

    var e, t;
    null   == =  (e = this.fpLoginStatus)  ||  void 0   == =  e  ||  null   == =  (t = e.openUserMenu)  ||  void 0   == =  t  ||  t.call(e)
}
}, {

key: "hideUserDropMenu",
value: function() {

    var e, t;
    null   == =  (e = this.fpLoginStatus)  ||  void 0   == =  e  ||  null   == =  (t = e.hideUserMenu)  ||  void 0   == =  t  ||  t.call(e)
}
}, {

key: "showUserCenterItem",
value: function(e) {

    this.loginStatus.showItem(e)
}
}, {

key: "hideUserCenterItem",
value: function(e) {

    this.loginStatus.hideItem(e)
}
}, {

key: "updateUserCenterItem",
value: function(e) {

    this.loginStatus.updateItem(e)
}
}, {

key: "addUserCenterItem",
value: function(e) {

    this.loginStatus.addItem(e)
}
}, {

key: "getHelpItem",
value: function(e) {

    return this._help.getItem_(e)
}
}, {

key: "getNewShareItem",
value: function(e) {

    return new p.Privacy(this._app, this.dependencies, !1, e)
}
}, {

key: "show",
value: function() {

    $("header").show()
}
}, {

key: "hide",
value: function() {

    $("header").hide()
}
}, {

key: "beforeEnterEnv",
value: function(e, t) {

    var n = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2];
    this._handler.removeItem("left");
    var a = e;
    n  ||  (a = {

        getRenderItem: function() {

            return c.default.createElement(m.default, {

                data: e
            })
    }
}), t  &&  this._handler.addItem(a, t)
}
}, {

key: "afterOuterEnv",
value: function() {

    this._handler.removeItem("left"), this._handler.addItem(new b.default(this._app, this._dependencies), "left"), adskUser.apartmentCustomizedUI  ||  (this._handler.addItem(new d.DesignInfo(this._app, this._dependencies), "left", "designinfo"), "ea"  ! ==   HSApp.Config.VERSION  &&  this._handler.addItem(new p.Privacy(this._app, this._dependencies), "left", "privacy"))
}
}, {

key: "setPageHeaderReadonlyMode",
value: function(e) {

    var t = e.readonlyFn,
    n = e.text,
    a = e.tips;
    this._handler.setPageHeaderReadonlyMode(), "fp"   == =  HSApp.Config.TENANT  &&  this._handler.removeItemById("fpversionswitch"), this._handler.addItem(new S.ReadonlyBtn({

        text: n  ||  ResourceManager.getString("pageHeader_readonly_btn"),
        tips: a,
        onClick: t
    }), "right", "readonlybtn")
}
}, {

key: "setPageHeaderEditMode",
value: function() {

    this._handler.setPageHeaderEditMode(), this._handler.removeItemById("readonlybtn")
}
}, {

key: "updateState",
value: function(e, t) {

    this._handler.updateStateById(e, t)
}
}, {

key: "shareToCommunity",
value: function() {

    var e;
    null   == =  (e = this._handler.getItemById("privacy"))  ||  void 0   == =  e  ||  e._item.handleShareToCommunity()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.PageHeader, w)
}
