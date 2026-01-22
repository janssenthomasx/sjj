/**
 * Module: MessageHandler
 * Original ID: 327377
 * Exports: MessageHandler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MessageHandler = void 0;
var i = a(n(796219)),
r = a(n(194243)),
l = a(n(751224)),
s = a(n(420799)),
c = a(n(684190)),
d = a(n(999944)),
u = n(349388),
p = a(n(961612)),
g = n(635589),
f = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(815362));

function h(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return m(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function m(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function y(e) {

    return new Promise((function(t) {

        return setTimeout(t, e)
    }))
}
t.MessageHandler = function() {

    function e() {

        var t = this;
        (0, c.default)(this, e),
        this._getMyString = function() {

            return ResourceManager.getString("new_catalog_mycategory_name")
        },
    this._guideClick = function() {

        var e = {

            name: "hs.diy",
            action: "guideCatlogMind"
        };
    XD.postMessage(JSON.stringify(e), HSApp.Config.CUSTOMIZED_PM_MODELING_HOST, document.getElementById("newwebcadFrame").contentWindow);
    var n,
    a = document.querySelectorAll(".hsc-menu-content");
    "fp"  ! ==   HSApp.Config.TENANT  &&  document.querySelectorAll(".hsc-menu-item-container").forEach((function(e) {

        "素材"   == =  e.innerText  &&  e.childNodes[0].click()
    })),
a  &&  (a.forEach((function(e, o) {

    e.childNodes.forEach((function(e) {

        "menu-name"   == =  e.className  &&  e.innerText   == =  t._getMyString()  &&  (n = a[o])
    }))
})), n  &&  n.removeEventListener("click", t._guideClick))
},
this._isFullScreen = function() {

    return document.fullscreenElement  &&  null  ! ==   document.fullscreenElement  ||  document.mozFullScreen  ||  document.webkitIsFullScreen
},
this.currectRoomHeight = 0,
this._cmdMgr = void 0,
this._messageHandlers = {
},
this._lastEnv = "",
this._materialReplace = !1,
this._moldingStyleReplace = !1,
this._independencePanelOpened = !1,
this._logMathTestHandler = void 0,
this.appCatalogManager = HSApp.Catalog.Manager,
this.signalTestFinish = new g.HSCore.Util.Signal(this),
this.teachingButtonPosition = void 0,
this.reset()
}
return (0, d.default)(e, [{

        key: "reset",
        value: function() {

            this._modelingHost = void 0, this._webcadPageInited = !1, this._webcadPageOpen = !1, this._entity = void 0, this._extraMsgData = {
            }
    }
}, {

key: "init",
value: function(e, t) {

    var n = this;
    if (this.cmdMgr = e, 0   == =  $("body .customized-pm").length) {

        $("body").append('<div class="customized-pm"></div>'), this.containerRoot = $("body .customized-pm").get(0);
        var a = $(this.containerRoot),
        o = $("<div></div>", {

            class: "customized-pm-editPanel"
        }).appendTo(a);
    this.iFrame = $("<iframe id='newwebcadFrame' class='customized-pm-editFrame' src=''></iframe>").appendTo(o)
}
0   == =  $("body .customizedModelingLoading").length  &&  ($("body").append('<div class="customizedModelingLoading"></div>'), $("body .customizedModelingLoading").hide()), this.contextualToolPlugin = t[HSFPConstants.PluginType.ContextualTools], this.propertyBarPlugin = t[HSFPConstants.PluginType.PropertyBar], this.pageheaderPlugin = t[HSFPConstants.PluginType.PageHeader], this.catalogPlugin = t[HSFPConstants.PluginType.Catalog], this.userguidePlugin = t["hsw.plugin.userguide.Plugin"], this.toolbarPlugin = t[HSFPConstants.PluginType.Toolbar], this.feedbackPlugin = t["hsw.brand.ezhome.feedback.Plugin"], this.feedbackPluginV2 = t[HSFPConstants.PluginType.Feedback], this.registerMessageHandlers();
var i = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.TeachingAbility);
null  ==  i  ||  i.registerEnvConfig(HSFPConstants.Environment.CustomizedPM, {

    getTargetRect: function() {

        return n.teachingButtonPosition
    },
getModule: function() {

    var e = HSApp.App.getApp();
    return HSFPConstants.Environment.CustomizedPM   == =  e.environmentManager.activeEnvironmentId ? HSFPConstants.Environment.CustomizedPM : ""
}
})
}
}, {

key: "uninit",
value: function() {
}
}, {

key: "setModelingHost",
value: function(e, t, n) {

    var a = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : {
    };
if (this._entity = e, this._modelingHost = t, this._extraMsgData = a, n);
else if (this._webcadPageInited) {

    u.DIYUtils.showLoadingIcon(), u.DIYUtils.hideLiveHint();
    var o = {

        name: "hs.restart",
        action: "clear"
    };
o.data = {

    unit: HSApp.App.getApp().floorplan.displayLengthUnit,
    digits: HSApp.App.getApp().floorplan.displayLengthPrecisionDigits,
    autoSaveInterval: HSApp.App.getApp().appSettings.autoSaveInterval  ||  5
}, this.postMessageToModeling(o)
} else {

var i;
u.DIYUtils.showLoadingIcon(), u.DIYUtils.hideLiveHint(), XD.receiveMessage(this._onReceiveMsgHandler.bind(this), "".concat(HSApp.Config.CUSTOMIZED_PM_MODELING_HOST));
var r = HSApp.App.getApp().appParams,
l = r.locale  ||  r.lang,
s = HSApp.Config.TENANT,
c = r.biz,
d = HSApp.App.getApp().floorplan.displayLengthUnit,
p = HSApp.App.getApp().floorplan.displayLengthPrecisionDigits,
g = HSApp.App.getApp().appSettings.autoSaveInterval  ||  5,
f = ["tenant=".concat(s), "locale=".concat(l), "unit=".concat(d), "digits=".concat(p), "uid=".concat(adskUser.uid), "memberId=".concat(adskUser.memberId), "autoSaveInterval=".concat(g)];
c  &&  f.push("biz=".concat(c)), !0   == =  (null   == =  (i = adskUser.checkBenefit("whiteLabel", "hideNewTutorial"))  ||  void 0   == =  i ? void 0 : i.useful)  &&  f.push("disableGuide=true");
var h = (f = f.concat(["debug", "fcdbg"].map((function(e) {

    var t = "".concat(e, "=true");
    return window.location.href.includes(t) ? t : ""
})).filter((function(e) {

return ""  ! ==   e
})))).length ? "?".concat(f.join("&")) : "",
m = "".concat(HSApp.Config.CUSTOMIZED_PM_MODELING_HOST).concat(HSApp.Config.CUSTOMIZED_PM_MODELING_VERSION) + h + "#".concat(encodeURIComponent(window.location.href));
$(".customized-pm-editPanel .customized-pm-editFrame").attr("src", m), this._webcadPageInited = !0
}
}
}, {

key: "focusEditFrame",
value: function() {

    $(".editFrame").focus()
}
}, {

key: "showWebCADEnv",
value: function(e) {

    var t = HSApp.App.getApp();
    t.hotkey.disable(), this.contextualToolPlugin.hideStatusBar(!0), this.propertyBarPlugin.hide(), this.pageheaderPlugin.hide(), this.activateMoldingCatalog(), this.catalogPlugin.changeCatalogSidebarTop(44), t.layoutMgr.update("ThumbnailView", {

        display: "none"
    }), t.layoutMgr.update("RightPropertyBar", {

    display: "none"
});
var n = document.getElementsByClassName("toolbarcontainer");
n.length  &&  (n[0].style.display = "none"), this.userguidePlugin.close(), $(".feedbackentrybtn").hide(), $("body .customized-pm").show(), this.focusEditFrame(), e  &&  (this._lastEnv = t.activeEnvironmentId, t.activateEnvironment(HSFPConstants.Environment.CustomizedPM))
}
}, {

key: "hideWebCADEnv",
value: function(e) {

    var t = HSApp.App.getApp();
    t.hotkey.enable(), this.catalogPlugin.changeCatalogSidebarTop(0), $("body .customized-pm").hide(), $(".feedbackentrybtn").show(), this.contextualToolPlugin.showStatusBar(), this.propertyBarPlugin.show(), this.pageheaderPlugin.show();
    var n = document.getElementsByClassName("toolbarcontainer");
    n.length  &&  (n[0].style.display = "block"), e  &&  this._lastEnv  &&  (t.activateEnvironment(this._lastEnv), delete this._lastEnv), this.catalogPlugin.closeIndependent(), t.layoutMgr.update("ThumbnailView", {

        display: "block"
    }), t.layoutMgr.update("RightPropertyBar", {

    display: "block"
})
}
}, {

key: "hideDIYEnv",
value: function() {

    this._webcadPageOpen = !1, this.hideWebCADEnv(!0), u.DIYUtils.hideLoadingIcon()
}
}, {

key: "materialReplace",
value: function() {

    return this._materialReplace
}
}, {

key: "moldingStyleReplace",
value: function() {

    return this._moldingStyleReplace
}
}, {

key: "sendCmd",
value: function(e, t) {

    var n = {

        name: "hs.diy",
        action: "sendCmd"
    };
n.data = {

    cmdId: e,
    params: t
}, this.postMessageToModeling(n)
}
}, {

key: "postMessageToModeling",
value: function(e) {

    XD.postMessage(JSON.stringify(e), HSApp.Config.CUSTOMIZED_PM_MODELING_HOST, document.getElementById("newwebcadFrame").contentWindow)
}
}, {

key: "postDocAndRoomInfoToModeling",
value: function(e, t) {

    var n, a, o = this,
    i = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : {
    };
e  ||  (e = this._entity), t  ||  (t = this._modelingHost);
var r = Date.now(),
l = HSApp.App.getApp().floorplan.cameras[2];
l  &&  (i.cameraInfo = [l.x, l.y, l.z, l.target_x, l.target_y, l.target_z], i.cameraInfo.forEach((function(e, t) {

    i.cameraInfo[t]  *=  1e3
})));
try {

    void 0  ! ==   e ? (i.state = "edit", i.matrixInfos = e.getAllChildren().map((function(e) {

        return {

            id: e.instanceId,
            matrix: e.getTransformMatrix().toArray()
        }
}))) : i.state = "create", i.document = e  &&  e.webCADDocument ? e.webCADDocument : void 0, i.newDIY = !0, i.designId = HSApp.App.getApp().designMetadata.get("designId"), HSApp.Util.EventTrack.instance().api("/action/EnterDIY2", {

success: !0,
time: Date.now() - r,
code: "SUCCESS"
})
} catch (e) {

HSApp.Util.EventTrack.instance().api("/action/EnterDIY2", {

    success: !1,
    time: Date.now() - r,
    code: "ERROR",
    message: e
})
}
try {

    var s, c = void 0;
    if (!c  &&  t)
    if (t instanceof g.HSCore.Model.Floor) c = t;
    else if (t instanceof g.HSCore.Model.Ceiling) {

        var d = u.DIYUtils.getFloorsByFace(t);
        d.length > 0  &&  (c = d[0])
    }
this.currectRoomHeight = 0, s = c  &&  c instanceof g.HSCore.Model.Floor ? g.HSCore.Util.Layer.getEntityLayer(c) : g.HSCore.Doc.getDocManager().activeDocument.scene.activeLayer;
var p = g.HSCore.Doc.getDocManager().activeDocument.scene.outdoorLayer;
if (s) {

    s   == =  p  &&  1   == =  g.HSCore.Util.Layer.getLayerIndex(g.HSCore.Doc.getDocManager().activeDocument.scene.activeLayer)  &&  (s = g.HSCore.Doc.getDocManager().activeDocument.scene.activeLayer);
    var f = this._getLayerData(s, c);
    1   == =  f.activeLayerIdx  &&  p  &&  this._addOuterDoorLayerData(f, p, c), i.layerData = f, i.otherLayersData = [], u.DIYUtils.forEachShowLayer((function(e) {

        if (s.id  ! ==   e.id) {

            var t = o._getLayerData(e, void 0);
            1   == =  t.activeLayerIdx  &&  p  &&  o._addOuterDoorLayerData(t, p, void 0), i.otherLayersData.push(t)
        }
}))
}
} catch (e) {

HSApp.Util.EventTrack.instance().api("/action/EnterDIY2CollectRoom", {

    success: !1,
    time: Date.now() - r,
    code: "ERROR",
    message: e,
    unique: !0
})
}
try {

    var h = {
    };
HSApp.App.getApp().floorplan.scene.getCustomizedPms().forEach((function(e) {

    e.getAllChildren().forEach((function(e) {

        void 0  ! ==   e.instanceId ? h[e.instanceId] = e.contentType.getTypeString() : h[-1] = e.contentType.getTypeString()
    }))
})), i.instanceIdToContentType = h
} catch (e) {
}
i.nextId = g.HSCore.Doc.getDocManager().activeDocument.getIdGenerator(g.HSCore.Util.IDGeneratorType.Pave).getNextId(), i.userIsLogin = adskUser.isLogin(), i.userAvatar = adskUser.photo, i.userName = adskUser.name;
var m = adskUser.checkBenefit("whiteLabel", "divCustomFont");
m  &&  m.useful  &&  (null  ==  m  ||  null   == =  (n = m.payload)  ||  void 0   == =  n  ||  null   == =  (n = n.benefitMetas)  ||  void 0   == =  n ? void 0 : n.length) > 0  &&  (i.fontInfos = m.payload.benefitMetas);
var y = HSApp.Util.StorageUtil.getUserSettingContextMenu();
i.menuConfig = y;
var _ = null   == =  (a = adskUser.checkBenefit("whiteLabel", "hideOfficialCourse"))  ||  void 0   == =  a ? void 0 : a.useful;
_  &&  (i.hideCourse = _), Object.assign(i, this._extraMsgData), this._extraMsgData = {
};
var v = {

    name: "hs.diydoc",
    action: "open"
};
return v.data = i, this.postMessageToModeling(v), !0
}
}, {

key: "saveDIYInPave",
value: function() {

    if (this._entity  &&  this._entity.curPaveInfo) {

        var e = DiySdk.DmDiyApi.savePaveInfo(this._entity._webCADDocument, this._entity.curPaveInfo.paveDecoratorId, this._entity.curPaveInfo.mixPave);
        e  &&  (this._entity._webCADDocument = e)
    }
}
}, {

key: "resumeDIY",
value: function() {

    this.appCatalogManager.closeIndependentPanel();
    var e = new Map;
    this._entity.curPaveInfo.mixPave.refs().forEach((function(t) {

        t.includes(g.HSPaveSDK.PaveMetaPrefix) ? e.set(t, HSCatalog.MetaManager.instance().getBuildingProductMeta(t).toJSON()) : e.set(t, "")
    }));
var t = {

    name: "hs.pave",
    action: "back"
};
t.data = {

    mixPaveObj: this._entity.curPaveInfo.mixPave.dump(),
    paveRefDatas: (0, s.default)(e),
    nextId: g.HSCore.Doc.getDocManager().activeDocument.getIdGenerator(g.HSCore.Util.IDGeneratorType.Pave).getNextId()
}, this.postMessageToModeling(t), this._entity.curMixPaintFaceInfo = void 0, this._entity.curPaveInfo = void 0, this.showWebCADEnv();
var n = this.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedPModel, [this._entity, this._modelingHost, !0]);
this.cmdMgr.execute(n)
}
}, {

key: "setMathTestInDIY",
value: function(e, t, n) {

    n  &&  (this._logMathTestHandler = n);
    var a = {

        name: "hs.diy",
        action: "setMathTest"
    };
a.data = {

    funcName: e,
    log: t
}, this.postMessageToModeling(a)
}
}, {

key: "_setCatalogHeaderText",
value: function(e) {

    var t = this,
    n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 1;
    n  >=  5  ||  window.setTimeout((function() {

        var a = document.querySelector("div.independent-header div.replace-area span");
        a ? a.innerHTML = e : t._setCatalogHeaderText(e, n++)
    }), 50)
}
}, {

key: "activateMaterialCatalog",
value: function(e) {

    this._materialReplace = e.replace, this._independencePanelOpened = !0;
    var t = {

        notFilter: !0,
        types: void 0,
        mydata: {

            types: [HSCatalog.CategoryTypeEnum.UploadModel2D, HSCatalog.CategoryTypeEnum.MyFavorites],
            modelSearchFilter: {

                sceneType: HSApp.Catalog.DataConfig.SceneType.Material
            }
    }
};
e.categoryId  &&  e.seekId  &&  (t.query = {

    categoryId: e.categoryId,
    seekId: e.seekId
}), this.catalogPlugin.openIndependentPanel(t, HSApp.Catalog.DataConfig.TreeIdEnum.MaterialReplaceCategoryRoot)
}
}, {

key: "activateMoldingIndependentPanel",
value: function(e) {

    this._independencePanelOpened = !0, this._moldingStyleReplace = e.replace;
    var t = {

        types: [HSCatalog.CategoryTypeEnum.SC_Cornice, HSCatalog.CategoryTypeEnum.SC_Baseboard, HSCatalog.CategoryTypeEnum.SC_Top_Rail],
        customerCategories: []
    };
e.type  &&  "positive angle line"   == =  e.type  &&  (t = {

    types: ["sc_mitre"],
    customerCategories: []
}), e.categoryId  &&  e.seekId ? t.query = {

categoryId: e.categoryId,
seekId: e.seekId
} : t.query = {

categoryId: "6e3daf07-598e-4a90-9da0-75709502635d"
}, t.mydata = {

modelSearchFilter: {

    sceneType: HSApp.Catalog.DataConfig.SceneType.Cornice
}
}, this.catalogPlugin.openIndependentPanel(t)
}
}, {

key: "activateMoldingCatalog",
value: function(e) {

    this._moldingStyleReplace = e, new p.default(this.catalogPlugin).initCatalog()
}
}, {

key: "jumpWorkBench",
value: function(e) {

    var t = "",
    n = "",
    a = HSApp.Util.Url.getQueryStrings();
    a.env  &&  (t = a.env.toLowerCase());
    var o = HSApp.PartnerConfig.MY_WORKBENCH_URL;
    "ea"   == =  HSApp.Config.VERSION ? (n = o  &&  o[a.env], a.mpdomain  &&  "mpmw-saas"   == =  a.mpdomain  &&  (n = o  &&  o["".concat(a.env, "_mpmwsaas")])) : "fp"   == =  HSApp.Config.TENANT  &&  (n = n  ||  "".concat(HSApp.PartnerConfig.USERCENTER_URL, "/mydesigns")), o  &&  Object.keys(o).includes(t)  &&  (n = "".concat(HSApp.PartnerConfig.STATIC_VERIFICATION_URL, "?targetUrl=").concat(encodeURIComponent(o[t]))), n = n  ||  "".concat(HSApp.PartnerConfig.USERCENTER_URL, "/case"), window.open(n, e, "noopener=yes, noreferrer=yes")
}
}, {

key: "registerMessageHandlers",
value: function() {

    var e = this;
    this._messageHandlers["newDiyModeling.start"] = function() {

        e.postDocAndRoomInfoToModeling() ? e._webcadPageOpen  ||  (e._webcadPageOpen = !0, e.showWebCADEnv(!0)) : HSApp.UI.FullScreenLoading.hide()
    }, this._messageHandlers["newDiyModeling.end"] = function() {

    var t = (0, l.default)(i.default.mark((function t(n) {

        var a, o, r;
        return i.default.wrap((function(t) {

            for (;;) switch (t.prev = t.next) {

                case 0:
                u.DIYUtils.showLoadingIcon(), a = 0;
                case 1:
                if (null  ! ==   (o = e.cmdMgr)  &&  void 0  ! ==   o  &&  null  ! ==   (o = o.current)  &&  void 0  ! ==   o  &&  null  ! ==   (o = o.type)  &&  void 0  ! ==   o  &&  null  ! ==   (r = o.includes)  &&  void 0  ! ==   r  &&  r.call(o, "customizedpm")  ||  !(a++ < 50)) {

                    t.next = 3;
                    break
                }
            return t.next = 2, y(200);
            case 2:
            t.next = 1;
            break;
            case 3:
            window.setTimeout((function() {

                var t = Date.now(),
                a = HSApp.Util.EventTrack.instance();
                try {

                    NWTK.mtop.MemberGrade.setMemberGrade({

                        data: {

                            actionType: "applyCustomizedModel",
                            count: 1
                        }
                }), n.triggeredByBack = !0, g.HSCore.Doc.getDocManager().activeDocument.getIdGenerator(g.HSCore.Util.IDGeneratorType.Pave).syncId(n.paveId), e.cmdMgr.receive("newDiyModeling.end", n), a.api("/action/ExitDIY2", {

                success: !0,
                time: Date.now() - t,
                code: "SUCCESS"
            })
    } catch (e) {

    a.api("/action/ExitDIY2", {

        success: !1,
        time: Date.now() - t,
        code: "ERROR",
        message: e
    })
}
e.hideDIYEnv(), HSApp.Util.AppTip.setTip("")
}), 0);
case 4:
case "end":
return t.stop()
}
}), t)
})));
return function(e) {

    return t.apply(this, arguments)
}
}(), this._messageHandlers["newDiyModeling.openSucceed"] = function() {

u.DIYUtils.hideLoadingIcon()
}, this._messageHandlers["newDiyModeling.openFailed"] = function() {

u.DIYUtils.hideLoadingIcon()
}, this._messageHandlers["newDiyModeling.requestToPave"] = function(t) {

u.DIYUtils.showLoadingIcon();
var n = HSApp.Util.EventTrack.instance();
n.track(HSApp.Util.EventGroupEnum.Propertybar, "plugin_high_wall_division_event", {

    IF_env: "diyEnv"
}), window.setTimeout((function() {

var a = Date.now();
try {

    t.triggeredByDIYToPave = !0, g.HSCore.Doc.getDocManager().activeDocument.getIdGenerator(g.HSCore.Util.IDGeneratorType.Pave).syncId(t.paveId), e.cmdMgr.receive("newDiyModeling.end", t), n.api("/action/DIY2ToPave", {

        success: !0,
        time: Date.now() - a,
        code: "SUCCESS"
    })
} catch (e) {

n.api("/action/DIY2ToPave", {

    success: !1,
    time: Date.now() - a,
    code: "ERROR",
    message: e
})
}
e.hideWebCADEnv()
}), 0)
}, this._messageHandlers["newDiyModeling.requestSave"] = function() {

var t = (0, l.default)(i.default.mark((function t(n) {

    var a, o, r;
    return i.default.wrap((function(t) {

        for (;;) switch (t.prev = t.next) {

            case 0:
            if (window.location.href.includes("assetId=")) {

                t.next = 1;
                break
            }
        return a = HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.persistence.Plugin"), t.next = 1, a.save();
        case 1:
        if (window.location.href.includes("assetId=")) {

            t.next = 2;
            break
        }
    return t.abrupt("return");
    case 2:
    n.triggeredByDIYSave = !0, o = HSApp.Util.EventTrack.instance(), r = !!n.isDocumentValid, o.api("/action/saveDIY2DocumentCheck", {

        success: r,
        time: n.consumedTime  ||  0,
        code: r ? "SUCCESS" : "ERROR"
    }), e.cmdMgr.receive("newDiyModeling.end", n);
case 3:
case "end":
return t.stop()
}
}), t)
})));
return function(e) {

    return t.apply(this, arguments)
}
}(), this._messageHandlers["newDiyModeling.requestAutoSave"] = function(t) {

t.triggeredByDIYAutoSave = !0;
var n = HSApp.Util.EventTrack.instance(),
a = !!t.isDocumentValid;
n.api("/action/saveDIY2DocumentCheck", {

    success: a,
    time: t.consumedTime  ||  0,
    code: a ? "SUCCESS" : "ERROR"
}), e.cmdMgr.receive("newDiyModeling.end", t)
}, this._messageHandlers["newDiyModeling.addFav"] = function() {

var e = (0, l.default)(i.default.mark((function e(t) {

    return i.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, u.DIYUtils.uploadCustomizedPMInstanceInDiy(t);
            case 1:
            case "end":
            return e.stop()
        }
}), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}(), this._messageHandlers["newDiyModeling.updateMeta"] = function(e) {

e.seekIds.forEach((function(e) {

    return HSCatalog.MetaManager.instance().buildProductMetaById(e)
}))
}, this._messageHandlers["newDiyModeling.openCatalog.material"] = function(t) {

e.activateMaterialCatalog(t)
}, this._messageHandlers["newDiyModeling.closeCatalog.material"] = function(t) {

e._independencePanelOpened  &&  (e.catalogPlugin.closeIndependent(), e._independencePanelOpened = !1, (!t.replace  ||  t.replace  &&  e._materialReplace)  &&  (e._materialReplace = !1))
}, this._messageHandlers["newDiyModeling.openCatalog.molding"] = function(t) {

e.activateMoldingIndependentPanel(t)
}, this._messageHandlers["newDiyModeling.closeCatalog.molding"] = function(t) {

e._independencePanelOpened = !1, (!e._moldingStyleReplace  ||  t.replace  &&  e._moldingStyleReplace)  &&  (e._moldingStyleReplace = !1)
}, this._messageHandlers["newDiyModeling.add.mathTest"] = function(t) {

e._logMathTestHandler  &&  e._logMathTestHandler(t.data)
}, this._messageHandlers["newDiyModeling.openAliXiaomi"] = function() {

"ea"  ! ==   HSApp.Config.VERSION  &&  "ezhome"   == =  HSApp.Config.TENANT  &&  e.feedbackPlugin.showAliXiaomi()
}, this._messageHandlers["newDiyModeling.openFeedbackV2"] = function() {

e.feedbackPluginV2.showFeedbackEntry()
}, this._messageHandlers["newDiyModeling.getFeedbackList"] = function() {

e.feedbackPluginV2.showFeedbackList()
}, this._messageHandlers["newDiyModeling.toggleFullScreen"] = function() {

e._isFullScreen() ? document.exitFullscreen ? document.exitFullscreen() : document.msExitFullscreen ? document.msExitFullscreen() : document.mozCancelFullScreen ? document.mozCancelFullScreen() : document.webkitExitFullscreen  &&  document.webkitExitFullscreen() : document.documentElement.requestFullscreen ? document.documentElement.requestFullscreen() : document.documentElement.msRequestFullscreen ? document.documentElement.msRequestFullscreen() : document.documentElement.mozRequestFullScreen ? document.documentElement.mozRequestFullScreen() : document.documentElement.webkitRequestFullscreen  &&  document.documentElement.webkitRequestFullscreen()
}, this._messageHandlers["newDiyModeling.updateFullScreen"] = function() {

var t = {

    name: "hs.diy",
    action: "updateFullScreen"
};
t.data = {

    fullScreen: e._isFullScreen()
}, e.postMessageToModeling(t)
}, this._messageHandlers["newDiyModeling.uploadUserTrackLogger"] = function(e) {

HSApp.Io.Request.Design.uploadFile(JSON.stringify(e), {

    contentType: "json",
    key: "diy_logs"
}).then((function(e) {

HSApp.App.getApp().userTrackLogger.push("diy2-logs", {

    oss: e
})
}))
}, this._messageHandlers["newDiyModeling.debugWarn"] = function(e) {

HSApp.App.getApp().errorLogger.push(e.description, e)
}, this._messageHandlers["newDiyModeling.aplus"] = function(e) {

var t, n, a = e.category,
o = e.action,
i = e.param;
if (a  &&  o) {

    var r;
    try {

        r = JSON.parse(i)
    } catch (e) {

    console.error(e)
}
HSApp.Util.EventTrack.instance().track(a, o, r);
var l = "".concat(o, "_").concat(null   == =  (t = r)  ||  void 0   == =  t ? void 0 : t.IF_env);
null   == =  (n = HSApp.App.getApp().signalCustomFunctionStart)  ||  void 0   == =  n  ||  n.dispatch({

    key: l
})
}
}, this._messageHandlers["newDiyModeling.runScriptResult"] = function(t) {

e.signalTestFinish.dispatch(t)
}, this._messageHandlers["newDiyGuideCollect.getMindClient"] = function() {

var t, n = document.querySelectorAll(".hsc-menu-content");
if (n  &&  (n.forEach((function(a, o) {

    a.childNodes.forEach((function(a) {

        "menu-name"   == =  a.className  &&  a.innerText   == =  e._getMyString()  &&  (t = n[o])
    }))
})), t)) {

t.addEventListener("click", e._guideClick);
var a = {

    name: "hs.diy",
    action: "guideQueryCatlog"
},
o = t.getBoundingClientRect();
a.data = {

    bottom: o.bottom,
    height: o.height,
    left: o.left,
    right: o.right,
    top: o.top,
    width: o.width
}, XD.postMessage(JSON.stringify(a), HSApp.Config.CUSTOMIZED_PM_MODELING_HOST, document.getElementById("newwebcadFrame").contentWindow)
}
}, this._messageHandlers["newDiyGuideCollect.openMind"] = function() {

"fp"  ! ==   HSApp.Config.TENANT  &&  document.querySelectorAll(".hsc-menu-item-container").forEach((function(e) {

    "素材"   == =  e.innerText  &&  (e.childNodes[0].click(), document.querySelectorAll(".category-item").forEach((function(e) {

        "自由建模"   == =  e.innerText  &&  e.click()
    })))
}))
}, this._messageHandlers["newDiyGuideCollect.closeDiyCatlog"] = function() {

e.catalogPlugin.toggleCatalog(!1)
}, this._messageHandlers["newDiyGuideCollect.OpenDiyCatlog"] = function() {

e.catalogPlugin.toggleCatalog(!0)
}, this._messageHandlers["newDiyGuideCollect.ChangeDiyCatlogToDefault"] = function() {

var e, t;
null   == =  (e = document.querySelector(".hsc-menu-content"))  ||  void 0   == =  e  ||  e.click(), null   == =  (t = document.querySelector(".hsc-btn-content"))  ||  void 0   == =  t  ||  t.click()
}, this._messageHandlers["teachingAbility.show"] = function(t) {

var n, a = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.TeachingAbility);
null  ==  a  ||  null   == =  (n = a.showModel)  ||  void 0   == =  n  ||  n.call(a, {

    button: t.buttonReact,
    data: {

        userGuide: {

            userGuideCallback: function() {

                var t, n = {

                    name: "hs.diy",
                    action: "showUserGuide"
                };
            e.postMessageToModeling(n), null  ==  a  ||  null   == =  (t = a.closeModel)  ||  void 0   == =  t  ||  t.call(a)
        },
    visible: !0
}
}
})
}, this._messageHandlers["teachingAbility.close"] = function() {

var e, t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.TeachingAbility);
null  ==  t  ||  null   == =  (e = t.showModel)  ||  void 0   == =  e  ||  e.call(t)
}, this._messageHandlers["teachingAbility.buttonPosition"] = function(t) {

var n = t.buttonReact;
e.teachingButtonPosition = n
}, this._messageHandlers["hotkeyModel.open"] = function() {

HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.hotkeyModel.Plugin").showModel("light")
}, this._messageHandlers["workBench.open"] = function() {

e.jumpWorkBench("_blank")
}, this._messageHandlers["helpCenter.exit"] = function(t) {

var n = Date.now(),
a = HSApp.Util.EventTrack.instance();
try {

    NWTK.mtop.MemberGrade.setMemberGrade({

        data: {

            actionType: "applyCustomizedModel",
            count: 1
        }
}), t.triggeredByDiyExit = !0, g.HSCore.Doc.getDocManager().activeDocument.getIdGenerator(g.HSCore.Util.IDGeneratorType.Pave).syncId(t.paveId), e.cmdMgr.receive("newDiyModeling.end", t), a.api("/action/ExitDIY2", {

success: !0,
time: Date.now() - n,
code: "SUCCESS"
})
} catch (e) {

a.api("/action/ExitDIY2", {

    success: !1,
    time: Date.now() - n,
    code: "ERROR",
    message: e
})
}
}, this._messageHandlers["helpCenter.noSaveExit"] = function() {

u.DIYUtils.diyLoginOut()
}
}
}, {

key: "_onReceiveMsgHandler",
value: function(e) {

    var t;
    if (e.data) try {

        "object"   == =  (0, r.default)(e.data)  &&  (t = JSON.parse(JSON.stringify(e.data))), t  ||  (t = JSON.parse(e.data));
        var n = this._messageHandlers[t.name + "." + t.action];
        if (!n) return;
        n(t.data)
    } catch (t) {

    var a = HSApp.App.getApp(),
    o = "DIY Receive MsgHandler: json.parse",
    i = "object"   == =  (0, r.default)(e.data) ? Object.keys(e.data) : e.data;
    a.errorLogger.push(o, {

        description: o,
        errorStack: t.toString(),
        errorInfo: i
    })
}
}
}, {

key: "_getRoomInfo",
value: function(e, t, n) {

    var a = {

        roomContents: [],
        walls: [],
        floorInfos: []
    };
this.currectRoomHeight = e.height;
var o = HSApp.App.getApp().geometryManager,
i = g.HSCore.Util.Layer.getAltitude(e),
r = u.DIYUtils.getMaterialJsonData(t.getMaterial()),
l = o.getGeometryObject(t.id).provider.getFacePath(t),
s = u.DIYUtils.collectFloorInfo(l, n, r);
s.altitude = i, a.floorInfos.push(s);
var c = o.getFaceRoomInfo(t),
d = c  &&  c.loop;
a.contour = d  &&  d.loopPath;
var p = g.HSCore.Util.Face.findWallsLoopWithFloor(t);
if (p) {

    u.DIYUtils.collectWallsInfoFromFace(p.faces, p.walls, a, i);
    var f = t.outerLoop.toPolygon();
    assert(l, "invalid geometry for floor ".concat(t.id));
    var h = l ? g.HSCore.Util.Wall.findWallsInsideLoop(f, e, !1, p.walls) : [];
    u.DIYUtils.collectWallsInfo(h, a, i);
    var m = g.HSCore.Util.Floor.getFloorCeiling(t),
    y = u.DIYUtils.getMaterialJsonData(m.getMaterial()),
    _ = o.getGeometryObject(m.id).provider.getFacePath(m);
    a.ceilingInfo = u.DIYUtils.collectCeilingInfo(_, e.height + i, y)
}
return a.roomContents = u.DIYUtils.collectContentsInfoInRoom(e.contents, p ? p.walls : void 0, t), a.floorId = t.id, a
}
}, {

key: "_getRoomInfoFromLayer",
value: function(e, t, n) {

    var a = this,
    o = [],
    i = [];
    e.forEachFloorSlab((function(e) {

        var t = e.getFaces(g.HSCore.Model.SlabFaceType.top),
        n = Object.values(t).filter((function(e) {

            return e instanceof g.HSCore.Model.Floor
        }));
    o.push.apply(o, (0, s.default)(n)), e.openings  &&  Object.values(e.openings).filter((function(e) {

        return e instanceof g.HSCore.Model.Hole
    })).forEach((function(e) {

    return i.push(e)
}))
})), o.forEach((function(o) {

var r = a._getRoomInfo(e, o, i);
o   == =  n  &&  (r.actived = !0), t.push(r)
}))
}
}, {

key: "_getFaceData",
value: function(e) {

    var t = e.surfaceObj.surface,
    n = e.surfaceObj.sameDirWithSurface;
    if (g.HSCore.Paint.MaterialUtil.isRCP(e)  &&  (n = !n), e.realPath.length) {

        var a = e.realPath[0].outer,
        o = e.realPath[0].holes,
        i = 0,
        r = g.HSCore.Util.Layer.getEntityLayer(e),
        l = g.HSCore.Util.Layer.getAltitude(r);
        if (r) {

            i = l, e instanceof g.HSCore.Model.Ceiling  &&  (i = l + r.height);
            var s = 0;
            (e instanceof g.HSCore.Model.Floor  ||  e instanceof g.HSCore.Model.Ceiling)  &&  (s = e.rawGeometry.outer[0].z);
            var c = f.Matrix4.makeTranslate({

                x: 0,
                y: 0,
                z: i - s
            });
        a = a.map((function(e) {

            return e.transformed(c)
        })), o = o.map((function(e) {

        return e.map((function(e) {

            return e.transformed(c)
        }))
})), t = t.transformed(c)
}
var d = a.map((function(e) {

    return e.dump()
})),
p = o.map((function(e) {

    return e.map((function(e) {

        return e.dump()
    }))
}));
return {

    entityId: e.id,
    contour: {

        outer: d,
        holes: p
    },
surf: t.dump(),
sameDirWithSurf: n,
fpMaterialData: u.DIYUtils.getMaterialJsonData(e.getMaterial())
}
}
}
}, {

key: "_addOuterDoorLayerData",
value: function(e, t, n) {

    var a, o, i, r = this,
    l = Array.from(Object.values(t.faces)).filter((function(e) {

        return e instanceof g.HSCore.Model.Floor
    })),
c = l.map((function(e) {

    return r._getFaceData(e)
})).filter((function(e) {

return !!e
})),
d = Object.values(t.contents).map((function(e) {

    return u.DIYUtils.getContentInfo(e)
})),
p = l.map((function(e) {

    if (e.realPath.length) {

        var a = f.Plane.XOY(),
        o = e.realPath[0].outer.map((function(e) {

            return a.getCurve2d(e).dump()
        })),
    i = e.realPath[0].holes.map((function(e) {

        return e.map((function(e) {

            return a.getCurve2d(e).dump()
        }))
})),
r = new Set;
return Object.values(t.contents).forEach((function(t) {

    !r.has(t.id)  &&  [e].some((function(e) {

        return g.HSCore.Util.Room.isContentInRoom(t, e)
    }))  &&  r.add(t.id)
})), {

contour: {

    outer: o,
    holes: i
},
cellings: [],
roomFaces: [e.id],
actived: e   == =  n,
roomContents: Array.from(r)
}
}
})).filter((function(e) {

return !!e
}));
(a = e.allFaceDatas).push.apply(a, (0, s.default)(c)), (o = e.allContentDatas).push.apply(o, (0, s.default)(d)), (i = e.roomDatas).push.apply(i, (0, s.default)(p))
}
}, {

key: "_getLayerData",
value: function(e, t) {

    var n = this,
    a = new Set(Object.values(e.faces)),
    o = [],
    i = [],
    r = new Set;
    Object.values(e.auxFaces).forEach((function(e) {

        return a.add(e)
    })), e.forEachFloorSlab((function(e) {

    var t, n = (null   == =  (t = e.slabInfo)  ||  void 0   == =  t ? void 0 : t.structures.map((function(e) {

        var t;
        if (void 0  ! ==   (null   == =  (t = HSApp.App.getApp().geometryManager.getWallInfo(e))  ||  void 0   == =  t ? void 0 : t.outerWallSide)) {

            var n = e.faceList.filter((function(t) {

                return t.getMaster()   == =  e
            })),
        a = new Set;
        return Object.values(e.openings).forEach((function(e) {

            return e.faceList.forEach((function(e) {

                return a.add(e.id)
            }))
    })), {

    auxFacesIds: e.auxFaceIds,
    middle: e.middle.data,
    direction: e.direction.toArray(),
    outerWallSide: e.wallInfo.outerWallSide,
    faceIds: n.map((function(e) {

        return e.id
    })),
openingFaceIds: Array.from(a)
}
}
})))  ||  [];
n = n.filter((function(e) {

    return !!e
})), o.push.apply(o, (0, s.default)(n)), e.faceList.forEach((function(e) {

return a.delete(e)
})), e.auxFaceList.forEach((function(e) {

return a.delete(e)
})), Array.from(Object.values(e.faces.top)).forEach((function(e) {

return a.add(e)
}))
})), e.forEachCeilingSlab((function(e) {

var t = Array.from(Object.values(e.faces.bottom)).filter((function(e) {

    return e.isFlagOff()
}));
i = t.map((function(e) {

    return e.id
})), t.forEach((function(e) {

return a.add(e)
}))
})), e.forEachFloorSlab((function(e) {

e.auxFaceList.forEach((function(e) {

    a.has(e)  ||  r.add(e)
}))
}));
var l = Array.from(a).map((function(e) {

    return n._getFaceData(e)
})).filter((function(e) {

return !!e
})),
c = Object.values(e.contents),
d = Object.values(e.structures).filter((function(e) {

    return e instanceof g.HSCore.Model.NCustomizedStructure  &&  !e.isWallPart()
}));
c = (c = c.concat(d)).concat(Object.values(e.parametricOpenings));
var p = new Map;
c.forEach((function(e) {

    return p.set(e.id, u.DIYUtils.getContentInfo(e))
}));
var f, m = new Set,
y = [],
_ = h(e.layerInfo.roomInfos);
try {

    var v = function() {

        var n = f.value,
        a = n.path.outer.map((function(e) {

            return e.dump()
        })),
    o = n.path.holes.map((function(e) {

        return e.map((function(e) {

            return e.dump()
        }))
})),
i = n.faces.concat(n.ceilings).concat(n.floors),
r = n.ceilings,
l = !!i.find((function(e) {

    return e   == =  t
})),
s = new Set;
n.faces.forEach((function(t) {

    Object.values(t.openings).forEach((function(n) {

        if (n.getPocket()) {

            var a = e.holeBuilder.getOpeningHelper(n),
            o = g.HSCore.Util.ProfileParser.parse(n.profile),
            i = n.XScale,
            r = n.ZScale;
            o.forEach((function(e) {

                e.x  *=  i, e.y  *=  r
            }));
        var l = u.DIYUtils.collectOpeningPocketLoop(n, o);
        if (l) {

            l.position.z  +=  g.HSCore.Util.Layer.getAltitude(e);
            var c = a.getShellParams();
            1   == =  c.length  &&  (l.dx = c[0].surface.getUDir().toXYZ(), l.dy = c[0].surface.getVDir().toXYZ()), m.add({

                faceId: t.id,
                pocketInfo: l
            })
    }
}
s.add(n)
})), Object.values(t.parametricOpenings).forEach((function(e) {

return s.add(e)
}))
})), i = i.concat(n.beamFaces), n.structures.filter((function(e) {

return e instanceof g.HSCore.Model.NCustomizedStructure
})).forEach((function(e) {

e.faceList.filter((function(t) {

    return t.getMaster()   == =  e
})).forEach((function(e) {

return i.push(e)
}))
}));
var d = new Set;
s.forEach((function(e) {

    d.add(e.id), p.get(e.id)  ||  p.set(e.id, u.DIYUtils.getContentInfo(e))
})), c.forEach((function(e) {

!d.has(e.id)  &&  n.floors.some((function(t) {

    return g.HSCore.Util.Room.isContentInRoom(e, t)
}))  &&  d.add(e.id)
})), y.push({

contour: {

    outer: a,
    holes: o
},
cellings: r.map((function(e) {

    return e.id
})),
roomFaces: Array.from(new Set(i.map((function(e) {

    return e.id
})))),
actived: l,
roomContents: Array.from(d)
})
};
for (_.s(); !(f = _.n()).done;) v()
} catch (e) {

_.e(e)
} finally {

_.f()
}
return m = Array.from(m), {

    slabAuxFaceData: Array.from(r).map((function(e) {

        return n._getFaceData(e)
    })).filter((function(e) {

    return !!e
})),
allFaceDatas: l,
allContentDatas: Array.from(p.values()),
roomDatas: y,
layerOutWallData: o,
layerCeilingFace: i,
openingPocketInfos: m,
altitude: g.HSCore.Util.Layer.getAltitude(e),
height: e.height,
activeLayerIdx: g.HSCore.Util.Layer.getLayerIndex(e),
displayName: e.displayName  ||  ""
}
}
}], [{

key: "instance",
value: function() {

    return e._instance  ||  (e._instance = new e), e._instance
}
}])
}()
}
