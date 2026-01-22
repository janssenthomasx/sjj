/**
 * Module: module_134109
 * Original ID: 134109
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(796219)),
o = n(a(420799)),
i = n(a(751224)),
l = n(a(684190)),
c = n(a(999944)),
s = n(a(977853)),
u = n(a(152050)),
d = n(a(617921)),
p = n(a(254328)),
f = n(a(108944)),
m = n(a(989885)),
g = n(a(612911)),
h = n(a(367899)),
y = n(a(392695)),
v = a(998055),
b = a(546896),
_ = a(743077),
C = a(78618),
S = a(635589),
P = a(628814),
k = "styler_template_tooltip_dirty";
t.default = function() {

    return (0, c.default)((function e() {

        (0, l.default)(this, e), this._app = void 0, this._previousImportTemplateExt = void 0
    }), [{

        key: "init",
        value: function(e) {

            var t = this;
            this._CreateHtmlDoms();
            var a = e.app,
            n = e.dependencies;
            this._signalSendingStylerTemplate = e.signalSendingStylerTemplate, this._signalTemplateDesignToLog = e.signalTemplateDesignToLog, this._editingPanelCustomizedUIArr = [], this._app = a, this._storage = new f.default, this._persistencePlugin = n[HSFPConstants.PluginType.Persistence], this._maxStylerTemplateCunt = 5, this._floor = null, this._currentIndex = 0, this._currentDesignType = "", this._designResult = [], this._lockBtn = !1, this._showSuccessLiveHint = !0, this._cmdMgr = a.cmdManager;
            var r = this._cmdMgr;
            this._hadOpenMaterialPickUpPagePanel = !1, this._trackLoggerRelativeData = {

                templateDesignData: null,
                isHelpDesign: null
            }, r.register([
            [HSFPConstants.CommandType.CreateStylerTemplate, s.default],
            [HSFPConstants.CommandType.ImportStylerTemplate, u.default],
            [HSFPConstants.CommandType.EditStylerTemplate, d.default],
            [HSFPConstants.CommandType.CmdRestoreTemplate, p.default],
            [HSFPConstants.CommandType.AddMultiProducts, HSFPConstants.CommandType.Sequence, b.addMultiProductParamAdapter],
            [HSFPConstants.CommandType.CmdAddProducts, _.CmdAddProducts]
        ]), a.transManager.register([
        [HSFPConstants.RequestType.AddProxyDiysRequest, C.AddProxyDiysRequest]
    ]), this._signalHook = new S.HSCore.Util.SignalHook(this);
var o = this._signalHook,
i = a.catalogManager;
this._catalogPlugin = n[HSFPConstants.PluginType.Catalog];
var l = this._catalogPlugin;
this.showMaterialPickUpPage = this.showMaterialPickUpPage.bind(this), o.listen(a.signalAppReady, (function() {

    var e = [i.getAttribute("Room Types"), i.getAttribute("Room Styles"), i.getAttribute("couponType")];
    Promise.all(e).then((function(e) {

        m.default.setRoomTypeAttribute_(e[0]), m.default.setRoomStyleAttribute_(e[1])
    }))
})), o.listen(l.signalItemClicked, (function(e) {

var a = e.data;
t.importStylerTemplate(a, void 0)
})), o.listen(l.signalIndependentPanelShow, (function(e) {

var a = e.data.isShowIndependent;
t._hadOpenMaterialPickUpPagePanel  &&  a  &&  t.hideMaterialPickUpPage()
})), a.pluginManager.getPlugin("hsw.plugin.signin.Plugin")  &&  o.listen(this._app.environmentManager.signalEnvironmentActivating, (function() {

t._hadOpenMaterialPickUpPagePanel  &&  t.hideMaterialPickUpPage()
})), this._registerMetaProcessor(), o.listen(a.signalDocumentOpened, (function() {

t._hadOpenMaterialPickUpPagePanel  &&  t.hideMaterialPickUpPage()
})), m.default.isAutomationTest()  &&  o.listen(a.signalDocumentOpened, this.onOpenDesign), this.restore = this.restore.bind(this), this._inspirationLibraryHandler = new v.InspirationLibraryHandler, this._persistencePlugin.registerDumpService("inspiration", new P.InspirationSaveProcess)
}
}, {

key: "importStylerTemplate",
value: function(e, t) {

    if (e.productType   == =  HSCatalog.ProductTypeEnum.StylerTemplate  ||  e.productType   == =  HSCatalog.ProductTypeEnum.FullRoom) {

        LiveHint.hide(), this._storage.DontShowImportConfirmDialog = !1, this._storage.undoData = HSApp.Util.ImportUtil.collectRestoreData(), this._showSuccessLiveHint = !0, this._trackLoggerRelativeData = {

            templateDesignData: e,
            isHelpDesign: !1
        };
    var a = {

        app: this._app,
        catalogPlugin: this._catalogPlugin,
        storage: this._storage,
        stylerTemplate: e,
        room: t,
        restore: this.restore,
        isHelpDesign: !1,
        showMaterialPickUpPage: this.showMaterialPickUpPage,
        signalTemplateDesignToLog: this._signalTemplateDesignToLog
    },
n = this._cmdMgr.createCommand(HSFPConstants.CommandType.ImportStylerTemplate, [a]);
this._cmdMgr.execute(n)
}
}
}, {

key: "onOpenDesign",
value: function() {

    var e = this;
    if (m.default.isAutomationTest()) {

        var t = $.getURLParameter("camera");
        if (t) {

            var a = JSON.parse(t);
            if (a) {

                var n = HSApp.App.getApp().floorplan.cameras;
                Object.values(n).some((function(e) {

                    return e.type   == =  a.type  &&  (e.x = a.x, e.y = a.y, e.z = a.z, e.target_x = a.target_x, e.target_y = a.target_y, e.pitch = a.pitch, e.horizontal_fov = a.horizontal_fov, !0)
                }))
        }
}
HSApp.Util.NativeLogin.loginWithQueryString().then((function() {

    e._importRoomDesign(), setTimeout((function() {

        var t, a = m.default.getCameraRoom(),
        n = m.default.getTemplateName();
        e._metaProces.meta().forEach((function(e) {

            e.name  ! ==   n  &&  e.v  ! ==   n  ||  (t = e)
        })), a  &&  t  &&  e._importRoomDesign(a, t)
}), 5e3)
}))
}
}
}, {

key: "uninit",
value: function() {

    this._signalHook.unlistenAll(), this._DestroyHtmlDoms()
}
}, {

key: "addEditingPanelCustomizedUI_",
value: function(e) {

    this._editingPanelCustomizedUIArr.push(e)
}
}, {

key: "_registerMetaProcessor",
value: function() {

    for (var e, t, a, n = this._autostylerDomNode.childNodes, r = 0; r < n.length; ++r)(a = n[r].getAttribute("data-panelName"))   == =  this._enumDomNodeName.PICK_IMAGE_PANEL ? t = n[r] : a   == =  this._enumDomNodeName.EDIT_AUTOSTYLE_TEMPLATE_PANEL  &&  (e = n[r]);
    var o = {

        editingPanelDomNode: e,
        pickImagePanelDomNode: t,
        app: this._app,
        floorPlan: this._app.floorplan,
        cmdMgr: this._cmdMgr,
        catalogPlugin: this._catalogPlugin,
        signalSendingStylerTemplate: this._signalSendingStylerTemplate,
        editingPanelCustomizedUIArr: this._editingPanelCustomizedUIArr
    },
i = new g.default(o);
this._metaProces = i
}
}, {

key: "getMetaProcessor",
value: function() {

    return this._metaProces
}
}, {

key: "_CreateHtmlDoms",
value: function() {

    this._enumDomNodeName = {

        CREATE_AUTOSTYLE_TEMPLATE_PANEL: "createAutostyleTemplatePanelNode",
        EDIT_AUTOSTYLE_TEMPLATE_PANEL: "editAutostyleTemplatePanelNode",
        PICK_IMAGE_PANEL: "pickImagePanelNode"
    }, this._pluginContainerDomNode = document.querySelector("#plugin-container"), this._autostylerDomNode = document.createElement("div"), this._autostylerDomNode.className = "autostyler", this._autostylerDomNode.style = "position: relative;
z-index: 1002;
", this._pluginContainerDomNode.appendChild(this._autostylerDomNode);
var e = document.createElement("div");
e.setAttribute("data-panelName", this._enumDomNodeName.CREATE_AUTOSTYLE_TEMPLATE_PANEL), this._autostylerDomNode.appendChild(e);
var t = document.createElement("div");
t.setAttribute("data-panelName", this._enumDomNodeName.EDIT_AUTOSTYLE_TEMPLATE_PANEL), this._autostylerDomNode.appendChild(t);
var a = document.createElement("div");
a.setAttribute("data-panelName", this._enumDomNodeName.PICK_IMAGE_PANEL), this._autostylerDomNode.appendChild(a)
}
}, {

key: "_DestroyHtmlDoms",
value: function() {

    this._pluginContainerDomNode.removeChild(this._autostylerDomNode)
}
}, {

key: "_importRoomDesign",
value: function(e, t) {

    var a = this._cmdMgr;
    if (!(a.current  &&  a.current instanceof u.default)  ||  m.default.isAutomationTest()) {

        this._trackLoggerRelativeData = {

            templateDesignData: t,
            isHelpDesign: !1
        }, this._showSuccessLiveHint = !0;
    var n = {

        app: this._app,
        catalogPlugin: this._catalogPlugin,
        storage: this._storage,
        stylerTemplate: t,
        room: undefined,
        restore: this.restore,
        isHelpDesign: !1,
        showMaterialPickUpPage: this.showMaterialPickUpPage,
        signalTemplateDesignToLog: this._signalTemplateDesignToLog
    },
r = a.createCommand(HSFPConstants.CommandType.ImportStylerTemplate, [n]);
a.execute(r)
}
}
}, {

key: "onClickedAddtoStylerTemplateLibrary",
value: (t = (0, i.default)(r.default.mark((function e(t, a) {

    var n, o, i, l, c;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = function() {

                var e = ResourceManager.getString("autostyler_creating_panel_save_tips"),
                t = ResourceManager.getString("autostyler_creating_panel_to_save"),
                a = ResourceManager.getString("save_design");
                return MessageBox.create(e, [t], 0, {

                    title: a,
                    disablemask: !0
                })
        }(), e.next = 1, this._persistencePlugin.ensureSaved(n);
    case 1:
    if (!e.sent) {

        e.next = 4;
        break
    }
return e.next = 2, this.checkDesignInfo();
case 2:
if (!(o = e.sent)  ||  "fp"  ! ==   HSApp.Config.TENANT) {

    e.next = 3;
    break
}
if (this.checkDesignRooms()) {

    e.next = 3;
    break
}
return i = ResourceManager.getString("autostyler_creating_panel_check_room_desc"), l = ResourceManager.getString("autostyler_creating_panel_check_room_btn"), c = ResourceManager.getString("autostyler_creating_panel_check_room_title"), MessageBox.create(i, [l], 0, {

    title: c,
    disablemask: !0
}).show(), e.abrupt("return");
case 3:
o  &&  this.checkRoomTypeInfo()  &&  this._executeAddToStylerTemplateLibraryCommand(t, a);
case 4:
case "end":
return e.stop()
}
}), e, this)
}))), function(e, a) {

return t.apply(this, arguments)
})
}, {

key: "checkRoomTypeInfo",
value: function() {

    var e = !1,
    t = !1,
    a = this._app.geometryManager;
    return S.HSCore.Util.Layer.getActiveLayer().forEachRoom((function(n) {

        a.getGeometry(n)  &&  (n.roomType  ||  (e = !0), t = !0)
    })), !(!t  ||  e)  ||  (h.default.show(), !1)
}
}, {

key: "getDesignInfo",
value: function() {

    var e = HSApp.App.getApp().designMetadata.get("basicAttributes");
    return {

        bedRoomNum: e  &&  e.bedroomNum ? parseInt(e.bedroomNum) : 0,
        livingRoomNum: e  &&  e.livingroomNum ? parseInt(e.livingroomNum) : 0,
        bathRoomNum: e  &&  e.bathroomNum ? parseInt(e.bathroomNum) : 0,
        area: e  &&  e.area ? parseInt(e.area) : 0
    }
}
}, {

key: "checkDesignRooms",
value: function() {

    var e, t = HSApp.App.getApp(),
    a = [S.HSCore.Util.Unit.LengthUnitTypeEnum.foot, S.HSCore.Util.Unit.LengthUnitTypeEnum.inch].includes(HSApp.App.getApp().floorplan.displayLengthUnit),
    n = t.floorplan.displayAreaType,
    r = HSApp.Util.Floorplan.getFloorplanGrossFloorArea;
    n   == =  S.HSCore.Model.FloorplanDisplayAreaEnum.Inside ? r = HSApp.Util.Floorplan.getFloorplanGrossInternalArea : n   == =  S.HSCore.Model.FloorplanDisplayAreaEnum.Used  &&  (r = HSApp.Util.Floorplan.getFloorplanUsableArea);
    var o = 0;
    return o = (null  ==  t  ||  null   == =  (e = t.appSettings)  ||  void 0   == =  e ? void 0 : e.displayMode)   == =  HSApp.App.DisplayModeEnum.SingleLayer ? r(t.floorplan, void 0, t.floorplan.scene.activeLayer) : r(), a  &&  (o  *=  10.7639104), Number(o.toFixed(2))
}
}, {

key: "checkDesignInfo",
value: function() {

    var e = this.getDesignInfo(),
    t = e.bedRoomNum,
    a = e.livingRoomNum,
    n = e.bathRoomNum;
    return new Promise((function(e, r) {

        if (t  &&  a  &&  n) e(!0);
        else {

            var o = ResourceManager.getString("autostyler_input_room_type"),
            i = ResourceManager.getString("autostyler_input"),
            l = ResourceManager.getString("mixpaint_display_roomlayout");
            MessageBox.create(o, [i], 0, {

                title: l,
                disablemask: !0
            }).show((function(t) {

            if (0  ! ==   t) return e(!1);
            HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.editdesign.Plugin").showDialog({

                checkDesignInfoValidity: !0
            }).then((function(t) {

            e(t)
        }))
}))
}
}))
}
}, {

key: "_executeAddToStylerTemplateLibraryCommand",
value: function(e, t) {

    var a = this,
    n = function() {

        for (var n, r, o, i = a._autostylerDomNode.childNodes, l = 0; l < i.length; ++l)(o = i[l].getAttribute("data-panelName"))   == =  a._enumDomNodeName.PICK_IMAGE_PANEL ? r = i[l] : o   == =  a._enumDomNodeName.CREATE_AUTOSTYLE_TEMPLATE_PANEL  &&  (n = i[l]);
        var c = {

            app: a._app,
            creatingPanelDomNode: n,
            pickImagePanelDomNode: r,
            catalogPlugin: a._catalogPlugin,
            signalSendingStylerTemplate: a._signalSendingStylerTemplate,
            templateRoomType: e,
            callback: t,
            signalTemplateDesignToLog: a._signalTemplateDesignToLog
        },
    s = a._cmdMgr.createCommand(HSFPConstants.CommandType.CreateStylerTemplate, [c]);
    a._cmdMgr.execute(s)
},
r = function() {

    $("body").off(adskUser.EVENT_LOGIN_SUCCESS, r), n()
};
adskUser.isLogin() ? n() : ($("body").on(adskUser.EVENT_LOGIN_SUCCESS, r), adskUser.openLoginWindow())
}
}, {

key: "_onCommandTerminated",
value: function(e) {

    e.data.cmd.type   == =  HSFPConstants.CommandType.ImportStylerTemplate  &&  (this.showTryOtherSchemeLiveHint(this._floor), this._signalHook.unlisten(this._app.cmdManager.signalCommandTerminated))
}
}, {

key: "importStylerTemplateForSingleRoom",
value: function(e, t, a) {

    LiveHint.hide(), this._lockBtn = !1, this._floor = e, this._currentIndex = 0, this._signalHook.listen(this._app.cmdManager.signalCommandTerminated, this._onCommandTerminated), this._storage.undoData = HSApp.Util.ImportUtil.collectRestoreData(), this._currentDesignType = a, this._getDesignData(t, a)
}
}, {

key: "_getDesignData",
value: (e = (0, i.default)(r.default.mark((function e(t, a) {

    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.prev = 0, e.next = 1, m.default.getTemplateDesignData(t, a, this._maxStylerTemplateCunt);
            case 1:
            if (this._designResult = e.sent, 0  ! ==   this._designResult.length) {

                e.next = 2;
                break
            }
        return LiveHint.show(ResourceManager.getString("livehint_autotyler_get_non_design"), 3e3, void 0, {

            canclose: !0,
            status: "warning"
        }), e.abrupt("return");
    case 2:
    this._productBuilder(this._designResult), this._getStylerTemplateAndApply(this._floor, this._designResult[0]), e.next = 4;
    break;
    case 3:
    e.prev = 3, e.catch(0);
    case 4:
    case "end":
    return e.stop()
}
}), e, this, [
[0, 3]
])
}))), function(t, a) {

return e.apply(this, arguments)
})
}, {

key: "_getStylerTemplateAndApply",
value: function(e, t) {

    this._storage.DontShowImportConfirmDialog = !0, this._showSuccessLiveHint = !1, this.hideMaterialPickUpPage(), this._trackLoggerRelativeData = {

        templateDesignData: t,
        isHelpDesign: !0
    };
var a = {

    app: this._app,
    catalogPlugin: this._catalogPlugin,
    storage: this._storage,
    stylerTemplate: t,
    room: e,
    restore: this.restore,
    isHelpDesign: !0,
    showMaterialPickUpPage: void 0,
    disablePanel: !0,
    signalTemplateDesignToLog: this._signalTemplateDesignToLog
},
n = this._cmdMgr.createCommand(HSFPConstants.CommandType.ImportStylerTemplate, [a]);
this._cmdMgr.execute(n)
}
}, {

key: "restore",
value: function(e, t, a) {

    var n = this;
    if (this._showSuccessLiveHint) {

        var r = [function() {

                HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.AutoStyler, "migrate_room_restore_event"), n.restoreCallBack(e, a)
            }],
    o = t ? ResourceManager.getString("livehint_autotyler_apply_design_succeeded") + ResourceManager.getString("livehint_autotyler_apply_design_matrial_pick_up") : ResourceManager.getString("livehint_autotyler_apply_design_succeeded"),
    i = "".concat(o),
    l = "&nbsp;
    &nbsp;
    <span class='action auto-recommend-live-hint-button auto-recommend-live-hint-normal-button'>".concat(ResourceManager.getString("recommend_reset"), "</span>"),
    c = {

        status: LiveHint.statusEnum.completed,
        canclose: !0,
        append: l,
        onClose: function() {

            n._previousImportTemplateExt = void 0
        }
};
LiveHint.show(i, void 0, r, c), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.AutoStyler, "migrate_room_success_event")
}
}
}, {

key: "restoreCallBack",
value: function(e, t) {

    if (LiveHint.hide(), this._checkCurrentEnv()) {

        this._handleRestoreTemplateDesignTrackLog(e, t);
        var a = this._cmdMgr.createCommand(HSFPConstants.CommandType.CmdRestoreTemplate, [this._app, this._storage.undoData, e, this._storage.proxyObjectsMap]);
        this._cmdMgr.execute(a), this._cmdMgr.complete(a), this.clearImportTemplateOfFloorplanExt()
    }
}
}, {

key: "saveImportTemplateToFloorplanExt",
value: function(e, t) {

    var a, n, r, i = this._app.floorplan,
    l = i.ext;
    this._previousImportTemplateExt = null  ==  l  ||  null   == =  (a = l.inspiration)  ||  void 0   == =  a ? void 0 : a.importTemplate;
    var c = [],
    s = null  ==  l  ||  null   == =  (n = l.inspiration)  ||  void 0   == =  n ? void 0 : n.importTemplate,
    u = null  ==  s  ||  null   == =  (r = s.datas)  ||  void 0   == =  r ? void 0 : r.filter((function(e) {

        return -1   == =  t.findIndex((function(t) {

            return t.id   == =  e.roomId
        }))
}));
u  &&  c.push.apply(c, (0, o.default)(u));
var d = e.id,
p = t.map((function(e) {

    return {

        id: d,
        roomId: e.id,
        roomType: e.roomType,
        roomArea: e.getArea()
    }
}));
c.push.apply(c, (0, o.default)(p));
var f = {

    inspiration: {

        importTemplate: {

            datas: c
        }
}
};
i.assignExt(f)
}
}, {

key: "clearImportTemplateOfFloorplanExt",
value: function() {

    var e = this._app.floorplan,
    t = {

        inspiration: {

            importTemplate: this._previousImportTemplateExt
        }
};
e.assignExt(t), this._previousImportTemplateExt = void 0
}
}, {

key: "_handleRestoreTemplateDesignTrackLog",
value: function(e, t) {

    this._signalTemplateDesignToLog.dispatch({

        logType: "apply",
        data: {

            triggerType: "restore",
            trackLoggerRelativeData: this._trackLoggerRelativeData,
            targetRoom: e,
            extraData: t
        }
})
}
}, {

key: "showTryOtherSchemeLiveHint",
value: function(e) {

    if (e) {

        var t = this,
        a = Math.min(this._maxStylerTemplateCunt, this._designResult.length),
        n = [function() {

                HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.AutoStyler, "help_design_restore_event"), t.restoreCallBack(e)
            }, function() {

            t._lockBtn  ||  (t._lockBtn = !0, t._checkCurrentEnv()  ||  LiveHint.hide(), t._currentIndex + 1   == =  a ? t._currentIndex = 0 : ++t._currentIndex, t._getStylerTemplateAndApply(e, t._designResult[t._currentIndex]), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.AutoStyler, "help_design_event", {

                sRoomStyle: t._currentDesignType,
                sRoomType: e.roomType,
                nIndex: t._currentIndex
            }), setTimeout((function() {

            t._lockBtn = !1
        }), 2e3))
}],
r = "".concat(ResourceManager.getString("plugin_auto_styler_try_another_design")),
o = "&nbsp;
&nbsp;
<span class='action auto-recommend-live-hint-button auto-recommend-live-hint-normal-button'>\n ".concat(ResourceManager.getString("recommend_reset"), "\n </span>&nbsp;
&nbsp;
<span class='action auto-recommend-live-hint-button auto-recommend-live-hint-active-button'>\n ").concat(ResourceManager.getString("plugin_auto_styler_change_another"), "</span>");
LiveHint.show(r, void 0, n, {

    canclose: !0,
    closeCallback: function() {

        var e = new HSApp.Util.Storage(HSFPConstants.PluginType.Autostyler);
        if (!e.get(k)  ||  "dirty"  ! ==   e.get(k)) {

            var a = {

                menuId: HSApp.Catalog.DataConfig.MenuIdEnum.styler,
                title: ResourceManager.getString("plugin_catalog_stylertemplates_more")
            };
        t._catalogPlugin.showMenuTooltip(a), e.set(k, "dirty")
    }
LiveHint.hide()
},
append: o
})
}
}
}, {

key: "_checkCurrentEnv",
value: function() {

    return this._app.activeEnvironmentId   == =  this._app.defaultEnvironmentId
}
}, {

key: "_productBuilder",
value: function(e) {

    var t = this._app.floorplan;
    this._designResult = e.map((function(e) {

        var a, n;
        return e.apply = "all", e.unit = e.unit  ||  "cm", e.area = HSApp.Util.UnitFormater.toAreaDisplayString(e.customizedRoom.roomArea, t.displayAreaUnit, t.displayAreaPrecisionDigits, !0), e.roomTypeName = null   == =  (a = m.default.roomTypeToAttribute_(e.customizedRoom.roomType))  ||  void 0   == =  a ? void 0 : a.values[0].value, e.roomStyleName = null   == =  (n = m.default.roomStyleToAttribute_(e.customizedRoom.roomStyle))  ||  void 0   == =  n ? void 0 : n.values[0].value, e.contentType = new HSCatalog.ContentType(e.contentType), e.creatorGuid = e.customizedRoom.creator, e.designId = e.customizedRoom.designId, e.roomId = e.customizedRoom.roomId, e
    }))
}
}, {

key: "showMaterialPickUpPage",
value: function(e) {

    var t = e.className  ||  "material-pick-up-page",
    a = document.querySelector(".".concat(t));
    if (!a) {

        var n = document.createElement("div");
        n.className = t, document.body.appendChild(n), a = n
    }!e.showPanel  &&  a ? (ReactDOM.unmountComponentAtNode(a), this._hadOpenMaterialPickUpPagePanel = !1) : (ReactDOM.render(React.createElement(y.default, e), a), this._hadOpenMaterialPickUpPagePanel = !0)
}
}, {

key: "hideMaterialPickUpPage",
value: function() {

    var e = document.querySelector(".material-pick-up-page");
    e  &&  this._hadOpenMaterialPickUpPagePanel  &&  (ReactDOM.unmountComponentAtNode(e), this._hadOpenMaterialPickUpPagePanel = !1)
}
}, {

key: "createPickupModel",
value: function(e, t) {

    this._inspirationLibraryHandler.createPickupModel(e, t)
}
}, {

key: "createPickupModelByRoomId",
value: function(e, t) {

    this._inspirationLibraryHandler.createPickIpModelByRoomId(e, t)
}
}, {

key: "getStrategyManager",
value: function() {

    return this._inspirationLibraryHandler.getStrategyManager()
}
}, {

key: "mergeSameIdsForIdMap",
value: function(e) {

    return this._inspirationLibraryHandler.mergeSameIdsForIdMap(e)
}
}]);
var e,
t
}()
}
