/**
 * Module: Handler
 * Original ID: 636209
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var a = i(n(592136)),
o = i(n(796219)),
r = i(n(751224)),
l = i(n(684190)),
s = i(n(999944)),
c = n(1767),
u = n(985785),
d = i(n(955570)),
p = ["closeCallback"];
t.Handler = function() {

    return (0, s.default)((function e() {

        (0, l.default)(this, e), this.isActive = void 0, this.isShowing = void 0, this.baseUrl = void 0, this.app = void 0, this.hasUpdateNotice = void 0, this.hasWelcomeAsset = void 0, this.hasVideoCourse = void 0, this.updateNotice = void 0, this.welcomeAsset = void 0, this.videoCourse = void 0, this.localeLocation = void 0, this.enableShowWelcome = void 0, this._signinPlugin = void 0, this._isAutoSigninChecked = void 0, this._ui = void 0, this._enableWalkthrough = void 0, this._persistencePlugin = void 0, this.isActive = !1, this.isShowing = !1, this.enableShowWelcome = !0, this.baseUrl = HSApp.Config.RES_BASEPATH  ||  "", this.baseUrl  +=  "v2/", this.localeLocation = HSApp.App.getApp().appParams.locale  ||  "en_US", this._enableWalkthrough = !0
    }), [{

        key: "init",
        value: function(e, t) {

            if (this.app = e.app, this.isActive = !0, this._persistencePlugin = t[HSFPConstants.PluginType.Persistence], this._signinPlugin = t["hsw.plugin.signin.Plugin"], this._signinPlugin.signals.signalSigninSucceeded.listen(this._handleSigninStatusChanged, this), this._signinPlugin.signals.signalSignoutSucceeded.listen(this._handleSigninStatusChanged, this), this.hasUpdateNotice = !1, this.hasWelcomeAsset = !1, this.hasVideoCourse = !1, this.updateNotice = void 0, this.welcomeAsset = void 0, this.videoCourse = void 0, this._ui = new c.WelcomeUI(this), window.localStorage) {

                var n = window.localStorage;
                n.getItem("firstLaunchTime")  ||  n.setItem("firstLaunchTime", new Date(Date.now()).toISOString());
                var i = new HSApp.Util.Storage("hsw.ezhome.plugin.persistence"),
                a = "Last_FeedBack_Time";
                i.get(a)  &&  n.setItem("firstSaveSuccessfullyTime", new Date(new Date(i.get(a)).getTime() - 2592e6).toISOString())
            }
    }
}, {

key: "pause",
value: function() {

    this.isActive = !1
}
}, {

key: "resume",
value: function() {

    this.isActive = !0, this._handleSigninStatusChanged()
}
}, {

key: "showWelcome",
value: function() {

    this.isShowing = !0, this.show()
}
}, {

key: "asyncShowWelcome",
value: (n = (0, r.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return this.isShowing = !0, e.next = 1, this.show();
            case 1:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "showOpenDesign",
value: function() {

    document.querySelector(".welcomecontainer").style.display = "block", this.show(!0)
}
}, {

key: "showWelcomeTemplate",
value: function() {

    document.querySelector(".welcomecontainer").style.display = "block", this.show(!1, !1)
}
}, {

key: "show",
value: (t = (0, r.default)(o.default.mark((function e() {

    var t, n, i, a = this,
    r = arguments;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            t = r.length > 0  &&  void 0  ! ==   r[0]  &&  r[0], n = !(r.length > 1  &&  void 0  ! ==   r[1])  ||  r[1], i = {

                isLogin: !1,
                hasUpdateNotice: this.hasUpdateNotice,
                hasWelcomeAsset: this.hasWelcomeAsset,
                hasVideoCourse: this.hasVideoCourse,
                updateNotice: this.updateNotice,
                welcomeAsset: this.welcomeAsset,
                videoCourse: this.videoCourse,
                onlyShowOpen: t,
                hideNotices: !0,
                hasDesign: n,
                actionOpenMyDesigns: function() {

                    a.showOpenDesign()
                },
            actionLogin: function(e) {

                adskUser.openLoginWindow(), $("body").unbind(adskUser.EVENT_CALLBACK_FUN).bind(adskUser.EVENT_CALLBACK_FUN, (function() {

                    e  &&  "function"  ==  typeof e  &&  e()
                }))
        },
    actionNewDesign: function() {

        var e = HSApp.App.getApp(),
        t = e.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence);
        t  &&  t.execteActionWithCheckSavingStatus((function() {

            var n = document.getElementById("totalOverlay");
            n  &&  (n.style.display = "none"), e.clearAutoSave(), onNewDocument(), t.OpenDesignHandler.emptyUrlPath(), e.userTrackLogger.push("new.Document", {

                description: "点击自由绘制-新建的document",
                performanceCurrentTime: (0, u.performanceDateNow)()
            }, {

            sendNow: !0
        })
}))
},
actionOpenFPCollection: function(e) {

    var t = HSApp.App.getApp().pluginManager.getPlugin("hsw.brand.ezhome.floorplancollection.Plugin");
    t  &&  t.show(e)
},
actionUploadUnderlay: function(e) {

    hsw.plugin.underlayimg ? hsw.plugin.underlayimg.UI.start(!0, e) : logger.error("can't find underlayimg plugin")
},
actionOnClosed: function() {

    a._onFinished()
}
}, adskUser.getUserSessionId()  &&  (i.isLogin = !0), this._ui.render(i);
case 1:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return t.apply(this, arguments)
})
}, {

key: "close",
value: function() {

    this._ui.close(), this._onFinished  &&  this._onFinished()
}
}, {

key: "reopen",
value: function() {

    this.close(), this.showWelcome()
}
}, {

key: "_handleSigninStatusChanged",
value: function() {

    if (this.isActive)
    if (this._isAutoSigninChecked) {

        if (this.isShowing) {

            var e = HSApp.Util.Url.getQueryStrings();
            this.show(!1, "applyToMyHome"   == =  e.actionType)
        }
} else this._isAutoSigninChecked = !0, this.loadDesignOrWelcome()
}
}, {

key: "loadDesignOrWelcome",
value: function() {

    this.defaultActions()
}
}, {

key: "defaultActions",
value: function() {

    var e = this,
    t = HSApp.App.getApp(),
    n = t.appParams.assetId,
    i = HSApp.Util.Url.getQueryStrings();
    if (n) this.getVersionId() ? this._persistencePlugin.openDesign(n, this.getVersionId()) : this._loadDesign(n), this.handleActionType(), ("true"   == =  i.autotest  ||  i.recordingBomTranscriptType  ||  "true"   == =  i.hxrr  ||  "hideWelcome"   == =  i.actionType)  &&  this.disableWalkthrough(), this._onFinished();
    else if (null  !=  i  &&  i.designData)(new d.default).load(null  ==  i ? void 0 : i.designData);
    else if (this.isImportingUnderlay()) {

        var a = this.getUnderlayMaterialURL();
        if (a) {

            var o = this.getUnderlayMaterialType(a);
            this.isCADPresent(o) ? this.importCADUnderlay(a) : this.isImagePresent(o) ? this.importImageUnderlay(a) : (console.info("unsupported parameter found"), this._onFinished())
        } else this._onFinished()
} else {

if ("true"   == =  i.autotest  ||  i.recordingBomTranscriptType  ||  "true"   == =  i.hxrr  ||  "hideWelcome"   == =  i.actionType) return this.disableWalkthrough(), void this._onFinished();
if (this.handleActionType(), "applyToMyHome"   == =  i.actionType) {

    var r = t.pluginManager.getPlugin(HSFPConstants.PluginType.StartUpAction);
    return null  ==  r  ||  r.executeAction("communityInspiration"), this.disableWalkthrough(), void this.show(!1, !0)
}
if (t.canAutoRestore()) MessageBox.create(ResourceManager.getString("popup_confirm_auto_save_msg"), [ResourceManager.getString("popup_confirm_auto_save_cancel"), ResourceManager.getString("popup_confirm_auto_save_ok")], 1, {

    title: ResourceManager.getString("popup_confirm_auto_save_title"),
    disablemask: !0
}).show((function(n) {

0   == =  n ? (e._persistencePlugin.dispatchStartLoadingDesignSignal({

    description: "本地缓存打开设计",
    type: "fromLocalStore"
}), t.autoRestore()) : (t.clearAutoSave(), e.isShowWelcome()  &&  e.showWelcome())
}));
else this.isShowWelcome() ? this.showWelcome() : this._onFinished()
}
}
}, {

key: "handleActionType",
value: function() {

    var e = HSApp.Util.Url.getQueryStrings();
    if (["aiModelerUpload", "applyAIMoodBoard", "aiMoodboardUpload", "specialTopicModel", "aiMaterial"].includes(e.actionType)) {

        var t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.StartUpAction);
        return null  ==  t  ||  t.executeAction(e.actionType, e), this.disableWalkthrough(), void this._onFinished()
    }
}
}, {

key: "getVersionId",
value: function() {

    var e = HSApp.Util.Url.getQueryStrings();
    return e ? e.versionID : void 0
}
}, {

key: "_loadDesign",
value: function(e) {

    hsw.plugin.loadingfeedback  &&  hsw.plugin.loadingfeedback.Handler.designloading(!0, "start");
    var t, n = adskUser.sid ? adskUser.sid : "publicdesign",
    i = !1,
    a = HSFPConstants.DesignVersionType.NormalVersionType,
    o = HSApp.Util.Url.getQueryStrings();
    "publicdesign"   == =  o.designType ? (n = "publicdesign", i = !0) : "eadesign"   == =  o.designType  &&  (n = "eadesign", i = !0), "check"   == =  o.editorMode  &&  (a = HSFPConstants.DesignVersionType.HiddenVersionType), o.subOrderId  &&  (t = o.subOrderId), this._persistencePlugin.OpenDesignHandler.loadDesignData(e, n, i, a, t)
}
}, {

key: "getUnderlayMaterialURL",
value: function() {

    var e = HSApp.App.getApp().appParams.getParam("underlaymaterial").value;
    if (e) {

        try {

            e = decodeURI(e), this.isValidURL(e)  ||  (console.info("unsupported parameter found"), e = void 0)
        } catch (t) {

        console.info("unsupported parameter found"), e = void 0
    }
return e
}
console.info("unsupported parameter found")
}
}, {

key: "isValidURL",
value: function(e) {

    return "https://"   == =  e.substring(0, 8)  ||  "http://"   == =  e.substring(0, 7)
}
}, {

key: "isImportingUnderlay",
value: function() {

    return !!HSApp.App.getApp().appParams.getParam("underlaymaterial")
}
}, {

key: "getUnderlayMaterialType",
value: function(e) {

    return e ? (e.substring(e.lastIndexOf(".") + 1, e.length)  ||  e).toLowerCase() : ""
}
}, {

key: "isCADPresent",
value: function(e) {

    return "dwg"   == =  e
}
}, {

key: "importCADUnderlay",
value: function(e) {

    e ? this.downloadDwg(e).then((function(t) {

        var n = e.substring(e.lastIndexOf("/") + 1, e.length);
        HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.underlayimg.Plugin").importCADUnderlay(t, n  ||  "hardcodename.dwg")
    }), (function(e) {

    var t = "[Plugin Welcome]: underlay failed to download dwg file";
    logger.error("underlay failed to download dwg file: " + e), HSApp.App.getApp().errorLogger.push(t, {

        errorStack: new Error(t),
        description: t,
        errorInfo: {

            info: e,
            path: {

                file: "homestyler-tools-web/web/plugin/welcome/handler.ts",
                functionName: "importCADUnderlay()"
            }
    }
}, {
})
})) : logger.error("underlay no dwg file found")
}
}, {

key: "downloadDwg",
value: function(e) {

    var t = HSApp.Util.Url.getApiSignature(e, "GET");
    return new Promise((function(n, i) {

        var a = new XMLHttpRequest;
        a.withCredentials = !1, a.open("GET", e, !0), a.setRequestHeader("X-Ca-Timestamp", t["X-Ca-Timestamp"]), a.setRequestHeader("X-Ca-Signature", t["X-Ca-Signature"]), a.setRequestHeader("X-Ca-Access-Key", t["X-Ca-Access-Key"]), a.setRequestHeader("x-log-request-id", t["x-log-request-id"]), a.responseType = "arraybuffer", a.onreadystatechange = function() {

            if (4   == =  this.readyState)
            if (200   == =  this.status) {

                var e = new Blob([this.response], {

                    type: "application/octet-binary"
                });
            n(e)
        } else i({

        error: "underlay failed to fetch dwg file"
    })
}, a.send()
}))
}
}, {

key: "isImagePresent",
value: function(e) {

    return "png"   == =  e  ||  "jpg"   == =  e  ||  "jpeg"   == =  e
}
}, {

key: "importImageUnderlay",
value: function(e) {

    e  &&  HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.underlayimg.Plugin").LoadWebImage(e)
}
}, {

key: "disableWalkthrough",
value: function() {

    this._enableWalkthrough = !1
}
}, {

key: "_displayWalkthroughPopup",
value: (e = (0, r.default)(o.default.mark((function e(t, n) {

    var i, a;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (!this.isShowWelcome()  ||  this.isShowing  ||  this.app.canAutoRestore()) {

                e.next = 1;
                break
            }
        return e.next = 1, this.asyncShowWelcome();
        case 1:
        if (t.length) {

            e.next = 2;
            break
        }
    return e.abrupt("return");
    case 2:
    i = t.map((function(e) {

        var t = {

            imgSrc: e.img,
            tip: e.tip,
            title: e.title,
            description: e.description,
            textColor: e.textColor,
            buttonText: e.buttonText,
            bottomText: e.bottomText,
            buttonColor: e.buttonColor,
            buttonTextColor: e.buttonTextColor
        };
    return e.url  &&  Object.assign(t, {

        url: e.url
    }), t
})), a = {

className: "new-user-guide-walkthrough",
imgArr: i,
slideTime: 6e3,
autoSlide: !0,
clickEmptyClose: !1,
enableShowWelcome: this.enableShowWelcome,
closeCallback: function() {

    n  &&  n()
}
}, this._ui.showWalkthrough(a);
case 3:
case "end":
return e.stop()
}
}), e, this)
}))), function(t, n) {

return e.apply(this, arguments)
})
}, {

key: "showWalkthrough",
value: function() {

    var e = this,
    t = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {

        bizSource: "TP",
        bizGroupCode: "TP_STRUCTURE",
        version: "v2",
        closeCallback: null
    };
if (this._enableWalkthrough) {

    var n = new HSApp.Util.Storage(HSFPConstants.PluginType.Welcome),
    i = "has-show-brief-v2-guide",
    o = n.get(i),
    r = t.closeCallback,
    l = (0, a.default)(t, p);
    NWTK.mtop.WalkThrough.getWalkThroughData({

        data: l
    }).then((function(t) {

    var a = t.data;
    if (!(t  &&  t.ret[0].includes("SUCCESS")  &&  a  &&  a.windows)) return Promise.reject(a);
    var l = a.fatigueKey,
    s = a.fatigueType,
    c = a.windows;
    "EACH"   == =  s ? e._displayWalkthroughPopup(c) : "ONCE"   == =  s  &&  o  ! ==   l  &&  e._displayWalkthroughPopup(c, (function() {

        n.set(i, l), r  &&  r(), e.app.appParams.assetId  &&  e.close()
    }))
}))
}
}
}, {

key: "isShowWelcome",
value: function() {

    return this.enableShowWelcome
}
}, {

key: "setShowWelcome",
value: function(e) {

    this.enableShowWelcome = e
}
}, {

key: "_onFinished",
value: function() {

    this.isShowing  &&  (this.isShowing = !1)
}
}, {

key: "checkExistOccupation",
value: function() {

    return NWTK.mtop.beginnerGuide.userProfessionExists().then((function(e) {

        var t;
        if (e  &&  e.ret[0]  &&  e.ret[0].includes("SUCCESS")) return null   == =  (t = e.data)  ||  void 0   == =  t ? void 0 : t.result
    }))
}
}, {

key: "showQuestionnaire",
value: function() {

    var e = this;
    this.checkExistOccupation().then((function(t) {

        t  ||  e._ui.showQuestionnaire()
    }))
}
}]);
var e,
t,
n
}()
}
