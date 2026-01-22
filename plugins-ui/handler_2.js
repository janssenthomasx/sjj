/**
 * Module: Handler
 * Original ID: 941387
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var o = i(n(796219)),
a = i(n(416996)),
r = i(n(751224)),
s = i(n(797560)),
l = i(n(684190)),
c = i(n(999944)),
u = i(n(276033)),
d = i(n(304883)),
p = n(635589);
n(975505);
var h = n(460209),
f = i(n(687877)),
g = i(n(283837)),
m = n(233252),
v = n(622599),
y = i(n(256965)),
b = n(55766),
_ = n(90329),
C = n(392386),
k = n(271814);

function x(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function S(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? x(Object(n), !0).forEach((function(t) {

        (0, s.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : x(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var w = "newUserGuideStartTime";
t.Handler = function() {

    return (0, c.default)((function e() {

        (0, l.default)(this, e), this._context = void 0, this._app = void 0, this.dependencies = [], this.showGuideValue = !1, this.currentStepNum = void 0, this.currentStepOptions = void 0, this.currentStepOptionsNum = void 0, this.setTimeoutHandle = void 0, this._guideWidget = void 0, this.maskCenterDom = void 0, this._signalHook = void 0, this.preIndex = void 0, this.hasUsedUserGuide = !1, this.needToCloseTimer = !1, this.userGuideTimer = void 0, this.hasGotDesign = !1, this.isStarted = !1, this.newUserDesignId = void 0, this.guideOptions = [], this.startComp = void 0, this.endComp = void 0, this.stepsTitle = [], this.signalGuideToLog = void 0, this.disabled = void 0, this._assetId = void 0, this.newGuideHandle = void 0, this._isInCustomGuide = !1, this.signalGuideToLog = new p.HSCore.Util.Signal, this._signalHook = new p.HSCore.Util.SignalHook(this), this.newGuideHandle = new C.NewGuideHandle
    }), [{

        key: "init",
        value: function(e) {

            this._app = e.app, this.dependencies = e.dependencies, this.showGuideValue = !1, this.currentStepNum = 1, this.currentStepOptions = {
            }, this.currentStepOptionsNum = 0, this.setTimeoutHandle = null, this.maskCenterDom = null, this.hasUsedUserGuide = !0, this.preIndex = 0, this.userGuideTimer = void 0, this.isStarted = !1, this.disabled = !1, this.newUserDesignId = "", this.setNeedToCloseTimer(!1), this.handleRenderGuideWidget = this.handleRenderGuideWidget.bind(this), this.removeEventListenerForRenderPanelMouseWheel.bind(this), this.addEventListenerForRenderPanelMouseWheel.bind(this), this.startComp = f.default, this.endComp = g.default, this.stepsTitle = this._getDefaultStepsTitle(), this.getGuideABTest()
    }
}, {

key: "getGuideABTest",
value: function() {

    HSApp.ABManager.register({

        scene: "newUserGuide",
        buckets: ["A", "B"],
        notFetch: "fp"  ! ==   HSApp.Config.TENANT,
        describe: "新手引导",
        default: "A",
        onLoad: function() {
        }
})
}
}, {

key: "resetView",
value: function() {
}
}, {

key: "addEventListenerForRenderPanelMouseWheel",
value: function() {

    var e = document.querySelector(".panel-main");
    e  &&  e.addEventListener("mousewheel", this.stopMouseWheel, !0)
}
}, {

key: "_getDefaultStepsTitle",
value: function() {

    return [{

            title: "".concat(ResourceManager.getString("plugin_guide_header_step_title_1")),
            key: 1
        }, {

        title: "".concat(ResourceManager.getString("plugin_guide_header_step_title_2")),
        key: 2
    }, {

    title: "".concat(ResourceManager.getString("plugin_guide_header_step_title_3")),
    key: 3
}, {

title: "".concat(ResourceManager.getString("plugin_guide_header_step_title_4")),
key: 4
}, {

title: "".concat(ResourceManager.getString("plugin_guide_header_step_title_5")),
key: 5
}].filter((function(e) {

return [1, 2, 4, 5].includes(e.key)
}))
}
}, {

key: "removeEventListenerForRenderPanelMouseWheel",
value: function() {

    var e = document.querySelector(".panel-main");
    e  &&  e.removeEventListener("mousewheel", this.stopMouseWheel, !0)
}
}, {

key: "stopMouseWheel",
value: function(e) {

    return e.stopPropagation(), e.preventDefault(), !1
}
}, {

key: "disableHotkey",
value: function(e) {

    var t = HSApp.App.getApp();
    e.forEach((function(e) {

        t.hotkey.disable(e)
    }))
}
}, {

key: "enableHotKey",
value: function(e) {

    var t = HSApp.App.getApp();
    e.forEach((function(e) {

        t.hotkey.enable(e)
    }))
}
}, {

key: "addStepEvent",
value: function() {

    var e = document.querySelector(".guide-build-block-middle-center");
    if (e) {

        var t = e.className;
        e.className = "".concat(t, " mask-before-render")
    }
var n = document.querySelector(".guideTip");
n  &&  (n.style.opacity = "0")
}
}, {

key: "renderSync",
value: function(e) {

    if (e.requireRemoveClass) {

        var t = document.querySelector(".guide-build-block-middle-center");
        if (t) {

            var n = t.className.replace(" mask-before-render", "");
            t.className = n
        }
    var i = document.querySelector(".guideTip");
    i  &&  (i.style.opacity = "1")
}
this.renderGuide(e)
}
}, {

key: "renderAsync",
value: function(e) {

    var t = this,
    n = e  &&  e.buildBlocks  &&  e.buildBlocks.element;
    n  &&  (0, v.handleQueryDomProcess)(n, e.setTimeoutDelayForBuildBlocks).then((function(n) {

        t.renderSync(e), e.requireAddClass  &&  n  &&  (t.maskCenterDom = n, n.addEventListener("click", t.addStepEvent, !1))
    }))
}
}, {

key: "trackGuideStep",
value: function(e) {

    e  &&  e.stepNum  &&  e.stepAccurateNum  &&  !this._isInCustomGuide  &&  HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.NewUserGuide, "action_new_user_guide_event", {

        number: e.stepAccurateNum,
        step: e.stepNum,
        trackPoint: e.trackPoint  ||  ""
    })
}
}, {

key: "switchUserTrack",
value: function(e, t) {

    1   == =  e ? this.signalGuideToLog.dispatch({

        type: "start",
        guideOption: t[e]
    }) : this.signalGuideToLog.dispatch({

    type: "action",
    guideOption: t[e]
})
}
}, {

key: "updateGuide",
value: function(e, t) {

    var n = this,
    i = this.getIndex();
    if (!(t < i)) {

        var o = this.guideOptions,
        a = o.length;
        this.switchUserTrack(t, o);
        var r = this.getStarted();
        if (this.showGuide()  &&  r  &&  t < a) {

            var s = o[t],
            l = o[t - 1];
            if (t > 0  &&  l) {

                var c = l.getSignal  &&  l.getSignal();
                c  &&  this._signalHook.unlisten(c), l.exitCallback  &&  l.exitCallback(this)
            }
        this.setCurrentStepNum(e), this.setCurrentStepOptions(s), this.setCurrentStepOptionsNum(t), this.trackGuideStep(s), s.isAsync ? this.renderAsync(s) : this.renderSync(s), s.getSignal  &&  this._signalHook.listen(s.getSignal(), (function(e) {

            s.requireAddClass  &&  n.maskCenterDom  &&  n.maskCenterDom.removeEventListener("click", n.addStepEvent, !1), s.signalCallback  &&  s.signalCallback(e)
        })), s.callback  &&  s.callback.bind(this)(), this.setIndex(i + 1)
}
}
}
}, {

key: "firstStepGuide",
value: function(e) {

    this.setShowGuideValue(!0), this.setNeedToCloseTimer(!1), e.stepNum  &&  this.setCurrentStepNum(e.stepNum), this.setCurrentStepOptions(e), this.setCurrentStepOptionsNum(e.stepNum), this.renderGuide(e), e.callback  &&  e.callback(), this.setIndex(1), this.trackGuideStep(e)
}
}, {

key: "exitGuide",
value: function() {

    var e = !(arguments.length > 0  &&  void 0  ! ==   arguments[0])  ||  arguments[0],
    t = this._isInCustomGuide;
    this._app.pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu).enableLeftMenu(), this.removeEventListenerForRenderPanelMouseWheel(), e  &&  this.guideCompleted(), this.setHasUseUserGuide(!0), this.setShowGuideValue(!1), this.setStarted(!1);
    var n = this.getCurrentStepOptionsNum(),
    i = this.guideOptions[n];
    if (i.exitCallback  &&  i.exitCallback(this), clearInterval(this.getUserGuideTimer()), this.setUserGuideTimer(void 0), this.setNeedToCloseTimer(!0), i  &&  i.trackPoint  &&  !this._isInCustomGuide) {

        var o = HSApp.App.getApp().appParams.getParam("coupon"),
        a = HSApp.Config.TENANT;
        o  &&  "ysjj"   == =  o.alias  &&  (a = "ysjj");
        var r = HSApp.Util.EventTrack.instance(),
        s = adskUser.uid;
        r.track(HSApp.Util.EventGroupEnum.NewUserGuide, "exit_step_event", {

            step: i.trackPoint,
            env: a,
            userID: s,
            hasUsedUserGuide: this.hasUsedUserGuide
        })
}
return this.destroyGuideWidget(), e ? this.showEndPopup() : this._isInCustomGuide = !1, S(S({
}, i), {
}, {

isCustomGuide: t
})
}
}, {

key: "copyDesign",
value: (E = (0, r.default)(o.default.mark((function e() {

    var t, n, i, a, r = this,
    s = arguments;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return t = s.length > 0  &&  void 0  ! ==   s[0]  &&  s[0], n = HSApp.PartnerConfig.GUIDE_COPY_DESIGNID, this.setNewUserDesignId(""), this.setHasGotDesign(!1), e.next = 1, HSApp.Util.Request.getDesignsByUser(0, 10, "", void 0, ["61cd47b78148", p.HSCore.Doc.FloorplanMeta.magic]).then((function() {

                var e = "",
                t = "";
                return "ea"   == =  HSApp.Config.VERSION  &&  (t = HSApp.Util.Url.getQueryStrings().env, e = "ea"), {

                    assetId: "".concat(n),
                    copyFromSample: !0,
                    shouldPublishMsg: !0,
                    bizDomain: t,
                    couponPlatform: e,
                    tenant: HSApp.Config.TENANT,
                    withRender: !0
                }
        }));
    case 1:
    if (!(i = e.sent)) {

        e.next = 3;
        break
    }
return e.next = 2, NWTK.mtop.Design.copyDesign({

    data: i
}).then((function(e) {

var n = e.data;
if (e  &&  e.ret[0].includes("SUCCESS")  &&  n  &&  n.id) {

    if (r.setNewUserDesignId(n.id), !t) {

        var i = setInterval((function() {

            if (r.getHasGotDesign()  ||  r.getNeedToCloseTimer()) return clearInterval(r.getUserGuideTimer()), void r.setUserGuideTimer(void 0);
            HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Welcome).reopen()
        }), 300);
    r.setUserGuideTimer(i)
}
return n.id
}
})).catch((function(e) {

var t = "[Plugin Guide]: Copy Design Error";
HSApp.App.getApp().errorLogger.push(t, {

    errorStack: new Error(t),
    description: t,
    errorInfo: {

        info: e,
        path: {

            file: "homestyler-tools-web/web/plugin/guide/handler.ts",
            functionName: "copyDesign()"
        }
}
}, {
})
}));
case 2:
return a = e.sent, e.abrupt("return", a);
case 3:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return E.apply(this, arguments)
})
}, {

key: "resetStarted",
value: function() {

    this.isStarted = !1
}
}, {

key: "setStarted",
value: function(e) {

    this.isStarted = e
}
}, {

key: "getStarted",
value: function() {

    return this.isStarted
}
}, {

key: "getUserGuideTimer",
value: function() {

    return this.userGuideTimer
}
}, {

key: "setUserGuideTimer",
value: function(e) {

    this.userGuideTimer = e
}
}, {

key: "getNeedToCloseTimer",
value: function() {

    return this.needToCloseTimer
}
}, {

key: "setNeedToCloseTimer",
value: function(e) {

    this.needToCloseTimer = e
}
}, {

key: "setIndex",
value: function(e) {

    this.preIndex = e
}
}, {

key: "getIndex",
value: function() {

    return this.preIndex
}
}, {

key: "resetIndex",
value: function() {

    this.preIndex = 0
}
}, {

key: "setShowGuideValue",
value: function(e) {

    this.showGuideValue = e
}
}, {

key: "getShowGuideValue",
value: function() {

    return this.showGuideValue
}
}, {

key: "setCurrentStepNum",
value: function(e) {

    this.currentStepNum = e
}
}, {

key: "getCurrentStepNum",
value: function() {

    return this.currentStepNum
}
}, {

key: "setCurrentStepOptions",
value: function(e) {

    this.currentStepOptions = e
}
}, {

key: "getCurrentStepOptions",
value: function() {

    return this.currentStepOptions
}
}, {

key: "setCurrentStepOptionsNum",
value: function(e) {

    this.currentStepOptionsNum = e
}
}, {

key: "getCurrentStepOptionsNum",
value: function() {

    return this.currentStepOptionsNum
}
}, {

key: "setHasGotDesign",
value: function(e) {

    this.hasGotDesign = e
}
}, {

key: "getHasGotDesign",
value: function() {

    return this.hasGotDesign
}
}, {

key: "setHasUseUserGuide",
value: function(e) {

    this.hasUsedUserGuide = e
}
}, {

key: "getHasUseUserGuide",
value: function() {

    return this.hasUsedUserGuide
}
}, {

key: "getNewUserDesignId",
value: function() {

    return this.newUserDesignId
}
}, {

key: "setNewUserDesignId",
value: function(e) {

    this.newUserDesignId = e
}
}, {

key: "showGuide",
value: function() {

    return this.showGuideValue
}
}, {

key: "unmountGuideTip",
value: function() {

    (0, k.unmountTip)()
}
}, {

key: "handleRenderGuideWidget",
value: function(e) {

    document.querySelector(".guideSystem")  &&  (this._guideWidget = u.default.render(d.default.createElement(h.Guide, {

        stepOptions: e,
        stepsTitle: this.stepsTitle,
        signalGuideToLog: this.signalGuideToLog
    }), document.querySelector(".guideSystem")))
}
}, {

key: "destroyGuideWidget",
value: function() {

    try {

        var e = document.querySelector(".guideSystem");
        u.default.unmountComponentAtNode(e), this.resetElement()
    } catch (e) {
}
}
}, {

key: "resetElement",
value: function() {

    if (HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.Render) {

        var e = document.querySelector(".headermask"),
        t = document.querySelector(".render-submit-button"),
        n = document.querySelector("#page-header"),
        i = document.querySelector(".render-panel-tab .ant-tabs-content");
        e.style.display = "none", t  &&  (t.style.pointerEvents = "auto"), n.style.display = "none", i  &&  (i.style.height = "calc(100vh - 90px)")
    }
var o = document.querySelector(".entry-container-mask"),
a = document.querySelector(".orbitview"),
r = document.querySelector(".firstperson"),
s = document.querySelector(".feedbackEntry");
o  &&  (o.style.display = "none"), null  ==  a  ||  a.setAttribute("style", ""), null  ==  r  ||  r.setAttribute("style", ""), s  &&  (s.style.pointerEvents = "auto");
var l = document.querySelector(".multilayer-tooltip");
l  &&  (l.style.display = "block"), document.querySelector("html").style.pointerEvents = "auto"
}
}, {

key: "renderGuide",
value: function(e) {

    if (this._app.pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu).disableLeftMenu(), e  &&  e.trackPoint  &&  !this._isInCustomGuide) {

        var t = HSApp.Config.TENANT,
        n = adskUser.uid;
        HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.NewUserGuide, "current_step_event", {

            userID: n,
            step: e.trackPoint,
            env: t,
            hasUsedUserGuide: this.getHasUseUserGuide()
        })
}
this.handleRenderGuideWidget(e)
}
}, {

key: "guideCompleted",
value: (P = (0, r.default)(o.default.mark((function e() {

    var t;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            "fp"  ! ==   HSApp.Config.TENANT  ||  this._isInCustomGuide ? (NWTK.mtop.User.finishGuide({

                data: {

                    whetherFinish: !0
                }
        }).catch((function(e) {

        console.error(e)
    })), NWTK.mtop.User.userCount({

    data: {

        tenant: "ezhome"
    }
}).catch((function(e) {

console.error(e)
}))) : (t = "".concat(HSApp.PartnerConfig.PASSPORT_SERVER, "/api/rest/v1.0/user/guide?userId=").concat(adskUser.sid), NWTK.ajax.post(t, {
}, {
}).catch((function(e) {

console.error(e)
})));
case 1:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return P.apply(this, arguments)
})
}, {

key: "startGuideFirstStep",
value: function() {

    this.closePopup();
    var e = HSApp.Util.Url.getQueryStrings(),
    t = e.hasAssetId ? this.guideOptions[2] : this.guideOptions[1];
    if (this.firstStepGuide(t), !e.hasAssetId) {

        var n = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Welcome);
        n  &&  n.showWelcome(), document.querySelector(".welcomecontainer").style.display = "block"
    }
var i = document.querySelector(".multilayer-tooltip");
if (i  &&  (i.style.display = "none"), this.setStarted(!0), e.hasAssetId ? this.updateGuide(2, 2) : this.updateGuide(1, 1), "fp"   == =  HSApp.Config.TENANT  &&  HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.Default  &&  (e.hasAssetId  ||  this.copyDesign()), !this._isInCustomGuide) {

    var o = HSApp.Util.EventTrack.instance(),
    a = adskUser.uid;
    o.track(HSApp.Util.EventGroupEnum.NewUserGuide, "start_new_user_guide_event", {

        userID: a
    })
}
}
}, {

key: "renderPopup",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "start",
    t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1],
    n = null;
    if (this.guideOptions.length  <=  0  &&  (this.guideOptions = y.default.call(this)), "global"   == =  e) n = d.default.createElement(m.GlobalBeginner, {

        onCloseHandler: this.closePopup.bind(this),
        size: t ? "mini" : "full"
    }), u.default.render(n, document.querySelector(".popupcontainer"));
else {

    if ("end"   == =  e) this._isInCustomGuide ? (n = d.default.createElement(this.endComp, {

        exitGuide: this.closePopup.bind(this)
    }), this._isInCustomGuide = !1) : "fp"   == =  HSApp.Config.TENANT ? (0, _.showUserGuideFinishPopup)() : n = d.default.createElement(this.endComp, {

    exitGuide: this.closePopup.bind(this)
});
else n = d.default.createElement(this.startComp, {

    exitGuide: this.closePopup.bind(this),
    showGuide: this.startGuideFirstStep.bind(this)
});
if (!n) return void(this._isInCustomGuide = !1);
var i = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.CommonUI),
o = {

    width: 900,
    height: 600
};
"ezhome"   == =  HSApp.Config.TENANT  &&  "end"   == =  e  &&  (o = {

    width: 500,
    height: 550
});
var a = i.createPopupwindow(S({

    windowname: "beginner-steps-dialog",
    title: "Getting Started",
    maskClosable: !0,
    contents: n
}, o));
u.default.render(a, document.querySelector(".popupcontainer"))
}
}
}, {

key: "showStartPopup",
value: function() {

    this.disableGuide()  ||  this.renderPopup("global")
}
}, {

key: "showEndPopup",
value: (M = (0, r.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if ("fp"  ! ==   HSApp.Config.TENANT  ||  this._isInCustomGuide) {

                e.next = 2;
                break
            }
        return e.next = 1, this.beginnerQueryGlobalStep3();
        case 1:
        e.sent ? this.renderPopup("end") : this.renderPopup("global", !0), e.next = 3;
        break;
        case 2:
        this.renderPopup("end");
        case 3:
        case "end":
        return e.stop()
    }
}), e, this)
}))), function() {

return M.apply(this, arguments)
})
}, {

key: "startGuide",
value: (T = (0, r.default)(o.default.mark((function e() {

    var t, n, i, a, r, s, l, c, u, d = arguments;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (t = d.length > 0  &&  void 0  ! ==   d[0] ? d[0] : {
            }, !this.disableGuide()) {

            e.next = 1;
            break
        }
    return e.abrupt("return");
    case 1:
    if (n = t.getOptions, i = void 0   == =  n ? y.default : n, a = t.startComp, r = void 0   == =  a ? f.default : a, s = t.endComp, l = void 0   == =  s ? g.default : s, c = t.stepsTitle, u = void 0   == =  c ? this._getDefaultStepsTitle() : c, r  &&  (this.startComp = r), l  &&  (this.endComp = l), this.guideOptions = i.call(this), u  &&  (this.stepsTitle = u), "fp"  ! ==   HSApp.Config.TENANT) {

        e.next = 3;
        break
    }
return e.next = 2, this.beginnerQueryGlobal();
case 2:
e.sent  &&  this.renderPopup("global"), e.next = 4;
break;
case 3:
this.renderPopup("start");
case 4:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return T.apply(this, arguments)
})
}, {

key: "startCustomGuide",
value: (x = (0, r.default)(o.default.mark((function e() {

    var t, n, i, a, r, s = arguments;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (t = s.length > 0  &&  void 0  ! ==   s[0] ? s[0] : {
            }, !this.disableGuide()) {

            e.next = 1;
            break
        }
    return e.abrupt("return");
    case 1:
    n = t.getOptions, i = t.startComp, a = t.endComp, r = t.stepsTitle, i  &&  (this.startComp = i), a  &&  (this.endComp = a), this.guideOptions = n.call(this), r  &&  (this.stepsTitle = r), this._isInCustomGuide = !0, this.renderPopup("start");
    case 2:
    case "end":
    return e.stop()
}
}), e, this)
}))), function() {

return x.apply(this, arguments)
})
}, {

key: "isInCustomGuide",
get: function() {

    return this._isInCustomGuide
}
}, {

key: "toggleWelcomePanel",
value: function(e) {

    var t = document.querySelector(".welcomecontainer");
    t  &&  (t.style.display = e ? "block" : "none")
}
}, {

key: "closePopup",
value: function() {

    try {

        var e = document.querySelector(".popupcontainer");
        u.default.unmountComponentAtNode(e), this.toggleWelcomePanel(!0), this.setShowGuideValue(!1), this.setStarted(!1), this.signalGuideToLog.dispatch({

            type: "end"
        })
} catch (e) {
}
}
}, {

key: "beginnerQuery",
value: (s = (0, r.default)(o.default.mark((function e() {

    var t, n, i, r, s, l;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, Promise.all([HSApp.Util.Request.getDesignUserCount(), HSApp.Util.Request.getDesignsByUser(0, 8, "", void 0, [p.HSCore.Doc.FloorplanMeta.magic]), NWTK.mtop.beginnerGuide.query({

                    data: {

                        scene: "newUserGuide",
                        fromType: "tool"
                    }
            })]);
    case 1:
    return n = e.sent, i = (0, a.default)(n, 3), r = i[0], s = i[1], l = i[2], e.abrupt("return", r  &&  !(null  !=  r  &&  r.newGuideFinished)  &&  s  &&  (null  ==  l  ||  null   == =  (t = l.data)  ||  void 0   == =  t  ||  null   == =  (t = t.data)  ||  void 0   == =  t ? void 0 : t[0]));
    case 2:
    case "end":
    return e.stop()
}
}), e)
}))), function() {

return s.apply(this, arguments)
})
}, {

key: "beginnerQueryGlobal",
value: (i = (0, r.default)(o.default.mark((function e() {

    var t, n, i, a, r, s, l, c, u, d;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, NWTK.mtop.beginnerGuide.query({

                data: {

                    scene: "newUserGuide",
                    fromType: "tool"
                }
        });
    case 1:
    if (i = e.sent, "newUserGuide"  ! ==   (null  ==  (a = null  ==  i  ||  null   == =  (t = i.data)  ||  void 0   == =  t  ||  null   == =  (t = t.data)  ||  void 0   == =  t ? void 0 : t[0])  ||  null   == =  (n = a.resourceRule)  ||  void 0   == =  n ? void 0 : n.subScene)) {

        e.next = 6;
        break
    }
if (s = new HSApp.Util.Storage(HSFPConstants.PluginType.Guide), !((l = s.get(w))  &&  Date.now() - Number(l) < 864e5)) {

    e.next = 2;
    break
}
return e.abrupt("return", !1);
case 2:
s.set(w, Date.now().toString());
case 3:
if (null  ==  a  ||  null   == =  (r = a.resourceContent)  ||  void 0   == =  r  ||  !r.newUserGuideRecords) {

    e.next = 5;
    break
}
if (!((c = JSON.parse(a.resourceContent.newUserGuideRecords))  &&  c.length > 0)) {

    e.next = 4;
    break
}
return u = !1, d = c.every((function(e) {

    return !!u  ||  ("NewUserGift"   == =  e.process ? (u = !0, !0) : 1   == =  e.finishStatus)
})), e.abrupt("return", !d);
case 4:
return e.abrupt("return", !1);
case 5:
return e.abrupt("return", !0);
case 6:
return e.abrupt("return", !1);
case 7:
case "end":
return e.stop()
}
}), e)
}))), function() {

return i.apply(this, arguments)
})
}, {

key: "beginnerQueryGlobalStep3",
value: (n = (0, r.default)(o.default.mark((function e() {

    var t, n, i, a, r, s, l, c;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, NWTK.mtop.beginnerGuide.query({

                data: {

                    scene: "newUserGuide",
                    fromType: "tool"
                }
        });
    case 1:
    if (i = e.sent, "newUserGuide"  ! ==   (null  ==  (a = null  ==  i  ||  null   == =  (t = i.data)  ||  void 0   == =  t  ||  null   == =  (t = t.data)  ||  void 0   == =  t ? void 0 : t[0])  ||  null   == =  (n = a.resourceRule)  ||  void 0   == =  n ? void 0 : n.subScene)) {

        e.next = 4;
        break
    }
if (null  ==  a  ||  null   == =  (r = a.resourceContent)  ||  void 0   == =  r  ||  !r.newUserGuideRecords) {

    e.next = 3;
    break
}
if (!((s = JSON.parse(a.resourceContent.newUserGuideRecords))  &&  s.length > 0)) {

    e.next = 2;
    break
}
return c = 1   == =  (null   == =  (l = s.find((function(e) {

    return "NewUserGift"   == =  e.process
})))  ||  void 0   == =  l ? void 0 : l.finishStatus), e.abrupt("return", c);
case 2:
return e.abrupt("return", !1);
case 3:
case 4:
return e.abrupt("return", !0);
case 5:
case "end":
return e.stop()
}
}), e)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "restartNewGuide",
value: (t = (0, r.default)(o.default.mark((function e() {

    var t, n, i, a = this;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = this._app.pluginManager.getPlugin("hsw.brand.ezhome.firstlogin.Plugin"), e.next = 1, null   == =  (t = n.getUserIdentity)  ||  void 0   == =  t ? void 0 : t.call(n);
            case 1:
            this.newGuideHandle.startGuide(), i = function() {

                var e = (0, r.default)(o.default.mark((function e(t) {

                    var n, r;
                    return o.default.wrap((function(e) {

                        for (;;) switch (e.prev = e.next) {

                            case 0:
                            if (a.signalGuideToLog.dispatch(S(S({
                            }, t.data), {
                        }, {

                        guideType: "tip"
                    })), "end"  ! ==   t.data.type) {

                    e.next = 2;
                    break
                }
            return e.next = 1, a.guideCompleted();
            case 1:
            a.showEndPopup();
            case 2:
            "skip"   == =  t.data.type  &&  ((n = {
            }).guide = "", n.hasAssetId = "", n.guidetype = "", r = HSApp.Util.Url.replaceParamsInUrl(n), HSApp.Util.Url.addWindowHistoryState("newdesign", "", r), (0, k.createTip)(ResourceManager.getString("plugin_guide_skip_tip_info"))), "end"  ! ==   t.data.type  &&  "skip"  ! ==   t.data.type  ||  a.newGuideHandle.signalStepChange.unlisten(i);
        case 3:
        case "end":
        return e.stop()
    }
}), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}(), this.newGuideHandle.signalStepChange.listen(i);
case 2:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return t.apply(this, arguments)
})
}, {

key: "restartGuide",
value: function() {

    if (!this.disableGuide()) {

        this.guideOptions.length  <=  0  &&  (this.guideOptions = y.default.call(this));
        var e = HSApp.Util.Url.getQueryStrings();
        if ("restart"   == =  e.guide  &&  (this.stepsTitle = this._getDefaultStepsTitle(), localStorage.designCount = 0, this.toggleWelcomePanel(!1), "tip"   == =  e.guidetype ? this.restartNewGuide() : this.startGuideFirstStep(), !this._isInCustomGuide)) {

            var t = HSApp.Util.EventTrack.instance(),
            n = adskUser.uid;
            t.track(HSApp.Util.EventGroupEnum.Pageheader, "newguide_restart_new_user_guide_event", {

                userID: "".concat(n)
            })
    }
}
}
}, {

key: "isNewbie",
value: (e = (0, r.default)(o.default.mark((function e() {

    var t, n, i, a;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if ("ea"  ! ==   HSApp.Config.VERSION) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        if (t = HSApp.Util.Url, n = t.getQueryStrings(), !HSApp.Config.isCabinet  &&  "restart"  ! ==   n.guide  &&  !(0, b.isHXRR)()) {

            e.next = 2;
            break
        }
    return e.abrupt("return");
    case 2:
    return this.toggleWelcomePanel(!1), e.next = 3, this["beginnerQuery".concat("fp"   == =  HSApp.Config.TENANT ? "Global" : "")]();
    case 3:
    e.sent  &&  ["fp", "ezhome"].includes(HSApp.Config.TENANT) ? (this.toggleWelcomePanel(!1), this.setHasUseUserGuide(!1), this.showStartPopup(), "ezhome"   == =  HSApp.Config.TENANT  &&  ((i = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.TeachingAbility)).closeRemind(), i.closeModel())) : (a = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Welcome), "ezhome"   == =  HSApp.Config.TENANT  &&  a.showQuestionnaire(), this.toggleWelcomePanel(!0), a.showWalkthrough());
    case 4:
    case "end":
    return e.stop()
}
}), e, this)
}))), function() {

return e.apply(this, arguments)
})
}, {

key: "setDisableGuide",
value: function(e) {

    this.disabled = e
}
}, {

key: "disableGuide",
value: function() {

    var e = HSApp.Util.Url.getQueryStrings();
    return this.disabled  ||  ["importImg", "applyToMyHome"].includes(null  ==  e ? void 0 : e.actionType)
}
}, {

key: "exitRenderAndNewDoc",
value: function() {

    var e = HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.render.Plugin");
    e  &&  e.exitRenderEnvironment();
    var t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar),
    n = null  ==  t ? void 0 : t.getItem("toolBar_file/toolBar_new");
    n  &&  n.click()
}
}]);
var e,
t,
n,
i,
s,
x,
T,
M,
P,
E
}()
}
