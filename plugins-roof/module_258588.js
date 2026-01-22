/**
 * Module: module_258588
 * Original ID: 258588
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(796219)),
o = a(n(751224)),
i = a(n(797560)),
s = a(n(684190)),
l = a(n(999944)),
u = a(n(967752)),
c = a(n(664072)),
d = a(n(101359)),
p = n(635589),
f = n(90850),
g = n(646316),
h = a(n(479474)),
v = n(810565),
m = n(518193),
y = n(11719),
S = n(500992);

function b(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function _(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? b(Object(n), !0).forEach((function(t) {

        (0, i.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : b(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var C = n(325289);
var k = function() {

    return (0, l.default)((function e(t) {

        (0, s.default)(this, e), this.ServiceEnum = void 0, this.signalSaveStart = void 0, this.signalSaveSucceeded = void 0, this.signalSaveCancel = void 0, this.signalSaveFailed = void 0, this.signalSaveProcess = void 0, this.signalStartLoadingDesign = void 0, this.signalAutoSaveStart = void 0, this.signalAutoSaveProcess = void 0, this.signalAutoSaveSucceeded = void 0, this.signalAutoSaveFailed = void 0, this.signalMigrateDesignSaveSucceeded = void 0, this._signalHook = void 0, this.logger = void 0, this.dumpServices = void 0, this.app = void 0, this.flagRefreshing = !1, this.SaveServiceClass = g.SaveService, this.saveService = void 0, this.autoSaveService = void 0, this._currentRunningAction = !1, this.ServiceEnum = d.default, this.signalSaveStart = new f.SaveSignal(this), this.signalSaveSucceeded = new f.SaveSignal(this), this.signalSaveCancel = new f.SaveSignal(this), this.signalSaveFailed = new f.SaveSignal(this), this.signalSaveProcess = new f.SaveSignal(this), this.signalStartLoadingDesign = new p.HSCore.Util.Signal(this), this.signalAutoSaveStart = new f.SaveSignal(this), this.signalAutoSaveFailed = new f.SaveSignal(this), this.signalAutoSaveSucceeded = new f.SaveSignal(this), this.signalAutoSaveProcess = new f.SaveSignal(this), this._signalHook = new p.HSCore.Util.SignalHook(this), this.signalMigrateDesignSaveSucceeded = new p.HSCore.Util.Signal(this), this.logger = t, this.dumpServices = new Map, this.getDumpServices = this.getDumpServices.bind(this)
    }), [{

        key: "isSaving",
        value: function() {

            return this.saveService.isSaving()
        }
}, {

key: "isAutoSaving",
value: function() {

    return this.autoSaveService.isSaving()
}
}, {

key: "setAutoSaveAttribute",
value: function(e) {

    this.autoSaveService.setAttribute(e)
}
}, {

key: "save",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0],
    t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1],
    n = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2];
    if (this.isSaving()) return Promise.resolve(!1);
    this.logger.debug("start save, doRoomClosedCheck = " + !!e);
    var a = {

        saveTraceId: C.uuid(),
        doRoomClosedCheck: e,
        silent: t,
        updateThumbnail: n,
        isSaveas: !1,
        saveType: u.default.getDesignId(this.app) ? "update" : "save"
    };
return this.callSave(a).catch((function() {

    return !1
}))
}
}, {

key: "saveas",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0],
    t = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1];
    this.logger.debug("start saveas");
    var n = {

        saveTraceId: C.uuid(),
        updateThumbnail: t,
        silent: e,
        isSaveas: !0,
        saveType: "saveas"
    };
return this.callSave(n)
}
}, {

key: "callSave",
value: function(e) {

    return e = _(_({
    }, {

    needUnderlay: !0,
    showLiveHint: !0,
    updateThumbnail: !0
}), e), this.saveService.save(e)
}
}, {

key: "callAutoSave",
value: function() {

    var e = this.app.designMetadata.get("designId");
    return this.autoSaveService.save({

        designId: e,
        saveTraceId: C.uuid()
    })
}
}, {

key: "setAutoSaveOn",
value: function() {
}
}, {

key: "unregisterService",
value: function() {
}
}, {

key: "registerTaskService",
value: function(e, t, n) {

    var a;
    null   == =  (a = this.saveService)  ||  void 0   == =  a  ||  a.registerService(e, t, n)
}
}, {

key: "unregisterTaskService",
value: function(e, t) {

    var n;
    null   == =  (n = this.saveService)  ||  void 0   == =  n  ||  n.unregisterService(e, t)
}
}, {

key: "initSaveService",
value: function(e) {

    return new e({

        getDumpServices: this.getDumpServices.bind(this),
        app: this.app,
        signalSaveStart: this.signalSaveStart,
        signalSaveProcess: this.signalSaveProcess,
        signalSaveFailed: this.signalSaveFailed,
        signalSaveSucceeded: this.signalSaveSucceeded,
        signalSaveCancel: this.signalSaveCancel
    })
}
}, {

key: "dumpServicesBeforeOpenDocument",
value: function(e, t, n) {

    var a = [];
    e.floorplan.ext  ||  (e.floorplan.ext = {
    });
var r = (null  ==  n ? void 0 : n.isFpcollection)  ||  !1,
o = null  ==  n ? void 0 : n.designId;
return this.dumpServices.forEach((function(e, n) {

    var i, s, l = (null  ==  t  ||  null   == =  (i = t.ext)  ||  void 0   == =  i ? void 0 : i[n])  ||  (null  ==  t ? void 0 : t[n]),
    u = null  ==  e  ||  null   == =  (s = e.beforeOpenDocument)  ||  void 0   == =  s ? void 0 : s.call(e, l, {

        isFpcollection: r,
        designId: o
    });
u instanceof Promise ? a.push(u) : a.push(Promise.resolve(!0))
})), Promise.all(a)
}
}, {

key: "openDumpServicesData",
value: function(e, t, n) {

    var a = [];
    e.floorplan.ext  ||  (e.floorplan.ext = {
    });
var r = (null  ==  n ? void 0 : n.isFpcollection)  ||  !1,
o = null  ==  n ? void 0 : n.designId;
return this.dumpServices.forEach((function(n, i) {

    var s, l, u = (null  ==  t  ||  null   == =  (s = t.ext)  ||  void 0   == =  s ? void 0 : s[i])  ||  (null  ==  t ? void 0 : t[i]),
    c = null  ==  n  ||  null   == =  (l = n.openDumpData)  ||  void 0   == =  l ? void 0 : l.call(n, u, {

        isFpcollection: r,
        designId: o
    });
null  !=  e  &&  e.floorplan  &&  (e.floorplan.ext[i] = u, c instanceof Promise ? a.push(c) : a.push(Promise.resolve(!0)))
})), Promise.all(a)
}
}, {

key: "initAutoSaveService",
value: function() {

    var e = {

        getDumpServices: this.getDumpServices.bind(this),
        app: this.app,
        signalSaveStart: this.signalAutoSaveStart,
        signalSaveProcess: this.signalAutoSaveProcess,
        signalSaveFailed: this.signalAutoSaveFailed,
        signalSaveSucceeded: this.signalAutoSaveSucceeded
    };
return new v.AutoSaveService(e)
}
}, {

key: "init",
value: function(e, t) {

    var n = this;
    this.app = e, this.registerService(d.default.SAVE, (function() {

        return n.SaveServiceClass
    })), this.autoSaveService = this.initAutoSaveService(), this.initSaveProcessPlugin(), this._signalHook.listen(this.app.signalMetadataChanged, this._onMetadataChanged).listen(this.app.signalDocumentOpening, this._onDocumentOpening).listen(this.app.signalDocumentOpened, this._onDocumentOpened).listen(this.signalSaveStart, (function() {

    n.flagRefreshing = !0, n.currentRunningAction = !0
})).listen(this.signalSaveSucceeded, (function() {

n.flagRefreshing = !1, n.currentRunningAction = !1
})).listen(this.signalSaveFailed, (function() {

n.flagRefreshing = !1, n.currentRunningAction = !1
})).listen(p.HSCore.Doc.DocumentManager.instance().signalMigrateStatus, (function(e) {

n._onMigrateFpUpgrade(e, t)
}))
}
}, {

key: "initSaveProcessPlugin",
value: function() {

    var e = this;
    h.default.forEach((function(t) {

        return new t({

            saveHandler: e
        })
}))
}
}, {

key: "registerService",
value: function(e, t) {

    var n = t(this.SaveServiceClass);
    this.SaveServiceClass = n, this.saveService = this.initSaveService(n)
}
}, {

key: "currentRunningAction",
get: function() {

    return this._currentRunningAction
},
set: function(e) {

    this._currentRunningAction = e
}
}, {

key: "execteActionWithCheckSavingStatus",
value: function(e, t, n) {

    var a = this;
    if (this.currentRunningAction) MessageBox.create(ResourceManager.getString("plugin_persistence_in_saving_msg"), [ResourceManager.getString("setting_ok")], 0, {

        title: "",
        disablemask: !0
    }).show();
else if (this.app.isFloorplanDirty) {

    var r = !1;
    MessageBox.create(n  ||  "", [ResourceManager.getString("msgbox_save_design_dont_and_thanks"), ResourceManager.getString("toolBar_save")], 1, {

        title: t  ||  ResourceManager.getString("toolBar_message"),
        disablemask: !0
    }).show((function(t) {

    0  ! ==   t ? 1   == =  t  &&  e(r) : a.save().then((function() {

        e(r = !0)
    }))
}))
} else e  &&  e()
}
}, {

key: "isMyDesign",
value: function(e) {

    return e.designMetadata.get("designId")  &&  u.default.isOwner()
}
}, {

key: "ensureSaved",
value: function(e, t) {

    var n = this,
    a = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2],
    r = !(arguments.length > 3  &&  void 0  ! ==   arguments[3])  ||  arguments[3];
    return this.logger.debug("start ensureSaved"), new Promise((function(o) {

        var i, s, l, u, c, d = m.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.CollaborateEdit);
        return null  !=  d  &&  null  ! ==   (i = d.isCollaborate)  &&  void 0  ! ==   i  &&  i.call(d)  ||  n.isMyDesign(n.app) ? (n.logger.debug("no need to save"), void o(!0)) : (n.logger.debug("ask for save first"), a ? void(e = e  ||  (s = ResourceManager.getString("plugin_save_design_first"), l = ResourceManager.getString("setting_ok"), u = ResourceManager.getString("cancel"), c = ResourceManager.getString("save_design"), MessageBox.create(s, [u, l], 1, {

            title: c,
            disablemask: !0
        }))).show((function(e) {

        0   == =  e ? (n.logger.debug("confirm save first"), o(n.save(!1, !1, r))) : -1   == =  e ? (n.logger.debug("cancel save first"), o(!1)) : 1   == =  e  &&  (n.logger.debug("cancel save first"), o(!1), t  &&  t())
    })) : (n.logger.debug("save do not show msgBox"), void o(n.save(!1, !0, r))))
}))
}
}, {

key: "open",
value: function() {
}
}, {

key: "updateDesignMeta",
value: function() {

    this.logger.debug("update design meta: " + JSON.stringify(this.app.designMetadata.toObject()))
}
}, {

key: "refreshDesignMeta",
value: function(e) {

    var t = this;
    return this.flagRefreshing = !0, this.logger.debug("refresh design meta: designId = " + e), this._getSaveService().refreshDesignMeta(e).then((function() {

        t.flagRefreshing = !1
    }))
}
}, {

key: "hasClosedRoom",
value: function() {

    var e = m.HSApp.App.getApp().floorplan.scene.activeLayer,
    t = [];
    return e.forEachRoom((function(e) {

        t.push(e)
    })), t.length > 0
}
}, {

key: "checkRoomClosed",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0],
    t = m.HSApp.App.getApp().floorplan.scene.activeLayer.walls,
    n = !0;
    Object.values(t).some((function(e) {

        return 0   == =  e.roomInfos.length
    }))  &&  (this.logger.debug("the room is not closed"), n = !1);
var a = n ? ResourceManager.getString("plugin_persistence_check_wall_closed_livehint_positive") : ResourceManager.getString("plugin_persistence_check_wall_closed_livehint_negative");
return !e  &&  LiveHint.show(a, 5e3, void 0, {

    canclose: !0
}), n
}
}, {

key: "_saveFloorplan",
value: function(e) {

    var t = this,
    n = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1],
    a = arguments.length > 2 ? arguments[2] : void 0,
    r = {

        needUnderlay: !0,
        showLiveHint: !0,
        updateThumbnail: !0
    };
return r.showLiveHint = n, this.currentRunningAction = !0, this._getSaveService().executeFloorplanSave(r, e, a).then((function(n) {

    return e.designMetadata.setValue("designId", n.id), t.currentRunningAction = !1, n
})).catch((function(e) {

throw t.currentRunningAction = !1, log.error(e), e
}))
}
}, {

key: "_getSaveService",
value: function() {

    return this.saveService
}
}, {

key: "_onDocumentOpening",
value: function() {

    this.flagRefreshing = !0
}
}, {

key: "_onDocumentOpened",
value: function() {

    this.flagRefreshing = !1
}
}, {

key: "_onMetadataChanged",
value: function(e) {

    if (!this.flagRefreshing) {

        var t = JSON.parse(JSON.stringify(e.data));
        if (t.meta = t.meta  ||  {
        }, delete t[p.HSCore.Doc.MetadataEnum.image3d], Object.prototype.hasOwnProperty.call(e.data, p.HSCore.Doc.MetadataEnum.image2d)) {

        var n = e.data[p.HSCore.Doc.MetadataEnum.image2d];
        Object.assign(t.meta, {

            image2d: {

                url: n
            }
    })
}
t.designName  &&  (t.name = t.designName, delete t.designName), void 0  ! ==   t.documentStatus  &&  (t.status = t.documentStatus, delete t.documentStatus);
var a = u.default.getDesignId(this.app),
r = u.default.getSessionId();
a  &&  r  &&  u.default.isOwner()  &&  m.HSApp.Io.Request.Design.updateDesignByAssetId(a, t)
}
}
}, {

key: "_onMigrateFpUpgrade",
value: function(e, t) {

    var n = this,
    a = t.migrateParams.isFpcollection,
    i = t.migrateParams.isOriginalAccessoryMigrate,
    s = m.HSApp.Util.Url.getQueryStrings(),
    l = e  &&  e.data  &&  e.data.success,
    u = this.app.designMetadata.get("designId");
    if (l) {

        if (!u  ||  a  ||  i  ||  1  ! ==   y.OpenDesignHandler.migrateParams.stage  ||  y.OpenDesignHandler.showDesignMigrateStage(2), !a  &&  !i  &&  !s.versionID  &&  u) {

            var c = function() {

                var e = (0, o.default)(r.default.mark((function e() {

                    var a;
                    return r.default.wrap((function(e) {

                        for (;;) switch (e.prev = e.next) {

                            case 0:
                            y.OpenDesignHandler.loadSuccessSignal.unlisten(c), a = n.app.designMetadata.get("image3d"), !n.app.designMetadata.get("threeDThumbnail")  &&  a  &&  n.app.designMetadata.set("threeDThumbnail", a), n.save(!1, !0, !1).then((function() {

                                if (n.signalMigrateDesignSaveSucceeded.dispatch(), y.OpenDesignHandler.migrateParams.originalAccessoryData) {

                                    var e = n.app.floorplan,
                                    r = e.designMetadata,
                                    o = y.OpenDesignHandler.migrateParams.originalAccessoryData.floorplan,
                                    s = o.designMetadata.get("designId");
                                    if (o.designMetadata.set("designId", ""), o.designMetadata.set("assetType", 7), o.designMetadata.set("mainAssetId", r.get("designId")), !o.designMetadata.get("threeDThumbnail")) {

                                        var l = o.designMetadata.get("image3d");
                                        l ? o.designMetadata.set("threeDThumbnail", l) : o.designMetadata.set("threeDThumbnail", a)
                                    }
                                var c = "migrate.design.save.fp.error",
                                d = "建筑结构升级-原始户型图转换成功之后保存失败",
                                p = n.app.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence),
                                f = function() {

                                    p.saveFloorplan(o, !1).then((function(t) {

                                        t ? (e.designMetadata.setValue("originalAccessoryAssetId", o.designMetadata.get("designId")), e.designMetadata.flush(), n._migrateSaveasSuccessLog(u, s, o.designMetadata.get("designId"))) : n._migrateSaveasErrorDialog(f, {

                                            lastDesignId: u,
                                            actionType: c,
                                            description: d,
                                            lastOriginalAccessoryAsset: s
                                        }), y.OpenDesignHandler.migrateParams.originalAccessoryData = null, setTimeout((function() {

                                        y.OpenDesignHandler.hiddenDesignMigrateStage()
                                    }), 3e3)
                            })).catch((function() {

                            n._migrateSaveasErrorDialog(f, {

                                lastDesignId: u,
                                actionType: c,
                                description: d,
                                lastOriginalAccessoryAsset: o.designMetadata.get("designId")
                            }), y.OpenDesignHandler.migrateParams.originalAccessoryData = null, y.OpenDesignHandler.hiddenDesignMigrateStage()
                    }))
            };
        f()
    } else n._migrateSaveasSuccessLog(u);
!i  &&  setTimeout((function() {

    y.OpenDesignHandler.hiddenDesignMigrateStage()
}), 3e3), t.migrateParams.result = null
})).catch((function() {

n._migrateSaveasErrorDialog(c, {

    lastDesignId: u,
    actionType: "migrate.design.saveas.error",
    description: "主体旧版方案升级新版另存为失败"
}), y.OpenDesignHandler.hiddenDesignMigrateStage()
}));
case 1:
case "end":
return e.stop()
}
}), e)
})));
return function() {

    return e.apply(this, arguments)
}
}();
y.OpenDesignHandler.loadSuccessSignal.listen(c)
}
} else {

y.OpenDesignHandler.hiddenDesignMigrateStage();
var d = "migrate_design_case_dialog_convert_v2_to_v3_failed",
p = "design",
f = [function() {

        y.OpenDesignHandler.openFPToolDesign(!0, u, "_blank", !0)
    }],
g = "&nbsp;
&nbsp;
<span class='action auto-recommend-live-hint-button auto-recommend-live-hint-normal-button'>".concat(ResourceManager.getString("migrate_design_case_dialog_convert_v2_to_v3_failed_btn"), "</span>");
"tpzz"   == =  this.app.appParams.biz  &&  (d = "migrate_tpzz_design_case_dialog_convert_v2_to_v3_failed", f = [], g = ""), a ? (d = "migrate_design_case_dialog_convert_v2_to_v3_fp_failed", f = [], g = "", p = "floorplan") : i  &&  (p = "originalAccessoryAsset");
var h = {

    status: LiveHint.statusEnum.warning,
    canclose: !0,
    append: g
};
LiveHint.show(ResourceManager.getString(d), void 0, f, h), this.app.errorLogger.push(d, {

    type: p,
    errorStack: new Error(d),
    description: ResourceManager.getString(d)
}), m.HSApp.Util.EventTrack.instance().api("/action/OpenDesign", {

success: !1,
time: Date.now(),
code: "ERROR",
migrateMsg: {

    type: p,
    isMigrateFp: !0,
    designId: u,
    description: ResourceManager.getString(d)
},
unique: !0
})
}
this.app.userTrackLogger.push("migrate.V2ToV3", {

    description: "旧版转新版".concat(l ? "成功" : "失败"),
    activeSectionName: "打开设计",
    activeSection: m.HSApp.Util.EventGroupEnum.FPCollection,
    clicksRatio: {

        id: "migrateV2ToV3",
        name: "设计方案V2转换V3",
        subItem: {

            id: "confirmMigrate",
            name: "确定转换",
            subItem: {

                id: l ? "migrateSuccuss" : "migrateFail",
                name: l ? "转换成功" : "转换失败"
            }
    }
}
}), t.setFPFlag(!1)
}
}, {

key: "_migrateSaveasSuccessLog",
value: function(e, t, n) {

    this.app.userTrackLogger.push("migrate.V2ToV3.success", {

        description: "",
        argInfo: {

            lastDesignId: e,
            lastOriginalAccessoryAsset: t  ||  "",
            curOriginalAccessoryAsset: n  ||  ""
        }
})
}
}, {

key: "_migrateSaveasErrorDialog",
value: function(e, t) {

    var n = this;
    setTimeout((function() {

        LiveHint.hide()
    }), 1500), MessageBox.create(ResourceManager.getString("migrate_design_case_dialog_convert_v2_to_v3_saveas_failed"), [ResourceManager.getString("cancel"), ResourceManager.getString("migrate_design_case_dialog_convert_v2_to_v3_saveas_failed_btn")], 1, {

    title: ResourceManager.getString("migrate_design_case_dialog_convert_v2_to_v3_saveas_failed_title"),
    disablemask: !1
}).show((function(t) {

0   == =  t ? e() : (n.app.pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom).cancelSingleRoom(), n.execteActionWithCheckSavingStatus((function() {

    n.app.clearAutoSave();
    var e = document.getElementById("totalOverlay");
    e  &&  (e.style.display = "none"), onNewDocument(), y.OpenDesignHandler.emptyUrlPath()
}), "", ""))
})), this.app.errorLogger.push(t.actionType, {

description: t.description,
argInfo: {

    lastDesignId: t.lastDesignId,
    lastOriginalAccessoryAsset: t.lastOriginalAccessoryAsset  ||  ""
}
})
}
}, {

key: "registerDumpService",
value: function(e, t) {

    this.dumpServices.set(e, t)
}
}, {

key: "unregisterDumpService",
value: function(e) {

    this.dumpServices.delete(e)
}
}, {

key: "getDumpServiceByKey",
value: function(e) {

    return this.dumpServices.get(e)
}
}, {

key: "getDumpServices",
value: function() {

    return this.dumpServices
}
}, {

key: "getDesignJsonAsync",
value: function(e) {

    var t = this;
    return c.default.getDataWithDumpData((function() {

        return t.app.floorplan.saveToJSON({

            ignoreMixPaintTextureURI: !0
        })
}), this.getDumpServices()).then((function(t) {

var n = t.data,
a = t.ext;
if (e) {

    var r = _(_({
    }, n), {
}, {

ext: a
});
return r.ext = a, {

    designJson: r
}
}
return {

    designJson: n,
    ext: a
}
}))
}
}, {

key: "closeUpdateDesignModal",
value: function(e) {

    var t = e.key,
    n = "update-design-modal-".concat(t);
    S.Modal.close(n)
}
}, {

key: "callUpdateDesignModal",
value: function(e) {

    var t = e.key,
    n = e.content,
    a = e.onOk,
    r = e.onCancel,
    o = e.onClose,
    i = "update-design-modal-".concat(t),
    s = !!localStorage.getItem(i);
    s ? a() : S.Modal.basic({

        key: i,
        title: ResourceManager.getString("update_design_title"),
        content: n,
        hideOkButton: !1,
        hideCancelButton: !1,
        okButtonContent: ResourceManager.getString("update_design_sure"),
        cancelButtonContent: ResourceManager.getString("update_design_cancel"),
        closable: !0,
        closeByOkButton: !1,
        closeByCancelButton: !1,
        enableCheckbox: !0,
        containerClassName: "update-design-modal",
        checkbox: {

            checkboxText: ResourceManager.getString("update_design_not_remind"),
            checkState: s,
            callback: function(e) {

                s = e
            }
    },
onOk: function() {

    s  &&  localStorage.setItem(i, "true"), null  ==  a  ||  a()
},
onClose: function() {

    null  ==  o  ||  o()
},
onCancel: function() {

    null  ==  r  ||  r()
}
})
}
}, {

key: "callUpdateDesign",
value: (e = (0, o.default)(r.default.mark((function e(t) {

    var n, a, i, s, l, c = this;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (n = t.key, a = t.content, i = u.default.getDesignId(this.app), s = this.app.isFloorplanDirty, i  ||  s) {

                e.next = 1;
                break
            }
        return this.closeUpdateDesignModal({

            key: n
        }), e.abrupt("return", {

        continue: !0
    });
case 1:
return l = this.save.bind(this), e.abrupt("return", new Promise((function(e, t) {

    var i;
    c.callUpdateDesignModal({

        key: n,
        content: a,
        onOk: (i = (0, o.default)(r.default.mark((function t() {

            var a;
            return r.default.wrap((function(t) {

                for (;;) switch (t.prev = t.next) {

                    case 0:
                    if (s) {

                        t.next = 1;
                        break
                    }
                return c.closeUpdateDesignModal({

                    key: n
                }), t.abrupt("return", e({

                continue: !0
            }));
        case 1:
        return t.next = 2, l();
        case 2:
        a = t.sent, c.closeUpdateDesignModal({

            key: n
        }), !1  ! ==   a  &&  "cancel"  ! ==   a.status  &&  "error"  ! ==   a.status  ||  e({

        continue: !1
    }), "success"   == =  a.status  &&  e({

    continue: !0
});
case 3:
case "end":
return t.stop()
}
}), t)
}))), function() {

return i.apply(this, arguments)
}),
onCancel: function() {

    c.closeUpdateDesignModal({

        key: n
    }), e({

    continue: !1
})
},
onClose: function() {

    c.closeUpdateDesignModal({

        key: n
    }), e({

    continue: !1
})
}
})
})));
case 2:
case "end":
return e.stop()
}
}), e, this)
}))), function(t) {

return e.apply(this, arguments)
})
}]);
var e
}();
t.default = k
}
