/**
 * Module: module_489477
 * Original ID: 489477
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(796219)),
a = i(n(751224)),
r = n(635589),
s = i(n(41192)),
l = n(134421),
c = "key_env_show_product",
u = {

    signinPlugin: void 0,
    signalLoginCompleted: new r.HSCore.Util.Signal,
    signalCheckPermissionsCompleted: new r.HSCore.Util.Signal,
    signalWhiteLabelSetting: new r.HSCore.Util.Signal,
    signalSparkpicPermissionCompleted: new r.HSCore.Util.Signal,
    signalRenderGradeSetting: new r.HSCore.Util.Signal,
    signalUserRightsCompleted: new r.HSCore.Util.Signal,
    signalUserMemberShipCompleted: new r.HSCore.Util.Signal,
    logger: log.logger("partner.ezhome.user"),
    miniLoginEmbedder: new window.MiniLoginEmbedder,
    loginPopupDom: null,
    messageDebounce: !1,
    eaSessionRefreshTimer: null,
    queryStrings: HSApp.Util.Url.getQueryStrings(),
    refreshPage: !1,
    init: function(e) {

        var t = this;
        e.signals.signalSubmitClicked.listen(d),
        e.signals.signalSignoutClicked.listen(d),
        e.signals.signalSigninSucceeded.listen(h),
        e.signals.signalSigninShown.listen(u.signInClickListener, this),
        e.signals.signalSignoutSucceeded.listen(u.signOutSucceeded.bind(this)),
        this.signinPlugin = e,
        this.refreshPage = !0,
        this.initEzhomeUser();
        var n = window.addEventListener ? "addEventListener" : "attachEvent";
        (0, window[n])("attachEvent"   == =  n ? "onmessage" : "message", this.messageListener.bind(this), !1),
        this.miniLoginEmbedder.addEvent("onMessage", (function(e) {

            t.messageListener(e)
        })),
    this.signalCheckPermissionsCompleted.listen(this.setRegionSetting, this)
},
messageListener: function(e) {

    var t = this;
    return (0, a.default)(o.default.mark((function n() {

        var i, a;
        return o.default.wrap((function(n) {

            for (;;) switch (n.prev = n.next) {

                case 0:
                if (i = "ea"   == =  HSApp.Config.VERSION ? Object.keys(HSApp.Config.PLATFORM_LOGIN_URL) : [], e.data  &&  e.data.type  &&  "mpmw-saas"   == =  e.data.type  &&  (e.data.type = "".concat(t.queryStrings.env, "_mpmwsaas")), !(e.action  &&  ("hasLoginResult"   == =  e.action  ||  "loginResult"   == =  e.action)  ||  "ea"   == =  HSApp.Config.VERSION  &&  e.data  &&  i.includes(e.data.type)  &&  "loginSuccess"   == =  e.data.status  ||  "fp"   == =  HSApp.Config.TENANT  &&  e.data  &&  "logInSuccess"   == =  e.data.eType)) {

                    n.next = 6;
                    break
                }
            return n.prev = 1, n.next = 2, t.getUserRegisterSource();
            case 2:
            n.next = 4;
            break;
            case 3:
            n.prev = 3, a = n.catch(1), console.error(a);
            case 4:
            if (!(e.data  &&  e.data.refresh  ||  t.refreshPage)) {

                n.next = 5;
                break
            }
        return t.refreshPage = !1, window.self   == =  window.top ? window.location.reload(window.location.href) : window.parent.location.reload(window.parent.location.href), n.abrupt("return");
        case 5:
        t.loginWindowSuccessedRefeshUserInfo();
        case 6:
        case "end":
        return n.stop()
    }
}), n, null, [
[1, 3]
])
})))()
},
setRegionSetting: function() {

    "ea"   == =  HSApp.Config.VERSION  &&  r.HSCore.Geometry.GeometryManager.setGlobalSetting  &&  r.HSCore.Geometry.GeometryManager.setGlobalSetting("fgiFaceByRegion", !0)
},
loginWindowSuccessedRefeshUserInfo: function() {

    var e = this,
    t = NWTK.mtop.User.checkUserLoginStatus();
    if ("fp"   == =  HSApp.Config.TENANT) {

        var n = "".concat(HSApp.PartnerConfig.PASSPORT_SERVER, "v1.0/base");
        t = NWTK.ajax.get(n, {

            xhrFields: {

                withCredentials: !0
            }
    })
}
t.then((function(t) {

    t  &&  t.ret  &&  t.ret[0].includes("SUCCESS")  &&  t.data  ||  t  &&  t.status  &&  0   == =  t.status.code ? (e.checkLicenceStatus(), e.ezhomeLogin(t.data, !0), e.signinPlugin.closewindow(), e.loginPopupDom  &&  (ReactDOM.unmountComponentAtNode(document.getElementById("login-panel-container")), e.loginPopupDom = null), "ea"   == =  HSApp.Config.VERSION  &&  "ihomeDecoration"  ! ==   e.queryStrings.env  ||  "fp"   == =  HSApp.Config.TENANT  ||  e.messageDebounce  ||  (e.setUserLoginSuccessInfo(), e.refreshAliXiaomiToken(), e.messageDebounce = !0)) : (adskUser.openLoginWindow(!0), e.signalLoginCompleted.dispatch({

        isLogin: !1
    }))
}), (function(t) {

e.loginPopupDom  &&  (ReactDOM.unmountComponentAtNode(document.getElementById("login-panel-container")), e.loginPopupDom = null), adskUser.openLoginWindow(), e.signalLoginCompleted.dispatch({

    isLogin: !1
}), e.logger.error(t);
var n = "[Plugin Firstlogin]: check login base api failed";
HSApp.App.getApp().errorLogger.push(n, {

    errorStack: new Error(n),
    description: n,
    errorInfo: {

        info: t,
        path: {

            file: "homestyler-tools-web/web/plugin/firstlogin/ezhomeuser.js",
            functionName: "loginWindowSuccessedRefeshUserInfo()"
        }
}
})
}))
},
autoCheckLoginStatus: function() {

    var e = this,
    t = NWTK.mtop.User.checkUserLoginStatus();
    if ("fp"   == =  HSApp.Config.TENANT) {

        var n = "".concat(HSApp.PartnerConfig.PASSPORT_SERVER, "v1.0/base");
        t = NWTK.ajax.get(n, {

            xhrFields: {

                withCredentials: !0
            }
    })
}
return t.then((function(t) {

    t  &&  t.ret  &&  t.ret[0].includes("SUCCESS")  &&  t.data  ||  t  &&  t.status  &&  0   == =  t.status.code ? (e.checkLicenceStatus(), e.ezhomeLogin(t.data), "ea"   == =  HSApp.Config.VERSION  &&  "ihomeDecoration"  ! ==   e.queryStrings.env  ||  "fp"   == =  HSApp.Config.TENANT  ||  e.setUserLoginSuccessInfo(), e.refreshPage = !1) : (adskUser.openLoginWindow(!0), e.signalLoginCompleted.dispatch({

        isLogin: !1
    }))
}), (function(t) {

adskUser.openLoginWindow(!0), e.signalLoginCompleted.dispatch({

    isLogin: !1
}), e.logger.error(t);
var n = "[Plugin Firstlogin]: auto check login base api status failed";
HSApp.App.getApp().errorLogger.push(n, {

    errorStack: new Error(n),
    description: n,
    errorInfo: {

        info: t,
        path: {

            file: "homestyler-tools-web/web/plugin/firstlogin/ezhomeuser.js",
            functionName: "autoCheckLoginStatus()"
        }
}
})
}))
},
ezhomeLogin: function(e, t) {

    var n = this;
    if (adskUser.cleanUserData(), adskUser.sid = e.accessToken, "fp"   == =  HSApp.Config.TENANT) {

        var i = e.firstName,
        r = e.lastName,
        s = e.email;
        adskUser.name = i  ||  r ? "".concat(i  ||  "", " ").concat(r  ||  "") : s  ||  "",
        adskUser.memberId = e.umsId,
        adskUser.enterpriseId = e.teamId  ||  "",
        adskUser.agentId = e.agentId  ||  ""
    } else adskUser.name = e.nickName  ||  e.userName,
adskUser.memberId = e.memberId,
adskUser.employeeId = e.employeeId,
adskUser.enterpriseId = e.enterpriseId;
if (adskUser.email = e.email ? e.email : "", adskUser.photo = e.avatar, adskUser.guid = adskUser.uid = e.umsId, adskUser.partnerToken = e.accessToken, adskUser.utype = e.memberType, adskUser.site = e.site, adskUser.setUserSessionId(adskUser.sid), adskUser.setUserId(adskUser.uid), this.initNewFeatureWhiteList(adskUser.uid), "fp"   == =  HSApp.Config.TENANT) {

    var c = new HSApp.Util.Storage(HSFPConstants.PluginType.UserSetting),
    u = c.get("user-setting-camera-rotation");
    u  &&  this.initUserCameraRotation(u, c),
    adskUser.loginSuccess(t)
} else this.getUserDetailInfo().then(function() {

var e = (0, a.default)(o.default.mark((function e(t) {

    var n, i, a;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, NWTK.mtop.TeachingAbility.queryRemindNewUser().catch((function() {
            }));
        case 1:
        if (i = e.sent, a = i.data, i  &&  null  !=  i  &&  null  ! ==   (n = i.ret)  &&  void 0  ! ==   n  &&  null  ! ==   (n = n[0])  &&  void 0  ! ==   n  &&  n.includes("SUCCESS")  &&  a) {

            e.next = 2;
            break
        }
    return e.abrupt("return", t);
    case 2:
    return adskUser.isNewUser = a.result, e.abrupt("return", t);
    case 3:
    case "end":
    return e.stop()
}
}), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}()).then((function(e) {

try {

    var i = e.customizedData.base  &&  (e.customizedData.base.mobilePhone  ||  e.customizedData.base.mobileNumber),
    o = e.customizedData.designer  &&  e.customizedData.designer.typeCode,
    a = e.customizedData.setting;
    i  &&  (adskUser.mobilePhone = i), o  &&  (adskUser.userType = o), adskUser.email = e.email ? e.email : "", a  &&  (n.initUserCameraRotation(a), n.initConcealedWorkSetting(a), n.initRenderSetting(a))
} catch (e) {
}
adskUser.loginSuccess(t)
})).catch((function() {

adskUser.loginSuccess(t)
}));
var d = [];
"fp"   == =  HSApp.Config.TENANT  &&  d.push(this.getMemberInfo()),
d.push(this.getUserBenefitsV2().then((function() {

    var e;
    if (null  ! ==   (e = adskUser.benefits.whiteLabel)  &&  void 0  ! ==   e  &&  e.useful) {

        var t = new l.WhiteLabelHandler;
        return t.getWhiteLabelSetting().then((function(e) {

            n.whiteLabelSetting = e, t.setWhiteLabel(e), n.signalWhiteLabelSetting.dispatch(e)
        }))
}
n.signalWhiteLabelSetting.dispatch(void 0)
})), this.getUserPermissions()),
Promise.all(d).then((function() {

    n.signalSparkpicPermissionCompleted.dispatch({

        hasChecked: !0
    }), n.signalCheckPermissionsCompleted.dispatch({

    hasChecked: !0
})
})).catch((function(e) {

n.signalSparkpicPermissionCompleted.dispatch({

    hasChecked: !1
}), n.signalCheckPermissionsCompleted.dispatch({

hasChecked: !1
})
})),
this.getOriginalPermissions(),
this.getUserCustomImageList(),
this.initProductInfo(),
this.getUserRenderImageTypeNumsByDay(),
"ea"   == =  HSApp.Config.VERSION  &&  this.refreshEASession(),
this.signalLoginCompleted.dispatch({

    isLogin: !0
}),
this.logger.debug("user login success!")
},
getUserRegisterSource: function() {

    var e,
    t = {

        source: "Tool",
        refer: null   == =  (e = (document.referrer  ||  window.location.href).split("?"))  ||  void 0   == =  e ? void 0 : e[0]
    };
return NWTK.mtop.User.getUserRegisterSource({

    data: t
}).then((function(e) {
}))
},
checkLicenceStatus: function() {

    "ea"   == =  HSApp.Config.VERSION  &&  NWTK.mtop.User.checkUserLicenceStatus().then((function(e) {

        e  &&  e.ret  &&  e.ret[0].includes("SUCCESS")  &&  e.data  &&  e.data.result  ||  (window.self   == =  window.top ? window.location.href = HSApp.Config.TOOL_LICENSE_FAILURE : window.parent.location.href = HSApp.Config.TOOL_LICENSE_FAILURE)
    })).catch((function() {

    window.self   == =  window.top ? window.location.href = HSApp.Config.TOOL_LICENSE_FAILURE : window.parent.location.href = HSApp.Config.TOOL_LICENSE_FAILURE
}))
},
initUserCameraRotation: function(e) {

    var t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.UserSetting);
    if (t) {

        var n = e.default3DView,
        i = e.firstPersonCameraRotationType,
        o = e.mouseLeftAndRightButtonSetting,
        a = !1,
        r = !1,
        s = !1;
        n  &&  (adskUser.customizedSetting.default3DView = n, a = !0),
        0  ! ==   i  &&  1  ! ==   i  ||  (adskUser.customizedSetting.firstPersonCameraRotationType = i, r = !0),
        0  ! ==   o  &&  1  ! ==   o  ||  (adskUser.customizedSetting.mouseLeftAndRightButtonSetting = o, s = !0);
        var l = {

            default3DView: a,
            firstPersonCameraRotationType: r,
            mouseLeftAndRightButtonSetting: s
        };
    t.initSettingStatus(l)
}
},
initConcealedWorkSetting: function(e) {

    var t = e.concealedWorkDimensionType;
    0  ! ==   t  &&  1  ! ==   t  ||  (adskUser.customizedSetting.concealedWorkDimensionType = t)
},
initRenderSetting: function(e) {

    var t = e.renderAppNotify;
    0  ! ==   t  &&  1  ! ==   t  ||  (adskUser.customizedSetting.renderAppNotify = t)
},
initProductInfo: function() {

    var e = new HSApp.Util.Storage(HSFPConstants.PluginType.UserSetting),
    t = e.get(c);
    "disable"  ! ==   t  &&  "enable"  ! ==   t  &&  e.set(c, "enable"),
    appSettingsUtil.showProductInfo = !0
},
getUserRenderImageTypeNumsByDay: function() {

    adskUser.signalGetRenderImageTypeNums.dispatch()
},
setUserLoginSuccessInfo: function() {

    NWTK.mtop.User.loginSuccessInfo().then((function(e) {
    }))
},
refreshAliXiaomiToken: function() {

    HSApp.App.getApp().appParams.isPreProdEnv  &&  HSApp.App.getApp().pluginManager.getPlugin("hsw.brand.ezhome.feedback.Plugin").initAliXiaomi()
},
refreshEASession: function() {

    var e = this;
    this.eaSessionRefreshTimer  &&  window.clearTimeout(this.eaSessionRefreshTimer),
    NWTK.mtop.User.checkUserLoginStatus().then((function(t) {

        var n = 6e4;
        t  &&  t.status  &&  0   == =  t.status.code  &&  (n = 9e5), e.eaSessionRefreshTimer = window.setTimeout(e.refreshEASession.bind(e), n)
    }), (function(t) {

    adskUser.openLoginWindow(), e.logger.error(t);
    var n = "[Plugin Firstlogin]: refresh EA Session error";
    HSApp.App.getApp().errorLogger.push(n, {

        errorStack: new Error(n),
        description: n,
        errorInfo: {

            info: t,
            path: {

                file: "homestyler-tools-web/web/plugin/firstlogin/ezhomeuser.js",
                functionName: "refreshEASession()"
            }
    }
})
}))
},
initNewFeatureWhiteList: function(e) {

    fetch("https://3d-resource.oss-cn-beijing.aliyuncs.com/renderconfig/".concat("prod-cn", ".json")).then((function(e) {

        return e.json()
    })).then((function(t) {

    var n = 10 * t.whitelistpercentage;
    parseInt(e.charAt(e.search(/\d/))) % 10 < n  &&  (adskUser.useNewFeature = !0)
})).catch((function(e) {

console.error(e);
var t = "[Plugin Firstlogin]: init New Feature WhiteList error";
HSApp.App.getApp().errorLogger.push(t, {

    errorStack: new Error(t),
    description: t,
    errorInfo: {

        info: error,
        path: {

            file: "homestyler-tools-web/web/plugin/firstlogin/ezhomeuser.js",
            functionName: "initNewFeatureWhiteList()"
        }
}
})
}))
},
getUserDetailInfo: function() {

    return NWTK.mtop.User.getUserInfo().then((function(e) {

        var t = e.data;
        return e  &&  e.ret[0].includes("SUCCESS")  &&  t ? t : Promise.reject(t)
    })).catch((function(e) {

    return Promise.reject(e)
}))
},
resetUserPermissions: function() {

    return adskUser.permissionsManager.resetUserPermissions()
},
resetUserBenefits: function() {

    adskUser.benefitManager.resetUserBenefits()
},
getOriginalPermissions: function() {

    adskUser.originalPermisson = !1,
    NWTK.mtop.User.checkIhomePermission({

        data: {

            permissionNames: "ReverseRenderForZhiZao",
            appCode: "CLOUD_DESIGN_TOOL"
        }
}).then((function(e) {

var t;
null  !=  e  &&  null  ! ==   (t = e.data)  &&  void 0  ! ==   t  &&  t.result  &&  e.data.result.forEach((function(e) {

    var t = e.accessible;
    if ("ReverseRenderForZhiZao"   == =  e.permissionName) adskUser.originalPermisson = t
}))
}))
},
getUserPermissions: function() {

    return adskUser.permissionsManager.updatePermissions()
},
getLightTemplateKeys: function() {

    return adskUser.permissionsManager.getLightTemplateKeys()
},
getUserEquity: function() {

    var e,
    t = this,
    n = function(e) {

        var t = {

            actionType: e
        };
    return NWTK.mtop.MemberGrade.getUserBenfits({

        data: t
    })
},
i = ["noWatermark",
    "setPanoramaShareTime",
    "Lightmix"];
if ("ea"   == =  HSApp.Config.VERSION)(e = adskUser.userEquities).push.apply(e, i);
else if ("fp"   == =  HSApp.Config.TENANT) {

    ["noWatermark",
        "4KImage",
        "Lightmix"].forEach((function(e) {

        n(e).then((function(n) {

            n  &&  n.ret  &&  n.ret[0].includes("SUCCESS")  &&  n.data  &&  n.data.data  &&  n.data.data.benefits[0].actionType   == =  e  &&  !n.data.data.benefits[0].limited  &&  (adskUser.userEquities.push(e), t.signalRenderGradeSetting.dispatch({

                type: e
            }))
    }))
}))
} else i.forEach((function(e) {

n(e).then((function(t) {

    t  &&  t.ret  &&  t.ret[0].includes("SUCCESS")  &&  t.data  &&  "SUCCESS"   == =  t.data.code  &&  t.data.data  &&  t.data.data.actionType   == =  e  &&  t.data.data.benefitGradeDataList.length > 0  &&  adskUser.userEquities.push(e)
}))
}))
},
getMemberInfo: function() {

    var e = this;
    return adskUser.memberMananger.updateMemberInfo(!1).then((function(t) {

        return e.signalUserMemberShipCompleted.dispatch(), t.data
    })).catch((function(e) {

    var t = "[Plugin Firstlogin]: get member info error";
    app.errorLogger.push(t, {

        errorStack: new Error(t),
        description: t,
        errorInfo: {

            info: e,
            path: {

                file: "homestyler-tools-web/web/plugin/firstlogin/ezhomeuser.js",
                functionName: "getMemberInfo()"
            }
    }
})
}))
},
getUserIdentity: function() {

    return (0, a.default)(o.default.mark((function e() {

        var t, n, i, a;
        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, NWTK.mtop.User.getUserIdentity({

                    data: {

                        clientInfo: {

                            platform: "web",
                            language: HSApp.App.getApp().appParams.locale
                        }
                }
        });
    case 1:
    (t = e.sent)  &&  t.ret  &&  t.ret[0].includes("SUCCESS")  &&  t.data  &&  (null  !=  (a = t.data)  &&  null  ! ==   (n = a.purposes)  &&  void 0  ! ==   n  &&  n.includes("designmyhome")  ||  null  !=  a  &&  null  ! ==   (i = a.occupations)  &&  void 0  ! ==   i  &&  i.includes("homeowner"))  &&  (adskUser.userIdentity = "homeowner");
    case 2:
    case "end":
    return e.stop()
}
}), e)
})))()
},
getUserLevel: function() {

    var e = this;
    return NWTK.mtop.MemberGrade.getCurrentMemberGrade().then((function(e) {

        if (e.data  &&  e.data.data  &&  e.data.data.gradeId) return adskUser.gradeId = e.data.data.gradeId, e.data.data
    })).catch((function(t) {

    e.logger.error(t);
    var n = "[Plugin Firstlogin]: get User Level error";
    HSApp.App.getApp().errorLogger.push(n, {

        errorStack: new Error(n),
        description: n,
        errorInfo: {

            info: t,
            path: {

                file: "homestyler-tools-web/web/plugin/firstlogin/ezhomeuser.js",
                functionName: "getUserLevel()"
            }
    }
})
}))
},
getUserCustomImageList: function() {

    adskUser.customHdrData.hdrList = [],
    adskUser.customHdrData.inProcessing = 0,
    HSApp.Util.Skybox.getAllItemsFromServer().then((function(e) {

        adskUser.customHdrData.hdrList = e.hdrList, adskUser.customHdrData.inProcessing = e.processing
    }))
},
initEzhomeUser: function() {

    return this.autoCheckLoginStatus()
},
signOutSucceeded: function(e) {

    if (delete adskUser.partnerToken, delete adskUser.guid, delete adskUser.uid, e.data  &&  "iHomeEnv"   == =  e.data) {

        var t = this.getIHomeLoginUrl();
        if (window.parent  &&  window.top  ! ==   window.self) {

            var n = {

                eventType: "redirect",
                data: {

                    url: t
                }
        };
    window.parent.postMessage(n, "*")
} else window.parent.location.href = t
}
},
signInClickListener: function() {

    var e = HSApp.App.getApp();
    this.messageDebounce = !1,
    HSApp.Config.USE_NATIVE_SIGNIN  ||  "tpzz"   == =  e.appParams.biz  ||  ("ea"   == =  HSApp.Config.VERSION ? this.showEALoginWindow() : "fp"   == =  HSApp.Config.TENANT ? this.showGlobalLoginWindow() : this.showHomestylerLoginWindow())
},
showHomestylerLoginWindow: function() {

    var e = "".concat(HSApp.PartnerConfig.IPASSPORT_SERVER, "mini_login.htm"),
    t = "".concat(HSApp.PartnerConfig.PASSPORT_SERVER, "register"),
    n = "".concat(encodeURIComponent(location.href)),
    i = HSApp.Util.Url.addParams(t, {

        platform: "web",
        redirect_uri: n,
        app: "web-3d"
    }),
o = encodeURIComponent("".concat(HSApp.PartnerConfig.PASSPORT_SERVER, "member/register?tg=").concat(encodeURIComponent(i))),
a = {

    targetId: "alibaba-login-iframe",
    iframeUrl: e,
    lang: "zh_cn",
    appName: "shejijia",
    appEntrance: "shejijia",
    notLoadSsoView: "true",
    notKeepLogin: !1,
    isMobile: !1,
    iframeWidth: "350",
    showSnsLogin: !1,
    queryStr: "&regUrl=".concat(o, "&returnUrl=").concat(encodeURIComponent(n))
};
$(".user-modal").find(".md-modal-body").addClass("ezhomebackground").attr("id", "login-panel-container"),
$(".user-modal").addClass("ezhome-modal"),
$(".user-modal").find(".md-modal-header").remove(),
this.loginPopupDom = ReactDOM.render(React.createElement(s.default, {

    urlParams: a,
    miniLoginEmbedder: this.miniLoginEmbedder
}), document.getElementById("login-panel-container"))
},
showEALoginWindow: function() {

    var e = this.showEALoginWindowUrl();
    this.taobaoLoginPopup(e)
},
showGlobalLoginWindow: function() {

    var e,
    t = adskUser.checkBenefit("whiteLabel", "logoutUrl"),
    n = null  ==  t  ||  null   == =  (e = t.payload)  ||  void 0   == =  e  ||  null   == =  (e = e.benefitMetas)  ||  void 0   == =  e  ||  null   == =  (e = e[0])  ||  void 0   == =  e ? void 0 : e.value;
    if (null  !=  t  &&  t.useful  &&  n) window.location.href = n;
    else {

        var i = HSApp.Util.Url.getQueryStrings().webClient,
        o = "".concat(HSApp.PartnerConfig.PASSPORT_SERVER, "login.html?noNeedTryLogin=true&lang=").concat(HSApp.App.getApp().appParams.locale);
        i  &&  (o  +=  "&webClient=".concat(i)),
        $(".user-modal").find(".md-modal-body").addClass("ezhomebackground").attr("id", "login-panel-container"),
        $(".user-modal").find(".md-modal-header").remove(),
        this.loginPopupDom = ReactDOM.render(React.createElement(s.default, {

            loginUrl: o,
            isGlobal: !0
        }), document.getElementById("login-panel-container"))
}
},
taobaoLoginPopup: function(e) {

    var t = "".concat(HSApp.Config.LOGO_LEFT_IMG, "?t=").concat(Date.now()),
    n = '<div id="logining-popup">\n <div id="main">\n <div class="left">\n <img class="left-bg" src='.concat(t, ' />\n <a href="https://www.shejijia.com/design/3d" target="_blank" class="get-more-a">\n <span class="get-more-span">了解更多</span>\n <img src=').concat(HSApp.Config.RES_BASEPATH, 'v2/image/more-right.png class="get-more-img">\n </a>\n </div>\n <div class="right">\n <div class="title">欢迎回来</div>\n <button class="taobao-loginBtn">\n 工作台帐号登录\n </button>\n </div>\n </div>\n </div>');
    e  ||  (n = '<div id="logining-popup-tip">\n <div id="main">\n <div class="img">\n <img src="https://dev.g.alicdn.com/tpsjj/homestyler-sso-assets/image/redirect.svg" />\n </div>\n <div class="content">\n <div>Oops! 您进入了一片未知领域</div>\n <div>请回到自己的工作台，重新进入3D编辑工具哦</div>\n </div>\n </div>\n </div>'),
    $(".user-modal").find(".md-modal-body").addClass("ezhomebackground").html(n),
    $(".taobao-loginBtn").click((function() {

        var t, n, i, o, a;
        t = window.screen.width, n = window.screen.height, o = 175, a = 150, t > (i = 1120)  &&  (o = (t - i) / 2), n > 620  &&  (a = (n - 620) / 2), window.open(e, "taobaoLoginWindow", "width=".concat(i, ", height=").concat(620, ", left=").concat(o, ", top=").concat(a, ", toolbar=no, menubar=no, scrollbars=no, resizable=no, location=no, status=no, z-look=true"))
    })),
$(".user-modal").addClass("ezhome-taobao-modal"),
$(".user-modal").find(".md-modal-header").remove()
},
getIHomeLoginUrl: function() {

    var e = this.queryStrings.reenterurl ? this.queryStrings.reenterurl : HSApp.PartnerConfig.IHOME_EDITOR_URL,
    t = "".concat(HSApp.PartnerConfig.PASSPORT_SERVER, "api/oauth/login"),
    n = "".concat(encodeURIComponent(e));
    return HSApp.Util.Url.addParams(t, {

        platform: "web-ihome",
        login_redirect: n,
        app: "web-3d",
        role: "designer",
        theme: "3d",
        utm_source: "webtool",
        response_type: "code",
        env: "ihome"
    })
},
showEALoginWindowUrl: function() {

    var e = this.queryStrings.env;
    if (this.queryStrings.mpdomain  &&  "mpmw-saas"   == =  this.queryStrings.mpdomain) {

        var t = HSApp.Config.PLATFORM_LOGIN_URL["".concat(e, "_mpmwsaas")];
        return this.queryStrings.biz_tag  &&  (t = HSApp.Util.Url.addParams(t, {

            biz_tag: this.queryStrings.biz_tag
        })),
    t
}
return HSApp.Config.PLATFORM_LOGIN_URL[e]
},
getUserBenefitsV2: function() {

    var e = this;
    return adskUser.benefitManager.initUserBenefits().then((function(t) {

        e.signalUserRightsCompleted.dispatch({

            hasChecked: !0
        })
})).catch((function(t) {

console.error(t), e.signalUserRightsCompleted.dispatch({

    hasChecked: !1
})
}))
},
checkEnterRights: function(e, t) {

    return adskUser.benefitManager.checkUserBenefit({

        type: e,
        needRefresh: t
    }).then((function(e) {

    return e.map((function(e) {

        var t = Number(e.payload ? e.payload.amount : e.amount);
        return {

            success: !0,
            canEnter: 0  ! ==   t,
            amount: t
        }
}))
})).then((function(t) {

return Array.isArray(e) ? t : t[0]
})).catch((function(e) {

return console.error(e), {

    success: !1,
    amount: 0,
    canEnter: !1
}
}))
},
payTrialCost: function(e) {

    return adskUser.benefitManager.payTrialCost(e)
}
},
d = function(e) {

    var t = e.data;
    if (t.formData  &&  (t.formData.tenant = HSApp.Util.Request.getTenant(), t.formData.device = HSApp.Util.Request.getDevice()), "signin"   == =  t.type) e.data.requestpromise = p(t.formData)
},
p = function(e) {

    var t = "".concat(HSApp.Config.USER_SERVICE_API_SERVER, "/api/rest/v1.0/login");
    return NWTK.ajax.post(t, e).then((function(e) {

        e.session ? (adskUser.checkLogin(e.session), adskUser.partnerUID = e.user.uid, hsw.plugin.signin.UI.closewindow()) : $(".cantsignin").html(e.erMessage)
    })).catch((function(e) {

    return e
}))
},
h = function() {

    $("a.gotomyprofile").parent().remove(),
    $("a.accountsetting").on("click", (function(e) {

        e.preventDefault(), adskUser.openUpdateAccountWindow()
    }))
};
adskUser.getUserLevelCache = _.memoize((function() {

    return u.getUserLevel()
})),
adskUser.getUserEquityCache = _.memoize((function() {

    return u.getUserEquity()
}));
t.default = u
}
