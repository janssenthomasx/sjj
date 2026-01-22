/**
 * Module: module_309849
 * Original ID: 309849
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = i(n(194243)),
    a = i(n(684190)),
    r = i(n(999944)),
    s = i(n(126007)),
    l = i(n(474653)),
    c = i(n(713688)),
    u = i(n(690294)),
    d = n(353695),
    p = n(398073),
    h = n(251837);
    n(686416);
    var f = n(518193);

    function g(e, t, n) {

        return t = (0, l.default)(t),
        (0, s.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}

function v(e, t, n, i) {

    var o = (0, c.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
var y = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = g(this, t, [{

                name: "ezhome feedback plugin",
                description: "ezhome feedback for floorplan",
                dependencies: [HSFPConstants.PluginType.CommonUI, "hsw.plugin.persistence.Plugin", "hsw.brand.ezhome.firstlogin.Plugin", HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.PageHeader, HSFPConstants.PluginType.Feedback]
            }])).commonUI = void 0,
    e.app = void 0,
    e.activeWindow = void 0,
    e._localStorage = void 0,
    e._persistencePlugin = void 0,
    e._toolbarPlugin = void 0,
    e._pageheaderPlugin = void 0,
    e._feedbackV2Plugin = void 0,
    e._aliXiaoMi = void 0,
    e.FeedBackEntry = void 0,
    e
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            v(t, "onActive", this, 3)([e, n]), this.commonUI = n[HSFPConstants.PluginType.CommonUI], this.app = f.HSApp.App.getApp(), this.activeWindow = void 0, this._localStorage = new f.HSApp.Util.Storage("hsw.ezhome.plugin.persistence"), this._persistencePlugin = n["hsw.plugin.persistence.Plugin"], this._toolbarPlugin = n[HSFPConstants.PluginType.Toolbar], this._pageheaderPlugin = n[HSFPConstants.PluginType.PageHeader], this._feedbackV2Plugin = n[HSFPConstants.PluginType.Feedback], new HSCore.Util.SignalHook(this).listen(this.app.signalEnvironmentActivated, this.onActiveEnvironmentChanged), this.injectToolbar(), this.initEntryBtn();
            var i = f.HSApp.Util.Url.getQueryStrings(),
            o = i.env,
            a = i.enableXiaoMi;
            ("tpzz"   == =  this.app.appParams.biz  &&  "false"  ! ==   a  ||  "ea"  ! ==   f.HSApp.Config.VERSION  ||  ["ihomeDecoration", "ihomeXmerchant"].includes(o))  &&  "fp"  ! ==   f.HSApp.Config.TENANT  &&  (this._aliXiaoMi = new h.AliXiaoMi, this._aliXiaoMi.start())
        }
}, {

key: "onDeactive",
value: function(e) {

    v(t, "onDeactive", this, 3)([e]), this.removeEntryBtn()
}
}, {

key: "close",
value: function() {

    if (window.electron) {

        window.electron.ipcRenderer.send("feedbackUnlock")
    }
try {

    ReactDOM.unmountComponentAtNode(document.querySelector(".popupcontainer"))
} catch (e) {
}
this.activeWindow  &&  (this.activeWindow = null)
}
}, {

key: "show",
value: function(e) {

    var t = "ezhome"   == =  f.HSApp.Config.TENANT  ||  "fp"   == =  f.HSApp.Config.TENANT,
    n = !("object"   == =  (0, o.default)(e)  ||  !e);
    if (t) {

        var i = {

            isBlack: !1
        },
    a = "";
    [HSFPConstants.Environment.ManualLighting, HSFPConstants.Environment.Render, HSFPConstants.Environment.SparkPicEnv].includes(this.app.activeEnvironmentId)  &&  (i.isBlack = !0);
    var r = this.app.pluginManager.getPlugin("hsw.plugin.renderImageBrowserPlugin.Plugin");
    r  &&  r.getIsInImageBrowserEnv() ? (a = "render", i.isBlack = !0) : this.app.environmentManager.activeScope   == =  HSFPConstants.EnvScope.SparkPicImage  &&  (a = HSFPConstants.Environment.SparkPicEnv, i.isBlack = !0), this._feedbackV2Plugin.showFeedbackEntry({

        style: i,
        module: a,
        isLog: t  &&  n
    })
} else {

if (window.electron) {

    window.electron.ipcRenderer.send("feedbackLock")
}
var s, l;
l = {

    windowname: "feedbackdialog",
    title: ResourceManager.getString("plugin_feedback_panel_title"),
    contents: React.createElement(d.FeedbackForm, {

        close: this.close
    }),
width: 640,
submitcall: function() {
},
cancelcall: function() {

    if (window.electron) {

        window.electron.ipcRenderer.send("feedbackUnlock")
    }
}
}, s = this.commonUI.createPopupwindow(l), this.activeWindow = ReactDOM.render(s, document.querySelector(".popupcontainer"))
}(!t  ||  !n)  &&  this.app.userTrackLogger.push("help.feedback", {

description: t ? "问题反馈" : "我要吐槽",
activeSectionName: !0   == =  n ? "工具栏" : "右下角反馈",
activeSection: !0   == =  n ? f.HSApp.Util.EventGroupEnum.Toolbar : f.HSApp.Util.EventGroupEnum.Feedback,
clicksRatio: t ? {

    id: "toolbar_help_feedbackV2",
    name: ResourceManager.getString("plugin_feedback_name")
} : {

id: "toolbar_help_feedback",
name: ResourceManager.getString("toolbar_help_feedback")
}
})
}
}, {

key: "initEntryBtn",
value: function(e) {

    var t = document.querySelector(".feedbackEntry");
    this.FeedBackEntry = ReactDOM.render(React.createElement(p.FeedbackEntry, {

        surveyUrl: e,
        onclicked: this.show.bind(this),
        title: ResourceManager.getString("plugin_feedback_panel_title")
    }), t)
}
}, {

key: "removeEntryBtn",
value: function() {

    ReactDOM.unmountComponentAtNode(document.querySelector(".feedbackEntry"))
}
}, {

key: "showAliXiaomi",
value: function() {

    this.FeedBackEntry  &&  (this.FeedBackEntry.showFeedbackEntry(), this.FeedBackEntry.toggleAliXiaomi(!0))
}
}, {

key: "hideAliXiaomi",
value: function() {

    this.FeedBackEntry  &&  (this.FeedBackEntry.showFeedbackEntry(), this.FeedBackEntry.toggleAliXiaomi(!1))
}
}, {

key: "initAliXiaomi",
value: function() {

    this._aliXiaoMi.start()
}
}, {

key: "setShowStageInUILevel",
value: function(e) {

    this.FeedBackEntry  &&  this.FeedBackEntry.setCanShowInUILevel(e)
}
}, {

key: "setSurvey",
value: function(e) {

    var t = document.querySelector(".feedbackEntry");
    ReactDOM.unmountComponentAtNode(t), this.initEntryBtn(e)
}
}, {

key: "onActiveEnvironmentChanged",
value: function(e) {

    if ("fp"   == =  f.HSApp.Config.TENANT) {

        var t = e.data,
        n = t.newEnvironmentId,
        i = t.oldEnvironmentId,
        o = [HSFPConstants.Environment.SparkPicEnv];
        o.includes(n) ? this.setSurvey("https://survey.alibaba.com/apps/zhiliao/31eLaLR6s") : o.includes(i)  &&  this.setSurvey()
    }
}
}, {

key: "injectToolbar",
value: function() {

    var e = this,
    t = this._pageheaderPlugin.getHelpItem("toolBar_help");
    "tpzz"   == =  this.app.appParams.biz  &&  t  &&  t.add({

        label: ResourceManager.getString("toolbar_help_feedback"),
        name: "toolBar_feedback",
        type: "button",
        order: 500,
        onclick: function() {

            e.show(!0)
        }
})
}
}])
}(f.HSApp.Plugin.IPlugin);
f.HSApp.Plugin.registerPlugin("hsw.brand.ezhome.feedback.Plugin", y)
}
