/**
 * Module: Handler
 * Original ID: 669022
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var a = i(n(420799)),
o = i(n(416996)),
r = i(n(684190)),
l = i(n(999944)),
s = i(n(977722)),
c = n(635589),
u = n(500992),
d = i(n(425418)),
p = n(55766),
g = "userSettingRedDot_renderSetting",
h = "feedback_record_new_feature",
f = "my_workbench",
m = "mgm_modal";
t.Handler = function() {

    return (0, l.default)((function e() {

        var t = this;
        (0, r.default)(this, e), this.ui = void 0, this.userSettingPluginLocalStorage = new HSApp.Util.Storage(HSFPConstants.PluginType.UserSetting), this.userSettingRedDotStorage = this.userSettingPluginLocalStorage.get(g), this.userInfoPluginStorage = new HSApp.Util.Storage(HSFPConstants.PluginType.UserInfo), this.shejishiAppStorage = this.userInfoPluginStorage.get("shejishi_app_new_feature"), this.myWorkBenchStorage = this.userInfoPluginStorage.get(f), this.mgmModalStorage = this.userInfoPluginStorage.get(m), this.signalUpdateUserInfo = void 0, this.theme = "light", this._app = void 0, this._signinPlugin = void 0, this._renderImageBrowserPlugin = void 0, this._signalHook = void 0, this.onEnvActivated = function() {

            var e = HSApp.App.getApp().activeEnvironmentId;
            e   == =  HSFPConstants.Environment.Default ? t.theme = "light" : e  ! ==   HSFPConstants.Environment.Render  &&  e  ! ==   HSFPConstants.Environment.SparkPicEnv  ||  (t.theme = "black"), t.signalUpdateUserInfo.dispatch({
            })
    }, this.onImageBrowserEnv = function(e) {

    e  &&  (t.theme = null  !=  e  &&  e.data ? "black" : "light", t.signalUpdateUserInfo.dispatch({
    }))
}, this.openUserSetting = function() {

t.checkIsSheJiShiVersion()  &&  t.hideUserSettingRedDot(), HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.UserSetting).show(void 0, t.theme)
}, this.hideUserSettingRedDot = function() {

if (!t.userSettingRedDotStorage) {

    t.updateItem({

        id: "toolBar_settings",
        type: "button",
        onClick: t.openUserSetting,
        label: "toolBar_settings",
        order: 10,
        showRedDot: !1
    }), new HSApp.Util.Storage(HSFPConstants.PluginType.UserSetting).set(g, "true"), t.userSettingRedDotStorage = !0;
var e = t.getUserInfoRedDot();
t.signalUpdateUserInfo.dispatch({

    userInfoRedDot: e
})
}
}, this.openhotkeyModel = function() {

var e = HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.hotkeyModel.Plugin"),
n = "black"   == =  t.theme ? 7 : void 0;
e.showModel(t.theme, n)
}, this.onFeedbackClick = function() {

var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Feedback),
n = {

    isLog: !0,
    style: {

        isBlack: "black"   == =  t.theme
    }
},
i = HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.renderImageBrowserPlugin.Plugin");
i  &&  i.getIsInImageBrowserEnv()  &&  Object.assign(n, {

    module: "render"
}), e.showFeedbackEntry(n)
}, this.onFeedbackListClick = function() {

var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Feedback),
n = new HSApp.Util.Storage(HSFPConstants.PluginType.Feedback),
i = n.get(h),
a = "black"   == =  t.theme;
i  &&  "dirty"   == =  i  ||  (e.setHelpCenterFeedbackRecordData({

    showNew: !1
}), n.set(h, "dirty")), e.showFeedbackList({

isBlack: a
})
}, this.handleOpenMyWorkBench = function(e, n) {

var i = ResourceManager.getString("pageHeader_my_design_save"),
a = ResourceManager.getString("toolBar_save"),
o = ResourceManager.getString("plugin_exportdwg_ensureSaved_msgbox_title"),
r = HSApp.App.getApp(),
l = HSApp.Util.Url.getQueryStrings().env,
s = r.pluginManager.getPlugin("hsw.plugin.persistence.Plugin");
r.isFloorplanDirty ? u.Modal.basic({

    key: "save_my_design_userinfo",
    title: o,
    content: i,
    cancelButtonContent: ResourceManager.getString("cancel"),
    okButtonContent: a,
    enableCheckbox: !1,
    onOk: function() {

        u.Modal.close("save_my_design_userinfo").then((function() {

            s.save(void 0).then((function() {

                n ? window.open(n, e, "noopener=yes, noreferrer=yes") : t.jump2Workbench(l, e)
            }))
    }))
}
}) : n ? window.open(n, e, "noopener=yes, noreferrer=yes") : t.jump2Workbench(l, e)
}, this.jump2Workbench = function(e, t) {

var n = "",
i = HSApp.Util.Url.getQueryStrings(),
a = HSApp.PartnerConfig.MY_WORKBENCH_URL;
if ("ea"   == =  HSApp.Config.VERSION) n = a  &&  a[e], i.mpdomain  &&  "mpmw-saas"   == =  i.mpdomain  &&  (n = a  &&  a["".concat(i.env, "_mpmwsaas")]);
else if ("fp"   == =  HSApp.Config.TENANT) {

    var o, r = null   == =  (o = adskUser.memberInfo)  ||  void 0   == =  o  ||  null   == =  (o = o.enterpriseInfo)  ||  void 0   == =  o ? void 0 : o.customWbDomain;
    r ? n = /^http/.test(r) ? r : "https://".concat(r) : adskUser.isEnterprise  &&  (n = a  &&  a.team), n = n  ||  "".concat(HSApp.PartnerConfig.USERCENTER_URL, "/mydesigns")
}
window.open(n  ||  "".concat(HSApp.PartnerConfig.USERCENTER_URL, "/case"), t, "noopener=yes, noreferrer=yes")
}, this._handleShowMgm = function() {

if (t.ui.showMgmModal(), !t.mgmModalStorage) {

    t.userInfoPluginStorage.set(m, "true"), t.mgmModalStorage = !0, t.updateItem({

        id: "mymenu_mgm_btn",
        type: "button",
        onClick: function() {

            return t._handleShowMgm()
        },
    label: "mymenu_mgm_btn",
    order: 55,
    visible: !0,
    showRedDot: !1
});
var e = t.getUserInfoRedDot();
t.signalUpdateUserInfo.dispatch({

    userInfoRedDot: e
})
}
}, this._handleOpenMyWorkBench = function(e) {

t.handleOpenMyWorkBench(e);
var n = HSApp.Util.Url.getQueryStrings().env;
if (HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.UserInfo, "my_workbench_event", {

    env: n
}), !t.myWorkBenchStorage) {

t.userInfoPluginStorage.set(f, "true"), t.myWorkBenchStorage = !0, t.updateItem({

    id: "open_my_design",
    type: "button",
    onClick: function() {

        return t.handleOpenMyWorkBench("_blank")
    },
label: "open_my_design",
order: 60,
visible: !0,
showRedDot: !1
});
var i = t.getUserInfoRedDot();
t.signalUpdateUserInfo.dispatch({

    userInfoRedDot: i
})
}
}, this.showQRCode = function() {
}, this.checkIsSheJiShiVersion = function() {

var e = HSApp.Util.Url.getQueryStrings().env;
return !(0, p.isHXRR)()  &&  ("shejishi"   == =  e  ||  "ea"  ! ==   HSApp.Config.VERSION)
}, this.aboutUsClick = function() {

MessageBox.create("<div>\n <p className='about-us-content'>".concat(ResourceManager.getString("toolbar_help_aboutus_description"), "</p>\n <p className='about-us-content'>").concat(ResourceManager.getString("toolbar_help_aboutus_copyright"), "</p>\n </div>"), [ResourceManager.getString("toolbar_help_aboutus_close")], 0, {

    title: ResourceManager.getString("toolbar_help_aboutus"),
    disablemask: !1
}).show()
}, this.logOut = function() {

var e = HSApp.App.getApp(),
n = e.appParams.tenant;
e.cmdManager.cancel();
var i = function() {

    e.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).OpenDesignHandler.emptyUrlPath();
    var n = "".concat(HSApp.PartnerConfig.IPASSPORT_SERVER, "logout.htm?site=46 && sessionDomain=tangping&toURL=").concat(encodeURIComponent(window.location.href));
    if ("ea"   == =  HSApp.Config.VERSION) {

        var i = t.getDomainWork();
        n = "".concat(HSApp.PartnerConfig.PLATFORM_LOGOUT_URL, "?toURL=").concat(encodeURIComponent(i), "&type=ea")
    }
window.self   == =  window.top ? window.location.href = n : window.parent.location.href = n
};
if ((adskUser.getUserSessionId()  ||  adskUser.sid)  &&  "ea"  ! ==   HSApp.Config.VERSION) {

    var a, o;
    a = function() {

        if (adskUser.logOut(), "ezhome"   == =  n) {

            var a = e.pluginManager.getPlugin("hsw.plugin.signin.Plugin");
            new c.HSCore.Util.SignalHook(t).listen(a.signals.signalSignoutSucceeded, i)
        }
}, (o = e.pluginManager.getPlugin("hsw.plugin.persistence.Plugin"))  &&  a  &&  "function"  ==  typeof a  &&  o.execteActionWithCheckSavingStatus(a, ResourceManager.getString("toolBar_message"), ResourceManager.getString("toolBar_logout_message"))
} else i()
}, this.dropdownList = [{

    id: "divider",
    type: "divider",
    order: 5,
    visible: !0
}, {

id: "toolBar_settings",
type: "button",
onClick: this.openUserSetting,
label: "toolBar_settings",
order: 10,
visible: !0
}, {

id: "toolbar_help_hotkeys",
type: "button",
onClick: this.openhotkeyModel,
label: "toolbar_help_hotkeys",
order: 20,
visible: !(0, p.isHXRR)()
}, {

id: "plugin_feedback_modal_title",
type: "button",
label: "plugin_feedback_modal_title",
order: 30,
onClick: this.onFeedbackClick,
visible: !0
}, {

id: "plugin_feedback_record",
label: "plugin_feedback_record",
type: "button",
order: 40,
showNumber: !0,
onClick: this.onFeedbackListClick,
visible: !0
}, {

id: "divider",
type: "divider",
order: 50,
visible: !(0, p.isHXRR)()
}, {

id: "mymenu_mgm_btn",
type: "button",
onClick: function() {

    return t._handleShowMgm()
},
label: "mymenu_mgm_btn",
order: 55,
visible: !(0, p.isHXRR)(),
showRedDot: null   == =  this.mgmModalStorage
}, {

id: "open_my_design",
type: "button",
onClick: function() {

    return t._handleOpenMyWorkBench("_blank")
},
label: "open_my_design",
order: 60,
visible: !(0, p.isHXRR)(),
showRedDot: null   == =  this.myWorkBenchStorage
}, {

id: "toolbar_help_aboutus",
type: "button",
order: 70,
label: "toolbar_help_aboutus",
onClick: this.aboutUsClick,
visible: !(0, p.isHXRR)()
}, {

id: "pageHeader_log_out",
type: "button",
onClick: this.logOut,
label: "pageHeader_log_out",
order: 80,
visible: !(0, p.isHXRR)()
}], this.loginMenuClassNames = [], this.notifyStatusChanged = function(e) {

var n = HSApp.App.getApp().designMetadata.get("designId"),
i = HSApp.Util.Design.isReadOnly();
e.data  ||  e.target  ||  !n  ||  i  ||  t._jumpToDesignCaseDetail(n), t.signalUpdateUserInfo.dispatch({
})
}, this._jumpToDesignCaseDetail = function(e) {

var n = {

    designId: e
};
return NWTK.mtop.Design.checkDesignDetailPage({

    data: n
}).then((function(e) {

var n = e.data;
if (e  &&  e.ret[0].includes("SUCCESS")  &&  n  &&  n.caseId) {

    var i = t._encodeId(n.caseId),
    a = "".concat(HSApp.PartnerConfig.EZHOME_DESIGN_CASE, "anlixiangqing/my/").concat(i).concat(n.caseId);
    "fp"   == =  HSApp.Config.TENANT  &&  (a = "".concat(HSApp.PartnerConfig.EZHOME_DESIGN_CASE, "projectDetail/").concat(n.caseId)), window.location.href = a
}
})).catch((function(e) {
}))
}, this._encodeId = function(e) {

var t = d.default.enc.Base64.stringify(d.default.enc.Utf8.parse(e + "mPrkjU^q6z3Md53wKfRTA4lQ#xUMieu@"));
return d.default.MD5(t).toString().substr(16)
}, this.userInfoButton = function() {

return t.ui.getUserInfoButton()
}, this.openUserDropdownMenu = function() {

t.ui.openUserDropdownMenu()
}, this.closeUserDropdownMenu = function() {

t.ui.closeUserDropdownMenu()
}, this.addItem = function(e) {

t.dropdownList.push(e), t.signalUpdateUserInfo.dispatch({
})
}, this.getItem = function(e, n) {

for (var i = 0; i < e.length; i++) {

    var a = e[i],
    o = null;
    if (a.id   == =  (null  ==  n ? void 0 : n.id)  &&  (o = a), Array.isArray(null  ==  a ? void 0 : a.childItems)  &&  (o = t.getItem(a.childItems, null  ==  n ? void 0 : n.id)), o) return o
}
}, this.updateItem = function(e) {

var n = t.getItem(t.dropdownList, e);
if (n) {

    for (var i in e) Object.prototype.hasOwnProperty.call(e, i)  &&  (n[i] = e[i]);
    t.signalUpdateUserInfo.dispatch({
    })
}
}, this.hideItem = function(e) {

var n = t.getItem(t.dropdownList, e);
n  &&  (n.visible = !1)
}, this.showItem = function(e) {

var n = t.getItem(t.dropdownList, e);
n  &&  (n.visible = !0)
}, this.getUserInfoDropDown = function() {

return t.dropdownList
}, this.getUserInfoRedDot = function() {

return t.checkIsSheJiShiVersion()  &&  !t.shejishiAppStorage  ||  !t.myWorkBenchStorage  ||  !(0, p.isHXRR)()  ||  !t.mgmModalStorage
}, this.getUpdateUserInfoSignal = function() {

return t.signalUpdateUserInfo
}, this.getTheme = function() {

return t.theme
}, this.setTheme = function(e) {

t.theme = e
}, this.ui = new s.default, this.signalUpdateUserInfo = new c.HSCore.Util.Signal
}), [{

    key: "init",
    value: function() {

        this.ui.init(), this._app = HSApp.App.getApp(), this._signinPlugin = this._app.pluginManager.getPlugin("hsw.plugin.signin.Plugin"), this._renderImageBrowserPlugin = this._app.pluginManager.getPlugin("hsw.plugin.renderImageBrowserPlugin.Plugin");
        var e = this._app.pluginManager.getPlugin("hsw.brand.ezhome.firstlogin.Plugin");
        this._signalHook = new c.HSCore.Util.SignalHook(this), this._signalHook.listen(this._signinPlugin.signals.signalSigninSucceeded, this.notifyStatusChanged).listen(this._app.environmentManager.signalEnvironmentActivated, this.onEnvActivated).listen(e.signalWhiteLabelSetting, this.hideFeedBackItems), this._renderImageBrowserPlugin  &&  this._signalHook.listen(this._renderImageBrowserPlugin.handler.toggleEnterImageBrowserEnvSignal, this.onImageBrowserEnv)
    }
}, {

key: "hideFeedBackItems",
value: function(e) {

    var t, n = this,
    i = e.data;
    if (null  ==  i  ||  null   == =  (t = i.operationSetting)  ||  void 0   == =  t ? void 0 : t.hideFeedback) {

        ["plugin_feedback_modal_title", "plugin_feedback_record"].forEach((function(e) {

            return n.hideItem({

                id: e
            })
    }))
}
this.signalUpdateUserInfo.dispatch({
})
}
}, {

key: "getDomainWork",
value: function() {

    var e, t, n, i = HSApp.Config.PLATFORM_LOGIN_URL,
    a = null   == =  (e = this._app.appParams)  ||  void 0   == =  e ? void 0 : e.env;
    this._app.appParams._mpdomain  &&  "mpmw-saas"   == =  this._app.appParams._mpdomain  &&  (a = "".concat(null   == =  (n = this._app.appParams)  ||  void 0   == =  n ? void 0 : n.env, "_mpmwsaas"));
    return (null   == =  (t = Object.entries(i).find((function(e) {

        return (0, o.default)(e, 1)[0].toLowerCase()   == =  a.toLowerCase()
    })))  ||  void 0   == =  t ? void 0 : t[1])  ||  ""
}
}, {

key: "setUserInfoEditMode",
value: function() {

    this.dropdownList.forEach((function(e) {

        e.disabled = !1
    })), this.signalUpdateUserInfo.dispatch({
})
}
}, {

key: "setUserInfoReadonlyMode",
value: function(e, t) {

    var n, i = this,
    o = ["toolbar_help_hotkeys"];
    Array.isArray(e)  &&  (t ? (n = o).push.apply(n, (0, a.default)(e)) : o = (0, a.default)(e));
    o.forEach((function(e) {

        i.dropdownList.forEach((function(t) {

            t.id   == =  e  &&  (t.disabled = !0)
        }))
})), this.signalUpdateUserInfo.dispatch({
})
}
}, {

key: "getLoginMenuClassNames",
value: function() {

    return this.loginMenuClassNames
}
}, {

key: "addLoginMenuClassName",
value: function(e) {

    this.loginMenuClassNames.push(e), this.signalUpdateUserInfo.dispatch({
    })
}
}, {

key: "updateLoginMenuClassName",
value: function(e) {

    var t = this.loginMenuClassNames.find((function(t) {

        return t.id   == =  e.id
    }));
t ? Object.assign(t, e) : this.loginMenuClassNames.push(e), this.signalUpdateUserInfo.dispatch({
})
}
}])
}()
}
