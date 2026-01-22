/**
 * Module: module_129567
 * Original ID: 129567
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(1425)),
l = a(n(680663)),
s = a(n(509274)),
c = a(n(454719)),
u = a(n(123327)),
p = a(n(421726)),
d = a(n(223777)),
g = a(n(958644)),
f = a(n(10662)),
m = (n(762282), n(125058)),
h = n(994616),
y = n(957050),
v = n(917600),
C = [new c.default,
    new u.default,
    new p.default,
    new d.default,
    new g.default],
_ = [HSFPConstants.CommandType.MoveCamera3D,
    HSFPConstants.CommandType.MoveContent,
    HSFPConstants.CommandType.PlaceProduct,
    HSFPConstants.CommandType.PointSelect,
    HSFPConstants.CommandType.ResizeContents,
    HSFPConstants.CommandType.ResizeWalls,
    HSFPConstants.CommandType.MixPaint.MoveWaterJetTile,
    HSFPConstants.CommandType.TileProcess.ChangeChamfer,
    HSFPConstants.CommandType.MoveCustomizedPMInstanceModel];
t.default = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e)
    }), [{

        key: "init_",
        value: function(e, t, n) {

            this._app = e, this._signalAPIObject = t, this._statusBarPlugin = n[HSFPConstants.PluginType.StatusBar], this._cmdMgr = e.cmdManager, this._selectionMgr = e.selectionManager, this._ui = new r.default, this._signalHook = new HSCore.Util.SignalHook(this), this._addSignalHooks(), this._isHidden = !1, this._needRefresh = !0, this._enabledRefresh = !0, this._updatingItemsMap = new Map, this.hidePropertyBarItemsForWeb = !1, this.hideStatusBarItemsForWeb = !0, this._customizedModelingEnvironment = !1, e.transManager.register(HSFPConstants.RequestType.ChangeRoomType, f.default), C.forEach((function(a) {

                return a.init_(e, t, n)
            })), HSApp.Util.AppTip.setCollector(this), this._tooltipHandler = new s.default, this._cacheEntityID = void 0
    }
}, {

key: "_addSignalHooks",
value: function() {

    var e = this._app,
    t = this._cmdMgr,
    n = this._app.transManager,
    a = this._selectionMgr,
    o = this._signalAPIObject,
    i = this._ui,
    r = this._signalHook;
    r.listen(a.signalHighlightChanged, this._onHighlightChanged).listen(a.signalSelectionChanged, this._onSelectionChanged).listen(t.signalCommandTerminated, this._onCommandTerminated).listen(n.signalUndone, this._onUndoRedoRequestDone).listen(n.signalRedone, this._onUndoRedoRequestDone).listen(e.signalOpenNewDocument, this._onOpenNewDocument).listen(e.signalDocumentOpened, this.onDocumentOpened).listen(e.signalEnvironmentActivated, this._onEnvironmentActivated).listen(e.environmentManager.signalEnvironmentResumed, this._onEnvironmentActivated).listen(e.signalPrimaryViewModeChanged, this._onViewChanged);
    e.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog);
    r.listen(i.signalSizeGrow, (function() {

        o.signalContralPopup.dispatch({
        })
})), r.listen(this._statusBarPlugin.signalSizeGrow, (function() {

o.signalContralPopup.dispatch({
})
}))
}
}, {

key: "onDocumentOpened",
value: function() {

    this._doRefresh(!0)
}
}, {

key: "uninit_",
value: function() {

    this._signalHook.unlistenAll(), C.forEach((function(e) {

        return e.uninit_()
    }))
}
}, {

key: "onCustomizedModelingEnvironmentChanged",
value: function(e) {

    this._customizedModelingEnvironment = e, this._refresh(void 0, {

        refreshStatusBar: !0
    })
}
}, {

key: "getStatusBarControlById_",
value: function(e) {

    var t = this._ui.getStatusBarControlById_(e);
    return t  ||  (t = this._statusBarPlugin.getItemById(e)), t
}
}, {

key: "_generateUnitDropDownItm",
value: function() {

    return C[0].generateUnitDropDownItm_()
}
}, {

key: "update_",
value: function(e) {

    var t = this;
    e  &&  e.forEach((function(e) {

        e.id  &&  t._updatingItemsMap.set(e.id, e)
    }))
}
}, {

key: "show_",
value: function() {

    this._enabledRefresh = !0, this._isHidden = !1, this._customizedModelingEnvironment ? (this._ui.show_(), this._statusBarPlugin.hide()) : (this._statusBarPlugin.show(), this._ui.hide_()), this._refresh()
}
}, {

key: "hide_",
value: function() {

    var e = !(arguments.length > 0  &&  void 0  ! ==   arguments[0])  ||  arguments[0];
    this._enabledRefresh = !1, this._isHidden = !!e, this._ui.hide_(), this._statusBarPlugin.hide(), this._signalAPIObject.signalRetiringStatusBar.dispatch()
}
}, {

key: "willShowPropertyBarItemsForWeb_",
value: function() {

    return !this.hidePropertyBarItemsForWeb
}
}, {

key: "showStatusBarItemsForWeb_",
value: function() {

    this.hideStatusBarItemsForWeb = !1
}
}, {

key: "hideStatusBarItemsForWeb_",
value: function() {

    this.hideStatusBarItemsForWeb = !0
}
}, {

key: "willShowStatusBarItemsForWeb_",
value: function() {

    return !this.hideStatusBarItemsForWeb
}
}, {

key: "debugGetStatusBarShowingItems_",
value: function() {

    return this._showingItems
}
}, {

key: "_onHighlightChanged",
value: function(e) {

    l.default.debug("highlight changed"), this._tooltipHandler.handleHighlight(e)
}
}, {

key: "_onSelectionChanged",
value: function(e) {

    var t = this;
    l.default.debug("select changed"), this._tooltipHandler.handleSelection(e);
    var n = e.data,
    a = void 0;
    n  &&  n.newEntities  &&  (a = n.newEntities[0]), a  &&  a.id  ! ==   this._cacheEntityID ? (this._refresh(void 0, {

        refreshStatusBar: !1,
        refreshLayerEditBar: !1,
        updateHeight: !0
    }), this._cacheEntityID = a.id) : a  ||  (this._refresh(void 0, {

    refreshStatusBar: !1,
    refreshLayerEditBar: !1,
    updateHeight: !0
}), this._cacheEntityID = void 0);
var o = "selectEntityHostChange";
this._signalHook.unlistenGroup(o), a  &&  (HSCore.Util.Content.isSlabNiche(a)  ||  a instanceof HSCore.Model.Window)  &&  this._signalHook.listen(a.signalHostChanged, (function() {

    t._refresh(void 0, {

        refreshStatusBar: !1,
        refreshLayerEditBar: !1,
        updateHeight: !0
    })
}), o)
}
}, {

key: "_onPaveSelectionChanged",
value: function(e) {

    this._refresh(void 0, {

        refreshStatusBar: !1,
        refreshLayerEditBar: !1,
        updateHeight: !0
    })
}
}, {

key: "_onCommandTerminated",
value: function(e) {

    l.default.debug("command Terminated"), this._tooltipHandler.handleCmdTerminate(e);
    var t = e  &&  e.data  &&  e.data.cmd;
    if (t) {

        var n = t.type,
        a = _.includes(n);
        !a  &&  [HSFPConstants.CommandType.Composite].includes(n)  &&  Array.isArray(t.subs)  &&  (a = !!t.subs.some((function(e) {

            return _.includes(e.type)
        })));
    var o = n  &&  n   == =  HSFPConstants.CommandType.CustomizedTiles;
    a  ||  this._refresh(void 0, {

        refreshStatusBar: !1,
        updateHeight: o
    })
}
}
}, {

key: "_onUndoRedoRequestDone",
value: function(e) {

    var t = !1;
    e  &&  e.data  &&  e.data.request  &&  e.data.request.type   == =  HSFPConstants.RequestType.UpdateUnderlay  &&  (t = !0), this._refresh(void 0, {

        refreshStatusBar: t
    })
}
}, {

key: "_onOpenNewDocument",
value: function() {

    this._showingItems  &&  (this._showingItems = this._showingItems.filter((function(e) {

        return "cameraSwitchWidget"  ! ==   e.id
    })))
}
}, {

key: "_onEnvironmentActivated",
value: function(e) {

    l.default.debug("environment activated"), this._refresh()
}
}, {

key: "_onViewChanged",
value: function() {

    l.default.debug("switch view"), this._refresh()
}
}, {

key: "_refresh",
value: function(e, t) {

    var n = this;
    window.runInUIThread ? runInUIThread((function() {

        n._refreshImmediate(e, t)
    }), {

    overridable: !0,
    delayLimits: 40,
    taskId: "contexualtool.refresh"
}) : this._refreshImmediate(e, t)
}
}, {

key: "_refreshImmediate",
value: function(e, t) {

    this._needRefresh = void 0   == =  e  ||  e, !0   == =  this._needRefresh ? this._doRefresh(this._needRefresh, t) : this._updatingItemsMap.size > 0  &&  this._doUpdate(Array.from(this._updatingItemsMap.values())), this._needRefresh = !1, this._updatingItemsMap.clear()
}
}, {

key: "_doRefresh",
value: function(e, t) {

    var n = this;
    this._signalAPIObject.signalRetiringStatusBar.dispatch();
    var a = [],
    o = [],
    i = [],
    r = [],
    l = [],
    s = function() {

        return a.length > 0  ||  o.length > 0  ||  i.length > 0
    },
c = this._app.activeView;
if (this._cmdMgr.getRunningCommands().some((function(e) {

    return n._signalAPIObject.signalPopulateCommandStatusBar.dispatch({

        menuItems: a,
        leftItems: o,
        rightItems: i,
        rightPropertyItems: r,
        ignoredItemIds: l,
        view: c,
        cmd: e,
        option: t
    }), s()
})), !s()) {

var u, p = this._app.activeEnvironment;
null   == =  (u = p.populateStatusBarData)  ||  void 0   == =  u  ||  u.call(p, {

    menuItems: a,
    leftItems: o,
    rightItems: i,
    rightPropertyItems: r,
    ignoredItemIds: l,
    view: c,
    environment: p,
    option: t
})
}
if (!s()) {

    var d = this._selectionMgr.selected(!1),
    g = d.map((function(e) {

        return e.entity
    }));
this._signalAPIObject.signalPopulateStatusBar.dispatch({

    menuItems: a,
    leftItems: o,
    rightItems: i,
    rightPropertyItems: r,
    ignoredItemIds: l,
    view: c,
    selection: d,
    selectedEntities: g,
    sourceEvt: e,
    option: t
})
}
this._showMenuItems(a, o, i, l, t)
}
}, {

key: "_dealBottomMenuItems",
value: function(e, t, n, a) {

    e.push(this.getHelpTipsItem()), e.xInsertCollection(0, t), e.xPushCollection(n);
    var o = a.map((function(e) {

        return e instanceof RegExp ? e : new RegExp(e)
    }));
if ((e = e.filter((function(e) {

    var t = e.id;
    return !t  ||  !o.some((function(e) {

        return e.test(t)
    }))
}))).forEach((function(e, t) {

void 0   == =  e.order  &&  (e.order = 1e3 + t)
})), e.sort((function(e, t) {

return e.order - t.order
})), this._app.activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedModeling) {

var i = e.length;
if (e[i - 1]  &&  "label"   == =  e[i - 1].type  &&  e[i - 1].data.text  &&  e[i - 2]  &&  !["image", "arrowdivider", "dropdownlist"].includes(e[i - 2].type)) {

    var r = {

        type: PropertyBarControlTypeEnum.divider,
        data: {

            className: "plugin_customizedModeling_tool_divider"
        }
};
e.xInsert(i - 1, r)
}
}
return e
}
}, {

key: "_filterAndSortItems",
value: function(e, t) {

    var n = t.map((function(e) {

        return e instanceof RegExp ? e : new RegExp(e)
    }));
return (e = e.filter((function(e) {

    var t = e.id;
    return !t  ||  !n.some((function(e) {

        return e.test(t)
    }))
}))).forEach((function(e, t) {

void 0   == =  e.order  &&  (e.order = 1e3 + t)
})), e.sort((function(e, t) {

return e.order - t.order
})), e
}
}, {

key: "_showBottomMenuItems",
value: function(e, t, n, a) {

    if (this._enabledRefresh)
    if (this._customizedModelingEnvironment) {

        this._statusBarPlugin.hide(), e = this._dealBottomMenuItems(e, t, n, a);
        var o = !1;
        if (this._showingItems  &&  this._showingItems.length   == =  e.length) {

            o = !0;
            for (var i = 0, r = e.length; i < r; i++)
            if (e[i].id  ! ==   this._showingItems[i].id) {

                o = !1;
                break
            }
    }
if (this._showingItems = e.map((function(e) {

    return {

        id: e.id,
        type: e.type,
        order: e.order
    }
})), o  &&  !this.mustRefresh) return void this._doUpdate(e);
this._ui.redraw_(e), this._isHidden  &&  this._ui.hide_(), this.mustRefresh = !1
} else t = this._filterAndSortItems(t, a), e = this._filterAndSortItems(e, a), n = this._filterAndSortItems(n, a), this._ui.hide_(), this._statusBarPlugin.update(t, e, n), this._isHidden  &&  this._statusBarPlugin.hide(), this.mustRefresh = !1
}
}, {

key: "_showMenuItems",
value: function(e, t, n, a, o) {

    (!o  ||  o  &&  o.refreshStatusBar)  &&  this._showBottomMenuItems(e, t, n, a)
}
}, {

key: "getHelpTipsItem",
value: function(e) {

    return this._tooltipHandler.getHelpTipsItem(e)
}
}, {

key: "setTip",
value: function(e, t) {

    this._tooltipHandler.setTip(e, t);
    var n = this.getHelpTipsItem(e);
    this._doUpdate([n])
}
}, {

key: "getTip",
value: function() {

    return this._tooltipHandler.getTip()
}
}, {

key: "clearTip",
value: function(e) {

    this._tooltipHandler.clearTip(e)
}
}, {

key: "_doUpdate",
value: function(e) {

    var t = this;
    e  &&  e  &&  e.forEach((function(e) {

        var n = t.getStatusBarControlById_(e.id);
        n  &&  (n.update ? n.update(e.data) : assert.error("control: ".concat(e.type, " does not support update() method yet")))
    }))
}
}, {

key: "disableAllHookups",
value: function() {

    this._signalHook  &&  this._signalHook.unlistenAll()
}
}, {

key: "enableAllHookups",
value: function() {

    this._signalHook  &&  this._addSignalHooks()
}
}, {

key: "_setWallSettingItems",
value: function() {

    var e = this,
    t = function(e, t) {

        return "number"  ==  typeof e  &&  "number"  ==  typeof t ? !HSCore.Util.Math.nearlyEquals(e, t) : e  ! ==   t
    },
n = function() {

    var t = e._app.floorplan.global_wall_height3d;
    return e._app.floorplan.scene.activeLayer  &&  (t = e._app.floorplan.scene.activeLayer.height), t
},
a = [{

        type: PropertyBarControlTypeEnum.divider,
        order: 250
    }, {

    id: "lockWall",
    type: PropertyBarControlTypeEnum.toggleButton,
    order: 260,
    data: {

        label: ResourceManager.getString("plugin_setting_lockwall"),
        checkedChildren: ResourceManager.getString("button_toggle_on"),
        unCheckedChildren: ResourceManager.getString("button_toggle_off"),
        value: this._app.floorplan.isWallFreezed,
        onValueChange: function(n) {

            if (t(e._app.floorplan.isWallFreezed, n)) {

                var a = e._app.cmdManager,
                o = a.createCommand(HSFPConstants.CommandType.ChangeWallFreezed, [e._app.floorplan, n]);
                a.execute(o, n), a.complete()
            }
    },
disabled: !1
}
}, {

type: PropertyBarControlTypeEnum.divider,
order: 270,
data: {

    className: "padding-hdivider"
}
}, {

id: "setGlobalHeight",
type: PropertyBarControlTypeEnum.lengthInput,
order: 280,
data: {

    label: "".concat(ResourceManager.getString("setting_global_height")),
    labelPosition: "left",
    name: "setGlobalHeight",
    className: "width-input-control",
    value: n(),
    options: {

        displayDigits: this._app.floorplan.displayLengthPrecisionDigits,
        rules: {

            range: {

                min: HSConstants.Constants.MIN_WALL_3D_HEIGHT,
                max: HSConstants.Constants.MAX_WALL_3D_HEIGHT
            },
        positiveOnly: !0
    },
includeUnit: !0,
readOnly: !1
},
onValueChange: function(a) {

    var o = a.detail.value;
    t(o, n())  &&  function(t) {

        var n = e._app.cmdManager,
        a = e._app.floorplan.scene.activeLayer;
        if (a) {

            var o = n.createCommand(HSFPConstants.CommandType.ChangeLayerHeight, [e._app, a, t]);
            n.execute(o), n.complete()
        } else {

        var i = n.createCommand(HSFPConstants.CommandType.ChangeGlobalHeight, [e._app.floorplan]);
        n.execute(i, t), n.complete()
    }
}(o)
}
}
}, {

type: PropertyBarControlTypeEnum.divider,
order: 290,
data: {

    className: "padding-hdivider"
}
}, {

id: "setGlobalWidth",
type: PropertyBarControlTypeEnum.lengthInput,
order: 300,
data: {

    label: "".concat(ResourceManager.getString("setting_global_width")),
    labelPosition: "left",
    name: "setGlobalWidth",
    className: "width-input-control",
    value: this._app.floorplan.globalWallWidth,
    options: {

        displayDigits: this._app.floorplan.displayLengthPrecisionDigits,
        rules: {

            range: {

                min: HSConstants.Constants.MIN_WALL_THICKNESS,
                max: HSConstants.Constants.MAX_WALL_THICKNESS
            },
        positiveOnly: !0
    },
includeUnit: !0,
readOnly: !1
},
onValueChange: function(n) {

    var a = n.detail.value;
    t(a, e._app.floorplan.globalWallWidth)  &&  function(t) {

        var n = e._app.cmdManager,
        a = n.createCommand(HSFPConstants.CommandType.ChangeGlobalWidth, [e._app]);
        n.execute(a, t), n.complete()
    }(a)
}
}
}],
o = this._app.appSettings.isSingleRoomMode,
i = HSApp.App.getApp().appParams.multiLayer;
if ((adskUser.is3dGeneralWhitelist  ||  i)  &&  !o) {

    var r = [{

            type: PropertyBarControlTypeEnum.divider,
            order: 310,
            data: {

                className: "padding-hdivider"
            }
    }, {

    id: "setSlabThickness",
    type: PropertyBarControlTypeEnum.lengthInput,
    order: 320,
    data: {

        label: "".concat(ResourceManager.getString("setting_slab_thickness")),
        labelPosition: "left",
        name: "setSlabThickness",
        className: "slab-thickness-input-control",
        value: this._app.floorplan.scene.activeLayer.slabThickness,
        options: {

            displayDigits: this._app.floorplan.displayLengthPrecisionDigits,
            rules: {

                range: {

                    min: HSConstants.Constants.MIN_WALL_THICKNESS,
                    max: HSConstants.Constants.MAX_WALL_THICKNESS
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
onValueChange: function(n) {

    var a = n.detail.value,
    o = e._app.floorplan.scene.activeLayer;
    t(a, o.slabThickness)  &&  function(t, n) {

        var a = e._app.cmdManager,
        o = a.createCommand(HSFPConstants.CommandType.ChangeLayerThickness, [e._app, t, n]);
        a.execute(o), a.complete()
    }(o, a)
}
}
}, {

type: PropertyBarControlTypeEnum.divider,
order: 330,
data: {

    className: "padding-hdivider"
}
}, {

id: "clearAllCall-imageTextButton",
type: PropertyBarControlTypeEnum.ImageTextButton,
order: 340,
data: {

    className: "clear-all-wall",
    label: ResourceManager.getString("setting_clear_all_wall"),
    normalSrc: y,
    hoverSrc: v,
    clickSrc: v,
    tooltips: "",
    labelPosition: "right",
    onclick: function() {

        MessageBox.create(ResourceManager.getString("plugin_layer_edit_delete_wall_msgBox_tip"), [ResourceManager.getString("cancel"), ResourceManager.getString("confirm")], 1, {

            title: "",
            disablemask: !0,
            dontShowAgain: !1
        }).show((function(t) {

        1  ! ==   t  &&  0   == =  t  &&  function() {

            var t = e._app.cmdManager,
            n = e._app.floorplan.scene.activeLayer;
            HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.MultiLayer, "clear_walls_event");
            var a = t.createCommand(HSFPConstants.CommandType.CleanupLayer, [n]);
            t.execute(a), t.complete(a)
        }()
}))
}
}
}, {

id: "editSlab-imageTextButton",
type: PropertyBarControlTypeEnum.ImageTextButton,
order: 350,
data: {

    className: "edit-slab btn-margin",
    label: ResourceManager.getString("setting_edit_slab"),
    normalSrc: m,
    hoverSrc: h,
    clickSrc: h,
    tooltips: "",
    labelPosition: "right",
    onclick: function() {

        var t;
        t = e._app.floorplan.scene.activeLayer, Object.values(t.floorSlabs).length < 1 ? LiveHint.show(ResourceManager.getString("ngwall_defineroomfirst"), 3e3, void 0, {

            canclose: !0
        }) : (e._app.switchTo2DView(), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.MultiLayer, "edit_floor_event"), e._app.pluginManager.getPlugin(HSFPConstants.PluginType.LayerEdit).enterSlabEdit())
}
}
}];
a = a.concat(r)
}
return a
}
}])
}()
}
