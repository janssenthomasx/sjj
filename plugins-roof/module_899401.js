/**
 * Module: module_899401
 * Original ID: 899401
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = a(n(796219)),
    o = a(n(751224)),
    i = a(n(797560)),
    s = a(n(684190)),
    l = a(n(999944)),
    u = a(n(126007)),
    c = a(n(474653)),
    d = a(n(713688)),
    p = a(n(690294)),
    f = a(n(258588)),
    g = a(n(696578)),
    h = n(11719),
    v = n(635589),
    m = n(518193),
    y = n(55766);

    function S(e, t) {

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

function b(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? S(Object(n), !0).forEach((function(t) {

        (0, i.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : S(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function _(e, t, n) {

    return t = (0, c.default)(t),
    (0, u.default)(e, C() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function C() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (C = function() {

    return !!e
})()
}
var k = n(325289),
P = function(e) {

    function t() {

        var e;
        return (0, s.default)(this, t),
        (e = _(this, t, [{

                name: "persistence plugin",
                description: "persist design for floorplan",
                dependencies: [HSFPConstants.PluginType.SignIn]
            }]))._handler = void 0,
    e.ServiceEnum = void 0,
    e.signalSaveStart = void 0,
    e.signalSaveSucceeded = void 0,
    e.signalSaveFailed = void 0,
    e.signalSaveCancel = void 0,
    e.signalSaveProcess = void 0,
    e.signalStartLoadingDesign = void 0,
    e.signalAutoSaveStart = void 0,
    e.signalAutoSaveSucceeded = void 0,
    e.signalAutoSaveProcess = void 0,
    e.signalAutoSaveFailed = void 0,
    e.signalMigrateDesignSaveSucceeded = void 0,
    e.signalAutoSaveChanged = void 0,
    e._autoSaveOn = void 0,
    e.OpenDesignHandler = void 0,
    e.app = void 0,
    e.currentInterval = void 0,
    e._scheduler = void 0,
    e.beforeunloadIgnoreFloorplanDirty = void 0,
    e._handler = new f.default(g.default),
    e.ServiceEnum = e._handler.ServiceEnum,
    e.signalSaveStart = e._handler.signalSaveStart,
    e.signalSaveSucceeded = e._handler.signalSaveSucceeded,
    e.signalSaveFailed = e._handler.signalSaveFailed,
    e.signalSaveCancel = e._handler.signalSaveCancel,
    e.signalSaveProcess = e._handler.signalSaveProcess,
    e.signalStartLoadingDesign = e._handler.signalStartLoadingDesign,
    e.signalAutoSaveProcess = e._handler.signalAutoSaveProcess,
    e.signalAutoSaveStart = e._handler.signalAutoSaveStart,
    e.signalAutoSaveFailed = e._handler.signalAutoSaveFailed,
    e.signalAutoSaveSucceeded = e._handler.signalAutoSaveSucceeded,
    e.signalMigrateDesignSaveSucceeded = e._handler.signalMigrateDesignSaveSucceeded,
    e.signalAutoSaveChanged = new v.HSCore.Util.Signal,
    e._autoSaveOn = !0,
    e.OpenDesignHandler = h.OpenDesignHandler,
    e.OpenDesignHandler.handler = e._handler,
    e.beforeunloadIgnoreFloorplanDirty = !1,
    e
}
return (0, p.default)(t, e),
(0, l.default)(t, [{

        key: "setBeforeunloadIgnoreFloorplanDirty",
        value: function(e) {

            this.beforeunloadIgnoreFloorplanDirty = e
        }
}, {

key: "isSaving",
value: function() {

    return this._handler.isSaving()
}
}, {

key: "isAutoSaving",
value: function() {

    return this._handler.isAutoSaving()
}
}, {

key: "saveWithOptions",
value: function(e) {

    var t = b(b({
    }, e), {
}, {

saveTraceId: ShortUUID.uuid()
});
return this._handler.callSave(t)
}
}, {

key: "save",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0],
    t = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1],
    n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2];
    return this._handler.save(e, n, t).catch((function() {

        return !1
    }))
}
}, {

key: "saveas",
value: function() {

    return g.default.debug("start saveas"), this.app.designMetadata.get("designId") ? this._handler.saveas() : this.save(void 0, !0)
}
}, {

key: "registerTaskService",
value: function(e, t, n) {

    this._handler.registerTaskService(e, t, n)
}
}, {

key: "unregisterTaskService",
value: function(e, t) {

    this._handler.unregisterTaskService(e, t)
}
}, {

key: "onActive",
value: function(e, n) {

    var a, r, o, i, s, l = this;
    (a = t, r = "onActive", o = this, i = 3, s = (0, d.default)((0, c.default)(1 & i ? a.prototype : a), r, o), 2 & i  &&  "function"  ==  typeof s ? function(e) {

        return s.apply(o, e)
    } : s)([e, n]);
var u = this.app = e.app;
this.currentInterval = u.appSettings.autoSaveInterval, u.cmdManager.signalCommandTerminated.listen((function() {

    l.autoSave()
})), u.transManager.signalUndoRedoStateChanged.listen((function() {

l.autoSave()
})), $(window).bind("beforeunload", (function() {

if (l.app.isFloorplanDirty  &&  !l.beforeunloadIgnoreFloorplanDirty) return ResourceManager.getString("popup_leave_message")
})), this._handler.init(u, this.OpenDesignHandler), u.appSettings.signalValueChanged.listen((function(e) {

l.onAppSettingsChanged(e)
}))
}
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "onAppSettingsChanged",
value: function(e) {

    "autoSaveInterval"   == =  e.data.fieldName  &&  (window.clearTimeout(this._scheduler), this._scheduler = void 0, this.currentInterval = e.data.value, this.autoSave())
}
}, {

key: "registerOpenPreTask",
value: function(e, t) {

    this.OpenDesignHandler.registerOpenPreTask(e, t)
}
}, {

key: "unregisterOpenPreTask",
value: function(e, t) {

    this.OpenDesignHandler.unregisterOpenPreTask(e, t)
}
}, {

key: "registerService",
value: function(e, t) {

    this._handler.registerService(e, t)
}
}, {

key: "unregisterService",
value: function(e) {

    this._handler.unregisterService()
}
}, {

key: "getService",
value: function(e) {

    return this._handler._getSaveService()
}
}, {

key: "registerDumpService",
value: function(e, t) {

    t instanceof m.HSApp.Interface.Save.ISaveProcess  &&  this._handler.registerDumpService(e, t)
}
}, {

key: "unregisterDumpService",
value: function(e) {

    this._handler.unregisterDumpService(e)
}
}, {

key: "getDumpServiceByKey",
value: function(e) {

    return this._handler.getDumpServiceByKey(e)
}
}, {

key: "getDumpServices",
value: function() {

    return this._handler.getDumpServices()
}
}, {

key: "isMyDesign",
value: function(e) {

    return this._handler.isMyDesign(e)
}
}, {

key: "saveFloorplan",
value: function(e, t, n) {

    return this._handler._saveFloorplan(e, t, n)
}
}, {

key: "execteActionWithCheckSavingStatus",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : "",
    n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : "";
    return this._handler.execteActionWithCheckSavingStatus(e, t, n)
}
}, {

key: "ensureSaved",
value: function(e, t) {

    var n = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2],
    a = !(arguments.length > 3  &&  void 0  ! ==   arguments[3])  ||  arguments[3];
    return g.default.debug("start ensureSaved"), this._handler.ensureSaved(e, t, n, a)
}
}, {

key: "open",
value: function() {
}
}, {

key: "checkRoomClosed",
value: function(e) {

    return this._handler.checkRoomClosed(e)
}
}, {

key: "updateDesignMeta",
value: function() {

    return g.default.debug("update design meta: " + JSON.stringify(this.app.designMetadata.toObject())), this._handler.updateDesignMeta()
}
}, {

key: "refreshDesignMeta",
value: function(e) {

    return g.default.debug("refresh design meta: designId = " + e), this._handler.refreshDesignMeta(e)
}
}, {

key: "setAutoSaveOn",
value: function(e) {

    this._autoSaveOn = e, !this._autoSaveOn  &&  this._scheduler  &&  (window.clearTimeout(this._scheduler), this._scheduler = void 0), this.signalAutoSaveChanged.dispatch({

        autoSaveOn: e
    })
}
}, {

key: "getAutoSaveOn",
value: function() {

    return this._autoSaveOn
}
}, {

key: "setAutoSaveAttribute",
value: function(e) {

    this._handler.setAutoSaveAttribute(e)
}
}, {

key: "autoCreate",
value: function() {

    var e = this;
    return this._handler.callSave({

        saveTraceId: k.uuid(),
        doRoomClosedCheck: !1,
        showLiveHint: !1,
        silent: !0,
        updateThumbnail: !0,
        isAutoCreate: !0,
        saveType: "save"
    }).catch((function() {

    e._handler.callAutoSave().then((function() {

        e.app.isFloorplanDirty = !1
    })), e.saveRemind()
}))
}
}, {

key: "saveRemind",
value: function() {

    var e = this,
    t = "&nbsp;
    &nbsp;
    <span class='action'>".concat(ResourceManager.getString("save_auto_remind_save_now"), "</span>"),
    n = ResourceManager.getString("save_auto_remind"),
    a = {

        status: LiveHint.statusEnum.canops,
        canclose: !0,
        append: t
    },
r = [function() {

        e.save()
    }];
LiveHint.show(n, void 0, r, a)
}
}, {

key: "autoSaveHistoryVersion",
value: function() {

    var e = this,
    t = "&nbsp;
    &nbsp;
    <span class='action'>".concat(ResourceManager.getString("save_auto_remind_save_now"), "</span>"),
    n = ResourceManager.getString("plugin_persistence_history_version_msg"),
    a = {

        status: LiveHint.statusEnum.canops,
        canclose: !0,
        append: t
    },
r = [function() {

        e.save()
    }];
LiveHint.show(n, 5e3, r, a)
}
}, {

key: "autoSave",
value: function() {

    var e = this,
    t = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0],
    n = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1],
    a = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 0;
    if (this._autoSaveOn) {

        var r = function() {

            var t = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0];
            if (e._autoSaveOn)
            if (e._scheduler = void 0, e.app.designMetadata.get("versionId")) e.autoSaveHistoryVersion();
            else if (e.app.cmdManager.current  &&  e.app.activeEnvironmentId  ! ==   HSFPConstants.Environment.CustomizedModeling  &&  e.app.activeEnvironmentId  ! ==   HSFPConstants.Environment.CustomizedPM  &&  e.app.activeEnvironmentId  ! ==   HSFPConstants.Environment.CadEditorEnv) e._scheduler = window.setTimeout((function() {

                r.call(e, t)
            }), 1e4);
        else {

            var a = e.app.designMetadata.get("designId");
            !e.app.isFloorplanDirty  ||  a  ||  e.isSaving()  ||  !e._handler.hasClosedRoom() ? (t  &&  e.app.isFloorplanDirty  &&  !a  &&  e.saveRemind(), (n  ||  e.app.isFloorplanDirty)  &&  e._handler.callAutoSave().then((function() {

                e.app.isFloorplanDirty = !1
            })).catch((function() {

            var e, t;
            (t = ResourceManager.getString(e)  ||  ResourceManager.getString("plugin_persistence_auto_save_failed_msg"))  &&  LiveHint.show(t, 3e3, null, {

                status: "warning"
            })
    }))) : e.autoCreate()
}
},
o = 6e4 * (this.currentInterval  ||  5);
if (t) return this._scheduler  &&  (window.clearTimeout(this._scheduler), this._scheduler = void 0), void(a > 0 ? this._scheduler = window.setTimeout((function() {

    r.call(e)
}), a) : r.call(this));
this.app.isFloorplanDirty  &&  (e._scheduler  ||  (e._scheduler = window.setTimeout((function() {

    r.call(e, !0)
}), o)))
}
}
}, {

key: "getHistories",
value: function(e) {

    return e ? NWTK.api.design.loadDesignVersions(e).then((function(e) {

        return e
    })) : Promise.resolve({

    versions: []
})
}
}, {

key: "getHistoriesByPage",
value: function(e) {

    return NWTK.api.design.loadDesignVersionsByPage(e)
}
}, {

key: "dumpServicesBeforeOpenDocument",
value: function(e, t) {

    var n = m.HSApp.App.getApp();
    this._handler.dumpServicesBeforeOpenDocument(n, e, t)
}
}, {

key: "openDumpServicesData",
value: function(e, t) {

    var n = m.HSApp.App.getApp();
    this._handler.openDumpServicesData(n, e, t)
}
}, {

key: "openDesign",
value: function(e, t) {

    var n, a = this,
    i = k.uuid(),
    s = m.HSApp.App.getApp(),
    l = adskUser.getUserSessionId(),
    u = m.HSApp.Util.Design.isReadOnly();
    u  &&  (l = "readonly"), log.info("".concat(i, "#Start loading design"), "HSApp.Io.Load", !0), this.execteActionWithCheckSavingStatus((function() {

        m.HSApp.UI.FullScreenLoading.show(ResourceManager.getString("load_product_start")), m.HSApp.Io.Request.Design.loadDesign(e, l, t).then(function() {

            var l = (0, o.default)(r.default.mark((function o(l) {

                var c, d, p;
                return r.default.wrap((function(r) {

                    for (;;) switch (r.prev = r.next) {

                        case 0:
                        if ("61cd47b78148"  ! ==   v.HSCore.Doc.FloorplanMeta.magic  ||  "u6tklt3u60yg"  ! ==   l.magic) {

                            r.next = 1;
                            break
                        }
                    a.OpenDesignHandler.openFPToolDesign(!1, e, "", !0, t), r.next = 5;
                    break;
                    case 1:
                    return n = v.HSCore.Doc.Metadata.getDesignMeta(e, l), c = n.userId, d = adskUser.guid, "ea"   == =  m.HSApp.Config.VERSION  ||  c   == =  d  ||  u  ||  a.OpenDesignHandler.jumpToDesignCaseDetail(e), p = m.HSApp.Util.Url.replaceParamsInUrl({

                        assetId: e,
                        versionID: t
                    }), m.HSApp.Util.Url.addWindowHistoryState("openhsitorydesign", n.designName, p), n = b(b({
                }, n), {
            }, {

            versionId: t
        }), r.next = 2, a._handler.dumpServicesBeforeOpenDocument(s, l, {

        isFpcollection: !1,
        designId: e
    });
case 2:
return r.next = 3, s.openDocument(l.data, n);
case 3:
return r.next = 4, a._handler.openDumpServicesData(s, l, {

    isFpcollection: !1,
    designId: e
});
case 4:
log.info("".concat(i, "#Success loading design"), "HSApp.Io.Load", !0);
case 5:
case "end":
return r.stop()
}
}), o)
})));
return function(e) {

    return l.apply(this, arguments)
}
}()).catch((function(t) {

var n, r;
log.info("".concat(i, "#Failed loading design"), "HSApp.Io.Load", !0), 9   == =  t.er  ||  null  !=  t  &&  null  ! ==   (n = t.ret)  &&  void 0  ! ==   n  &&  null  ! ==   (r = n.some)  &&  void 0  ! ==   r  &&  r.call(n, (function(e) {

    return e.includes("FAIL_BIZ_PERMISSION_DENIED")
})) ? a.OpenDesignHandler.jumpToDesignCaseDetail(e) : (log.error(t), hsw.plugin.loadingfeedback  &&  hsw.plugin.loadingfeedback.Handler.designloading(!0, "designerror")), m.HSApp.UI.FullScreenLoading.hide()
}))
}))
}
}, {

key: "getDesignJsonAsync",
value: function(e) {

    return this._handler.getDesignJsonAsync(e)
}
}, {

key: "dispatchStartLoadingDesignSignal",
value: function(e) {

    this._handler.signalStartLoadingDesign.dispatch(e)
}
}, {

key: "callUpdateDesign",
value: (n = (0, o.default)(r.default.mark((function e(t) {

    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.abrupt("return", this._handler.callUpdateDesign(t));
            case 1:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function(e) {

return n.apply(this, arguments)
})
}, {

key: "keepDesignMeta",
value: function() {

    return "true"   == =  m.HSApp.Util.Url.getQueryStrings().keepDesign  ||  (0, y.isHXRR)()
}
}]);
var n
}(m.HSApp.Plugin.IPlugin);
m.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.Persistence, P, (function() {
}))
}
