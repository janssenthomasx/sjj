/**
 * Module: module_196444
 * Original ID: 196444
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(420799)),
i = o(n(684190)),
r = o(n(999944)),
l = o(n(517268)),
s = n(635589);
t.default = function() {

    return (0, r.default)((function e(t) {

        var n = this;
        (0, i.default)(this, e), this.onHiddenModelRemoved = function() {

            n.updateHiddenModels()
        }, this.handler = t, this.app = HSApp.App.getApp()
}), [{

    key: "init",
    value: function() {

        this._signalHook = new s.HSCore.Util.SignalHook(this), this._contextSignalHook = new s.HSCore.Util.SignalHook(this), this.initDefaultStatus(), this._bindEvents(this.app)
    }
}, {

key: "_getItemOnDefaultToolbar",
value: function(e) {

    return this.handler._getItemOnDefaultToolbar(e)
}
}, {

key: "initDefaultStatus",
value: function() {

    if (this._getItemOnDefaultToolbar("toolBar_undo").disable(), this._getItemOnDefaultToolbar("toolBar_redo").disable(), this.app.appSettings.getViewItem("dimensionVisiable")) {

        var e = appSettingsUtil.dimensionType,
        t = "toolbar_viewOptions/toolbar_toggleDimension/setting_dim_".concat(e);
        this._getItemOnDefaultToolbar(t).setChecked(!0)
    } else this._getItemOnDefaultToolbar("toolbar_viewOptions/toolbar_toggleDimension/setting_dim_hide").setChecked(!0);
this._updateViewUI(), l.default.updateStatues(this)
}
}, {

key: "_bindEvents",
value: function(e) {

    var t = this,
    n = e.transManager,
    o = e.selectionManager;
    this._signalHook.listen(e.signalDocumentClosing, this._unbindDocEvents).listen(e.signalDocumentOpened, this._bindDocEvents).listen(n.signalUndoRedoStateChanged, (function() {

        n.canUndo() ? t._getItemOnDefaultToolbar("toolBar_undo").enable() : t._getItemOnDefaultToolbar("toolBar_undo").disable(), e.transManager.canRedo() ? t._getItemOnDefaultToolbar("toolBar_redo").enable() : t._getItemOnDefaultToolbar("toolBar_redo").disable()
    })).listen(o.signalSelectionChanged, this._onSelectionChange).listen(e.signalViewActivated, this._onViewChange).listen(e.signalPrimaryViewModeChanged, this._onViewChange).listen(e.signalEnvironmentActivated, this._onEnvironmentChange).listen(this.handler._signalToolbarChanged, this._onToolbarChanged).listen(e.transManager.signalUndone, this._onUndo).listen(e.transManager.signalRedone, this._onRedo).listen(adskUser.signalMerchentCustomizedConfigChanged, this._onMerchentCustomizedConfigChanged).listen(e.appSettings.signalValueChanged, this._onAppSettingsChanged);
var a = document.querySelector(".toolbarcontainer");
e.layoutMgr.register("ToolBar", a), e.layoutMgr.addConstrain("ArraySetting", "ToolBar", (function(e) {

    t.arrayPositionChange(e)
}))
}
}, {

key: "_onUndo",
value: function() {

    this.updateHiddenModels()
}
}, {

key: "_onRedo",
value: function() {

    this.updateHiddenModels()
}
}, {

key: "_bindDocEvents",
value: function() {

    this.app.appSettings.envSetting.reset(), this._updateViewUI(), this._unbindDocEvents();
    var e = this.app.floorplan;
    this._contextSignalHook.listen(e.signalFlagChanged, this.handler._onFloorplanFlagChanged.bind(this.handler)), this._contextSignalHook.listen(e.scene.signalActiveLayerChanged, this._onActiveLayerChanged), this._contextSignalHook.listen(e.scene.signalLayerDeleted, this._onLayerDeleted), this._onActiveLayerChanged()
}
}, {

key: "_unbindDocEvents",
value: function() {

    this._contextSignalHook.unlistenAll()
}
}, {

key: "_onSelectionChange",
value: function() {

    var e = this;
    window.runInUIThread ? runInUIThread((function() {

        l.default.updateToolbarStatus(e)
    }), {

    overridable: !0,
    taskId: "updateToolbarStatus",
    delayLimits: 40
}) : l.default.updateToolbarStatus(this)
}
}, {

key: "_onMerchentCustomizedConfigChanged",
value: function() {

    if (!adskUser.merchentCustomizedConfig.enableAutoRecommend) {

        var e = this.handler.getItem_("toolBar_assistant");
        e  &&  (e.remove("toolBar_assistant_folder_divider_for_auto_recommend"), e.remove("toolBar_auto_recommend"))
    }
}
}, {

key: "onToolbarUpdated",
value: function() {

    this.updateHiddenModels()
}
}, {

key: "clearAllHiddenModels",
value: function(e) {

    var t = this;
    this._setViewOptionBadgeCount(0), this.removeAllChildren("toolbar_viewOptions/toolbar_viewOptionsModel/toolbar_toggleHiddenModelList"), e  &&  Array.isArray(e)  &&  e.forEach((function(e) {

        e.signalRemoved.unlisten(t.onHiddenModelRemoved)
    }))
}
}, {

key: "removeAllChildren",
value: function(e) {

    if (e) {

        var t = this.handler.getActiveToolbar(),
        n = e.split("/").join("/"),
        o = t.getItem(n);
        if (o) {

            var i = o.getAllChildren();
            if (i)(0, a.default)(i).forEach((function(e) {

                o.remove(e.name)
            }))
    }
}
}
}, {

key: "updateHiddenModels",
value: function(e) {

    var t, n = this,
    o = HSApp.Util.Design.getHiddenModelsInEnv();
    this.clearAllHiddenModels(o), o.forEach((function(e) {

        e.signalRemoved.listen(n.onHiddenModelRemoved)
    }));
var a = o.length  ||  0;
if (null   == =  (t = this.handler.getItem_("toolbar_viewOptions/toolbar_viewOptionsModel/toolbar_toggleHiddenModelList"))  ||  void 0   == =  t  ||  t.setData({

    enable: a > 0
}), this.addHiddenModels(o), this._setViewOptionBadgeCount(a), this.isFirstTimeHideContent  &&  e) {

var i = this.handler.getItem_("toolbar_viewOptions/toolbar_viewOptionsModel");
i  &&  (i.setShowDynamicTooltip({

    placement: "bottom",
    title: ResourceManager.getString("plugin_view_hidden_model_tooltip"),
    trigger: "new",
    delayClose: 2e3,
    isShow: !0,
    type: "darkly",
    canRemove: !0,
    showDot: !0
}), setTimeout((function() {

i.setShowDynamicTooltip({

    isShow: !1
})
}), 2e3)), this.isFirstTimeHideContent = !1
}
}
}, {

key: "addHiddenModels",
value: function(e) {

    var t, n = this;
    if (Array.isArray(e)) e.forEach((function(e) {

        n.addHiddenModels(e)
    }));
else {

    var o = e.metadata,
    a = e.id,
    i = HSApp.App.getApp(),
    r = o  &&  o.name  ||  "";
    if (!HSApp.Util.Content.isDiyModel(e)  &&  r  ||  (r = "".concat(ResourceManager.getString("toolBar_hidden_model_diy"), "-").concat(a)), e instanceof s.HSCore.Model.Wall) r = "".concat(ResourceManager.getString("plugin_render_wallheight"), "-").concat(a);
    else if (e instanceof s.HSCore.Model.Opening) r = s.HSCore.Util.Content.isWallNiche(e) ? "".concat(ResourceManager.getString("plugin_render_wallniche"), "-").concat(a) : s.HSCore.Util.Content.isDoorOpening(e) ? "".concat(ResourceManager.getString("plugin_render_door"), "-").concat(a) : s.HSCore.Util.Content.isWindow(e) ? "".concat(ResourceManager.getString("plugin_render_window"), "-").concat(a) : "".concat(ResourceManager.getString("plugin_render_hole"), "-").concat(a);
    else if (e instanceof s.HSCore.Model.ParametricOpening) r = s.HSCore.Util.Content.isParametricDoor(e) ? "".concat(ResourceManager.getString("plugin_render_door"), "-").concat(a) : "".concat(ResourceManager.getString("plugin_render_window"), "-").concat(a);
    else if (e instanceof s.HSCore.Model.NCustomizedParametricRoof) {

        var l = i.pluginManager.getPlugin(HSFPConstants.PluginType.ParametricRoof);
        l  &&  (r = "".concat(l.handler.getNameByType({

            meta: o,
            roofType: e.parameters.roofType
        }), "-").concat(a))
}
e instanceof s.HSCore.Model.Group  &&  (r = e.displayName  ||  o.name), e.getProxyObject()  &&  null  ! ==   (t = e.getProxyObject())  &&  void 0  ! ==   t  &&  t.getName  &&  (r = e.getProxyObject().getName(e)  ||  o.name);
var c = {

    id: a,
    type: "checkbox",
    order: 200,
    name: a,
    onchange: function() {

        var t = HSApp.Util.Design.getHiddenModelsInEnv().length  ||  0,
        o = n.handler.getItem_("toolbar_viewOptions/toolbar_viewOptionsModel");
        1   == =  t  &&  o.collapse(), n.app.signalPropertyBarRefresh.dispatch();
        var a = HSApp.App.getApp().cmdManager,
        l = a.createCommand(HSFPConstants.CommandType.CmdUpdateFunctionComponentSize);
        a.execute(l);
        var c = [e];
        e instanceof s.HSCore.Model.Wall  &&  HSApp.Util.Content.getHideWallEntitys(e).forEach((function(e) {

            return c.push(e)
        }));
    var u = a.createCommand(HSFPConstants.CommandType.DisplayContents, [c, !0]);
    a.execute(u), a.complete(u), e.signalRemoved.unlisten(n.onHiddenModelRemoved), n.updateHiddenModels(), LiveHint.show(s.HSCore.Util.String.format(ResourceManager.getString("toolBar_hidden_model_display"), r), 1e3, null, {

        canclose: !0,
        status: "completed"
    }), i.userTrackLogger.push("toggleHiddenModelList", {

    description: "工具栏-显示个别隐藏: 模型 ".concat(r, " 已被显示"),
    group: HSFPConstants.LogGroupTypes.ViewOperation
})
},
label: r
};
this.handler.addItem_(c, "toolbar_viewOptions/toolbar_viewOptionsModel/toolbar_toggleHiddenModelList")
}
}
}, {

key: "_onViewChange",
value: function() {

    var e = HSApp.App.getApp().environmentManager.activeEnvironmentId;
    e  ! ==   HSFPConstants.Environment.Render  &&  e  ! ==   HSFPConstants.Environment.ManualLighting  &&  (this._updateViewUI(), this.app.activeEnvironment.activateToolbar())
}
}, {

key: "_onToolbarChanged",
value: function() {

    this._updateViewUI()
}
}, {

key: "_onEnvironmentChange",
value: function(e) {

    var t = e.data.newEnvironmentId;
    t   == =  HSFPConstants.Environment.TPZZCabinet  ||  t   == =  HSApp.App.getApp().defaultEnvironmentId  ||  t   == =  HSFPConstants.Environment.MoldingEnv  ||  t   == =  HSFPConstants.Environment.CandidateConfigureEnv  ||  t   == =  HSFPConstants.Environment.AddCartEnvV2  ||  t   == =  HSFPConstants.Environment.Elevation ? this.updateHiddenModels() : this.clearAllHiddenModels()
}
}, {

key: "_onActiveLayerChanged",
value: function() {

    this.isFirstTimeHideContent = !0, this._updateAlignLayerMenuItems(), this.updateHiddenModels()
}
}, {

key: "_onLayerDeleted",
value: function() {

    this._updateAlignLayerMenuItems()
}
}, {

key: "_updateAlignLayerMenuItems",
value: function() {

    var e = this.app.activeDocument.scene.activeLayer;
    this.handler.setItemData("toolBar_construction/toolBar_floorplan_alignLayers/toolBar_floorplan_alignToAboveLayer", "default", {

        enable: !!e.next
    }), this.handler.setItemData("toolBar_construction/toolBar_floorplan_alignLayers/toolBar_floorplan_alignToBelowLayer", "default", {

    enable: !!e.prev
})
}
}, {

key: "_setViewOptionBadgeCount",
value: function(e, t) {

    var n = e > 0 ? e : void 0;
    this.handler.setBadgeCount("toolbar_viewOptions", n, t), this.handler.setBadgeCount("toolbar_viewOptions/toolbar_viewOptionsModel", n, t), this.handler.setBadgeCount("toolbar_viewOptions/toolbar_viewOptionsModel/toolbar_toggleShowAll", n, t)
}
}, {

key: "_updateViewUI",
value: function() {

    var e = this.app.appSettings.getViewSetting();
    for (var t in e) this.handler.setViewOptionStatus(t)
}
}, {

key: "_onAppSettingsChanged",
value: function(e) {

    var t = e.data.fieldName;
    t in this.app.appSettings.getViewSetting()  &&  this.handler.setViewOptionStatus(t)
}
}, {

key: "arrayPositionChange",
value: function(e) {

    var t = "none"   == =  e.display;
    this.handler.showSecondToolbar(t)
}
}])
}()
}
