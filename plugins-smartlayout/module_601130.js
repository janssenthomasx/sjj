/**
 * Module: module_601130
 * Original ID: 601130
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.defaultToolbarHandler = void 0;
var a = o(n(797560)),
i = n(518193),
r = n(538639);

function l(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var o = Object.getOwnPropertySymbols(e);
        t  &&  (o = o.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, o)
}
return n
}

function s(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? l(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : l(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
t.defaultToolbarHandler = {

    setParams: function(e) {

        this.eventTrack = i.HSApp.Util.EventTrack.instance(),
        this.userInputPlugin = e.userInputPlugin
    },
toolBar_save_Click: function() {

    var e = i.HSApp.App.getApp(),
    t = e.designMetadata.get("designId");
    e.userTrackLogger.push("save.Design", {

        description: "工具栏-保存按钮",
        group: HSFPConstants.LogGroupTypes.SaveDesign,
        type: t ? "update" : "save"
    }),
e.pluginManager.getPlugin("hsw.plugin.persistence.Plugin").save(void 0, !0)
},
toolBar_save_as_Click: function() {

    var e = i.HSApp.App.getApp();
    e.cmdManager.cancel(),
    e.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).saveas(),
    e.userTrackLogger.push("save.Design", {

        description: "工具栏-另存为按钮",
        group: HSFPConstants.LogGroupTypes.SaveDesign,
        type: "saveas"
    })
},
toolBar_export_pic_furniture_Click: function() {

    i.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ExportSVG).generate2DImg(!1, !1)
},
toolBar_export_pic_no_furniture_Click: function() {

    i.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ExportSVG).generate2DImg(!0, !1)
},
toolBar_export_model_summary_Click: function() {

    var e = i.HSApp.App.getApp(),
    t = e.pluginManager.getPlugin("hsw.plugin.persistence.Plugin");
    t.ensureSaved().then((function(n) {

        n  &&  t.execteActionWithCheckSavingStatus((function() {

            var t = e.designMetadata.get("designId"),
            n = e.pluginManager.plugins["hsw.plugin.Bomservice.Plugin"];
            n.processBom4().then((function(e) {

                return e.getRootEntities().map((function(e) {

                    return n.dumpEntity(e)
                }))
        })).then((function(e) {

        function n(t) {

            var n, o, a = null   == =  (n = t.instance.parameters.find((function(e) {

                return "layerId"   == =  e.n
            })))  ||  void 0   == =  n ? void 0 : n.v;
        if (void 0   == =  a) {

            var i, r, l = null   == =  (i = t.instance.parameters.find((function(e) {

                return "roomId"   == =  e.n
            })))  ||  void 0   == =  i ? void 0 : i.v;
        if (void 0   == =  l) return;
        var s = e.find((function(e) {

            return "HSCore.Model.Room"   == =  e.type.classType  &&  e.instance.id   == =  l
        }));
    if (!s) return;
    if (void 0   == =  (a = null   == =  (r = s.instance.parameters.find((function(e) {

        return "layerId"   == =  e.n
    })))  ||  void 0   == =  r ? void 0 : r.v)) return
}
var c = e.find((function(e) {

    return "HSCore.Model.Layer"   == =  e.type.classType  &&  e.instance.id   == =  a
}));
if (c) {

    var u = null   == =  (o = c.instance.parameters.find((function(e) {

        return "index"   == =  e.n
    })))  ||  void 0   == =  o ? void 0 : o.v;
if (void 0  ! ==   u) return function(e) {

    var t = ResourceManager.getString("active_layer_basement_prefix"),
    n = ResourceManager.getString("active_layer_basement_suffix"),
    o = ResourceManager.getString("active_layer_floor_prefix"),
    a = ResourceManager.getString("active_layer_floor_suffix");
    return e < 0 ? t + e + n : o + (e + 1) + a
}(u)
}
}
var o = [];
e.forEach((function(e) {

    var t = e.category;
    if (t  &&  t.seekId  &&  t.displayName) {

        var a = n(e),
        i = o.find((function(e) {

            return e.seekId   == =  t.seekId  &&  e.layerDisplayName   == =  a
        }));
    i ? i.quantity  +=  1 : o.push(s(s({
    }, e.category), {
}, {

quantity: 1,
layerDisplayName: a
}))
}
}));
var a = o.map((function(e) {

    var t = e.layerDisplayName,
    n = e.displayName,
    o = e.category,
    a = e.brand,
    i = e.size,
    r = void 0   == =  i ? [] : i,
    l = e.quantity,
    s = e.textureUrl;
    return [t, n, o, a, r  &&  r.map((function(e) {

            return e ? 100 * e : 0
        })).join("*"), l, s].join("~")
})),
i = [ResourceManager.getString("export_model_summary_floor"), ResourceManager.getString("export_model_summary_model_name"), ResourceManager.getString("export_model_summary_category"), ResourceManager.getString("export_model_summary_model_brand"), ResourceManager.getString("export_model_summary_model_size"), ResourceManager.getString("export_model_summary_model_quantity"), ResourceManager.getString("export_model_summary_model_thumbnail")];
a.unshift(i.join("~")), NWTK.mtop.Design.exportModelSummary({

    data: {

        id: t,
        cols: a
    }
}).then((function(e) {

var n = e.data;
if (!e  ||  !e.ret[0].includes("SUCCESS")  ||  !n) throw e.ret;
var o = n.result,
a = "".concat(t, "-").concat((new Date).toUTCString(), ".csv");
fetch(o, {

    headers: {

        "Content-Type": "application/csv",
        responseType: "blob"
    }
}).then((function(e) {

return e.blob()
})).then((function(e) {

saveAs(e, a)
}))
})).catch((function(e) {

LiveHint.show(ResourceManager.getString("toolBar_export_failed"), 3e3, void 0, {

    status: LiveHint.statusEnum.warning,
    canclose: !0
})
}))
})), i.HSApp.Util.EventTrack.instance().track(i.HSApp.Util.EventGroupEnum.Toolbar, "toolBar_export_bom_event")
}))
}))
},
_showMixpaintPicDialog: function() {

    return new Promise((function(e) {

        r.Modal.confirm({

            title: ResourceManager.getString("mixpaint_export_pic_title"),
            content: ResourceManager.getString("mixpaint_export_pic_tip"),
            okText: ResourceManager.getString("mixpaint_export_pic_ok"),
            cancelText: ResourceManager.getString("mixpaint_export_pic_cancel"),
            onOk: function() {

                e()
            }
    })
}))
},
_confirmMixpaintPic: function() {

    var e = i.HSApp.App.getApp();
    e.switchPrimaryViewMode(i.HSApp.View.ViewModeEnum.Plane),
    e.appSettings.setViewItem("doorStone2dVisible", !0),
    e.getActive2DView().pixiContext.dirty = !0;
    var t = e.pluginManager.getPlugin(HSFPConstants.PluginType.ExportSVG);
    t.showProgressHint();
    var n = i.HSApp.View.SVG.MixpaintProgressManager;
    n.setEnabled(!0);
    var o = i.HSApp.View.SVG.MixpaintProgressManager.ins();
    o.increment(),
    o.signalDone.listen((function() {

        n.setEnabled(!1), new Promise((function() {

            t.generate2DImg(!0, !0).then((function() {

                e.appSettings.setViewItem("doorStone2dVisible", !1)
            })).catch((function() {

            e.appSettings.setViewItem("doorStone2dVisible", !1)
        }))
}))
}), this),
setTimeout((function() {

    o.updateElapsed()
}), 100)
},
toolBar_export_pic_with_paint_Click: function() {

    var e = this,
    t = i.HSApp.App.getApp(),
    n = t.floorplan.scene.activeLayer.underlay;
    null  !=  n  &&  n.show ? this._showMixpaintPicDialog().then((function() {

        t.appSettings.setViewItem("backgroundVisible", !1), e._confirmMixpaintPic()
    })) : this._confirmMixpaintPic()
},
toolBar_load_Click: function() {

    var e = i.HSApp.App.getApp();
    e.cmdManager.cancel(),
    e.pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom).cancelSingleRoom(),
    adskUser.isLogin() ? e.pluginManager.getPlugin(HSFPConstants.PluginType.Welcome).showOpenDesign() : (adskUser.openLoginWindow(), $("body").unbind(adskUser.EVENT_CALLBACK_FUN).bind(adskUser.EVENT_CALLBACK_FUN, (function() {

        e.pluginManager.getPlugin(HSFPConstants.PluginType.Welcome).showOpenDesign()
    }))),
e.userTrackLogger.push("open.Design", {

    description: "工具栏-打开",
    group: HSFPConstants.LogGroupTypes.OpenDesign,
    type: "personal"
})
},
toolBar_new_Click: function() {

    var e = i.HSApp.App.getApp(),
    t = e.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence);
    e.appSettings.layoutDesignMode  &&  i.HSApp.Catalog.Manager.showPageByCategoryId({

        categoryId: i.HSApp.Catalog.DataConfig.MenuIdEnum.draw,
        menuId: i.HSApp.Catalog.DataConfig.MenuIdEnum.draw
    }),
e.pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom).cancelSingleRoom(),
e.cmdManager.cancel(),
t  &&  t.execteActionWithCheckSavingStatus((function(n) {

    e.clearAutoSave(), onNewDocument(), t.OpenDesignHandler.emptyUrlPath(), t.openDumpServicesData({
    }), LiveHint.show(ResourceManager.getString("new_success"), 1e3, null, {

    status: LiveHint.statusEnum.completed,
    canclose: !0
})
}));
var n = e.pluginManager.getPlugin(HSFPConstants.PluginType.UserSetting),
o = n.getSettingStatus();
if (o.default3DView  &&  o.firstPersonCameraRotationType) {

    if (adskUser.customizedSetting.default3DView) {

        var a = e.getActive3DView();
        a  &&  a.switchCameraByType(adskUser.customizedSetting.default3DView),
        e.pluginManager.getPlugin(HSFPConstants.PluginType.ViewSwitch).onViewChanged()
    }
} else n.showViewSetting();
e.userTrackLogger.push("open.Design", {

    description: "工具栏-新建设计",
    group: HSFPConstants.LogGroupTypes.OpenDesign,
    type: "personal"
})
},
toolBar_measure_Click: function() {

    this.eventTrack.track(i.HSApp.Util.EventGroupEnum.Toolbar, "toolBar_measure_event"),
    onMeasureToolButtonClicked()
},
toolBar_material_brush_Click: function() {

    new i.HSApp.Util.Storage(HSFPConstants.PluginType.Toolbar).set("toolbar-brush-first-tooltip", !0),
    i.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MaterialBrush).enterMaterialBrush()
},
toolBar_floorplan_auxiliaryline_Click: function() {

    var e = i.HSApp.App.getApp();
    e.switchTo2DView();
    var t = e.cmdManager.createCommand(HSFPConstants.CommandType.CreateAuxiliaryLine, []);
    e.cmdManager.execute(t)
},
toolBar_floorplan_mirrorHorizontal_Click: function() {

    i.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.FloorplanMirror).mirrorfloorplan(HSCore.Model.MirrorType.Horizontal, "toolBar_floorplan_mirrorHorizontal_event")
},
toolBar_floorplan_mirrorVertical_Click: function() {

    i.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.FloorplanMirror).mirrorfloorplan(HSCore.Model.MirrorType.Vertical, "toolBar_floorplan_mirrorVertical_event")
},
toolBar_floorplan_copy_Click: function() {

    var e = i.HSApp.App.getApp();
    localStorage.setItem("toolbar-floorplan-copy", !0);
    var t = e.pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar);
    t  &&  t.setItemData("toolBar_construction", void 0, {

        count: void 0,
        hover: !1
    }),
i.HSApp.Util.EventTrack.instance().track(i.HSApp.Util.EventGroupEnum.Toolbar, "floorplan_copy_event"),
e.switchTo2DView();
var n = e.cmdManager.createCommand(HSFPConstants.CommandType.CopyPasteRooms, []);
e.cmdManager.execute(n)
},
toolBar_floorplan_alignToAboveLayer_Click: function() {

    var e = i.HSApp.App.getApp();
    e.switchTo2DView();
    var t = e.cmdManager.createCommand(HSFPConstants.CommandType.AlignLayers, [
        [e.floorplan.scene.activeLayer.next], "toAbove"
    ]);
e.cmdManager.execute(t),
i.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar).updateItems(["toolBar_construction"], {

    hover: !1
}, "default")
},
toolBar_floorplan_alignToBelowLayer_Click: function() {

    var e = i.HSApp.App.getApp();
    e.switchTo2DView();
    var t = e.cmdManager.createCommand(HSFPConstants.CommandType.AlignLayers, [
        [e.floorplan.scene.activeLayer.prev], "toBelow"
    ]);
e.cmdManager.execute(t),
i.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar).updateItems(["toolBar_construction"], {

    hover: !1
}, "default")
},
toolBar_quickguide_Click: function() {

    this.eventTrack.track(i.HSApp.Util.EventGroupEnum.Toolbar, "toolbar_help_interface_event");
    var e = i.HSApp.App.getApp();
    e.pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar).getItem("toolBar_help/toolBar_quickguide", "default").removeBadge();
    var t = e.pluginManager.getPlugin("hsw.plugin.userguide.Plugin");
    t.showWorkFlowGuide({

        key: hsw.plugin.userguide.cardTypeEnum.workflow
    });
var n = new i.HSApp.Util.Storage("hsw.plugin.userguide").get("highlighthelp")  ||  {
};
n.highlighthelp = !0,
t.setStorage("highlighthelp", n)
},
toolBar_operateguide_Click: function() {

    this.eventTrack.track(i.HSApp.Util.EventGroupEnum.Toolbar, "toolbar_help_active_tips_event");
    var e = i.HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.userguide.Plugin");
    e.resetGuideStorage(),
    e.showCardViewer()
},
toolBar_guidNewVideo_Click: function() {

    var e = i.HSApp.PartnerConfig.EZHOME_HELP_CENTER_VIDEOS;
    e  &&  window.open(e, "_blank", "noopener=yes, noreferrer=yes")
},
toolBar_guidfordiy_Click: function() {

    var e = i.HSApp.PartnerConfig.EZHOME_HELP_CENTER  ||  "/learn/faq";
    window.open(e, "_blank", "noopener=yes, noreferrer=yes")
},
toolBar_aboutus_Click: function() {

    MessageBox.create(React.createElement("div", null, React.createElement("p", null, [ResourceManager.getString("toolbar_help_aboutus_description")]), React.createElement("p", null, [ResourceManager.getString("toolbar_help_aboutus_copyright")])), [ResourceManager.getString("toolbar_help_aboutus_close")], 0, {

        title: ResourceManager.getString("toolbar_help_aboutus"),
        disablemask: !1
    }).show()
},
toolBar_uploadbackground: function() {

    hsw.plugin.underlayimg ? hsw.plugin.underlayimg.UI.start() : log("can't find underlayimg plugin")
},
toolBar_upload_data_upload_Click: function() {

    var e = this;
    this.eventTrack.track(i.HSApp.Util.EventGroupEnum.Toolbar, "toolBar_upload_underlay_event"),
    i.HSApp.App.getApp().cmdManager.cancel(),
    adskUser.isLogin() ? this.toolBar_uploadbackground() : (adskUser.openLoginWindow(), $("body").unbind(adskUser.EVENT_CALLBACK_FUN).bind(adskUser.EVENT_CALLBACK_FUN, (function() {

        e.toolBar_uploadbackground()
    })))
},
toolBar_excuteDelete: function() {

    var e = i.HSApp.App.getApp().cmdManager,
    t = e.createCommand(HSFPConstants.CommandType.UpdateUnderlay);
    e.execute(t),
    e.receive("removeunderlay", {
    }),
e.complete()
},
toolBar_upload_data_delete_Click: function() {

    var e = this;
    this.eventTrack.track(i.HSApp.Util.EventGroupEnum.Toolbar, "plugin_imageunderlay_underlay_delete_event"),
    adskUser.isLogin() ? this.toolBar_excuteDelete() : (adskUser.openLoginWindow(), $("body").unbind(adskUser.EVENT_CALLBACK_FUN).bind(adskUser.EVENT_CALLBACK_FUN, (function() {

        e.toolBar_excuteDelete()
    })))
},
toolbar_toggleArea_Change: function(e) {

    var t = i.HSApp.App.getApp();
    t.appSettings.setViewItem("roomAreaVisible", e),
    appSettingsUtil.save(),
    t.updateDocumentWithViewOptions()
},
toolbar_toggleArea_Click: function() {

    this.eventTrack.track(i.HSApp.Util.EventGroupEnum.Toolbar, "toolbar_toggleArea_event")
},
setting_dim_inner_Change: function(e) {

    e  &&  (appSettingsUtil.dimensionType = "inner", this.setting_dim_change(e))
},
setting_dim_center_Change: function(e) {

    e  &&  (appSettingsUtil.dimensionType = "center", this.setting_dim_change(e))
},
setting_dim_hide_Change: function(e) {

    e  &&  this.setting_dim_change(!e)
},
setting_dim_change: function(e) {

    var t = i.HSApp.App.getApp();
    t.appSettings.setViewItem("dimensionVisiable", e),
    appSettingsUtil.save(),
    t.updateDocumentWithViewOptions()
},
toolbar_toggleDimension_Click: function() {

    this.eventTrack.track(i.HSApp.Util.EventGroupEnum.Toolbar, "toolbar_toggleDimension_event")
},
toolbar_toggleNoWallMode_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("showHalfWall", e)
},
toolbar_toggleNoWallMode_Click: function() {

    i.HSApp.Util.EventTrack.instance().track(i.HSApp.Util.EventGroupEnum.Toolbar, "toolbar_toggleNoWallMode_event")
},
toolbar_toggleRoof_Change: function(e) {

    var t,
    n = i.HSApp.App.getApp(),
    o = null   == =  (t = n.pluginManager.getPlugin(HSFPConstants.PluginType.ParametricRoof))  ||  void 0   == =  t ? void 0 : t.handler;
    if (o) {

        var a = HSCore.Util.Roof.getAllRoofs(),
        r = o.getTargetsAllByVisiable(a, !e);
        r.length > 0  &&  o.changeTargetsVisiable(r, e),
        n.selectionManager.unselectAll()
    }
},
toolbar_toggleTopCeiling_Change: function(e) {

    var t,
    n = i.HSApp.App.getApp(),
    o = null   == =  (t = n.pluginManager.getPlugin(HSFPConstants.PluginType.ParametricRoof))  ||  void 0   == =  t ? void 0 : t.handler;
    if (o) {

        var a = o.getAllTopCeilings(),
        r = o.getTargetsAllByVisiable(a, !e);
        r.length > 0  &&  o.changeTargetsVisiable(r, e),
        n.selectionManager.unselectAll()
    }
},
toolBar_toggle2DPrecisionLocationMode_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("contentPrecisionLocation", e),
    appSettingsUtil.save()
},
toolBar_toggle2DPrecisionLocationMode_Click: function() {

    this.eventTrack.track(i.HSApp.Util.EventGroupEnum.Toolbar, "toolBar_toggle2DPrecisionLocationMode_event")
},
toolBar_toggle3DPrecisionLocationMode_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("contentPrecisionLocation3d", e),
    appSettingsUtil.save()
},
toolBar_toggle3DPrecisionLocationMode_Click: function() {

    this.eventTrack.track(i.HSApp.Util.EventGroupEnum.Toolbar, "toolBar_toggle3DPrecisionLocationMode_event")
},
toolbar_toggleLight_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("lightVisible", e)
},
toolbar_toggleFloorCabinet_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("accessoryVisible", e)
},
toolbar_toggleHightCabinet_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("furnitureVisible", e)
},
toolbar_toggleShowAll_Click: function() {

    if (i.HSApp.Util.Design.getHiddenModelsInEnv().length) {

        this.eventTrack.track(i.HSApp.Util.EventGroupEnum.Toolbar, "toolbar_toggleShowAll_event");
        var e = i.HSApp.App.getApp().cmdManager,
        t = e.createCommand(HSFPConstants.CommandType.CmdUpdateFunctionComponentSize);
        e.execute(t);
        var n = e.createCommand(HSFPConstants.CommandType.DisplayAllContent);
        e.execute(n)
    }
},
toolbar_toggleBackground_Change: function(e) {

    var t = i.HSApp.App.getApp();
    t.appSettings.setViewItem("backgroundVisible", e),
    t.floorplan.scene.forEachLayer((function(t) {

        var n;
        return null   == =  (n = t.underlay)  ||  void 0   == =  n ? void 0 : n.showBackground(e)
    }))
},
toolbar_toggleAuxiliaryLine_Change: function(e) {

    var t = i.HSApp.App.getApp();
    t.appSettings.setViewItem("auxiliaryLineVisible", e),
    appSettingsUtil.save("auxiliaryLineVisible"),
    Object.values(t.floorplan.scene.activeLayer.auxiliaryLines).forEach((function(t) {

        e ? t.setFlagOff(HSCore.Model.EntityFlagEnum.hidden) : t.setFlagOn(HSCore.Model.EntityFlagEnum.hidden), t.dirty()
    }))
},
toolbar_toggleBackground_Click: function() {

    this.eventTrack.track(i.HSApp.Util.EventGroupEnum.Toolbar, "toolbar_toggleBackground_event")
},
toolbar_toggleGrid_Change: function(e) {

    var t = i.HSApp.App.getApp();
    t.appSettings.setViewItem("gridVisible", e),
    appSettingsUtil.save(),
    t.updateDocumentWithViewOptions()
},
toolbar_toggleGrid_Click: function() {

    this.eventTrack.track(i.HSApp.Util.EventGroupEnum.Toolbar, "toolbar_toggleGrid_event")
},
toolbar_toggleRoomType_Change: function(e) {

    if (void 0  ! ==   e) {

        var t = i.HSApp.App.getApp();
        t.appSettings.setViewItem("roomTypeVisible", e),
        appSettingsUtil.save(),
        t.updateDocumentWithViewOptions()
    }
},
toolbar_toggleRoomType_Click: function() {

    this.eventTrack.track(i.HSApp.Util.EventGroupEnum.Toolbar, "toolbar_toggleRoomType_event")
},
toolbar_toggleFurniture_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("furnitureVisible", e)
},
toolbar_toggleCeiling_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("ceilingVisible", e)
},
toolbar_togglePowerSwitch_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("powerSwitchVisible", e)
},
toolbar_toggleStrongSocket_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("strongSocketVisible", e)
},
toolbar_toggleWeakSocket_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("weakSocketVisible", e)
},
toolbar_toggleWaterHole_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("waterHoleVisible", e)
},
toolbar_toggleDIY2_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("diy2Visible", e)
},
toolBar_edit_properties_Click: function() {

    var e = i.HSApp.App.getApp();
    e.pluginManager.getPlugin(HSFPConstants.PluginType.EditDesign).showDialog(),
    e.userTrackLogger.push("save.Design", {

        description: "工具栏-编辑详情",
        group: HSFPConstants.LogGroupTypes.SaveDesign,
        type: "edit"
    })
},
toolBar_bom_list_Click: function() {

    var e,
    t,
    n,
    o = (e = ResourceManager.getString("plugin_bom_ensureSaved_msgbox_title"), t = ResourceManager.getString("plugin_bom_ensureSaved_msgbox_btn_ok"), n = ResourceManager.getString("save_design"), MessageBox.create(e, [t], 0, {

        title: n,
        disablemask: !0
    })),
a = i.HSApp.App.getApp(),
r = a.pluginManager.getPlugin("hsw.plugin.persistence.Plugin");
r.ensureSaved(o).then((function(e) {

    e  &&  r.execteActionWithCheckSavingStatus((function() {

        NWTK.mtop.MemberGrade.setMemberGrade({

            data: {

                actionType: "exportBom",
                count: 1
            }
    }).then((function(e) {

    "成功，结果：".concat(e)
})).catch((function(e) {

"失败，错误：".concat(e)
}));
var e = i.HSApp.Config.BOM_SERVICE;
"fp"   == =  i.HSApp.Config.TENANT  &&  (e = adskUser.getBenefitMeta("whiteLabel", "bomServiceUrl")  ||  i.HSApp.Config.BOM_SERVICE);
var t = a.designMetadata.get("versionId"),
n = t ? "&versionID=".concat(t) : "",
o = "".concat(e, "?designId=").concat(a.designMetadata.get("designId")).concat(n),
r = "toolBar_export_bom_event";
if ("ea"   == =  i.HSApp.Config.VERSION) {

    var l = i.HSApp.Util.Url.getQueryStrings(),
    s = l.env,
    c = l.mpdomain;
    s  &&  (o  +=  "&env=".concat(s), c  &&  "mpmw-saas"   == =  c  &&  (o  +=  "&mpdomain=".concat(c)))
} else if ("fp"   == =  i.HSApp.Config.TENANT) {

var u = a.appParams.locale;
o  +=  "&lang=".concat(u);
var d = a.floorplan.displayLengthUnit;
r = "toolBar_export_bom_fp_event", d  ! ==   HSCore.Util.Unit.LengthUnitTypeEnum.inch  &&  d  ! ==   HSCore.Util.Unit.LengthUnitTypeEnum.foot  ||  (o  +=  "&unit=".concat(HSCore.Util.Unit.LengthUnitTypeEnum.foot))
}
var p = o;
a.pluginManager.getPlugin(HSFPConstants.PluginType.BomControl).show((function(e) {

    var t, n, o = p;
    a.userTrackLogger.push("exportBom", {

        description: "工具栏-导出:报价清单",
        group: HSFPConstants.LogGroupTypes.ExportOperation,
        type: "bom"
    });
var l = [],
s = [],
c = !1,
u = !1;
["material", "door", "opening", "backgroundWall", "others"].forEach((function(t) {

    e.categoryValues[t]  &&  l.push(t)
})), ["enterprise", "public", "private", "others"].forEach((function(t) {

e.modelValues[t]  &&  s.push(t)
})), e.categoryValues.appliance  &&  (c = !0), e.categoryValues.furniture  &&  (u = !0);
var d = {

    hardload: l,
    appliance: c,
    furniture: u,
    belongTypes: s,
    umsId: adskUser.uid,
    noJointRet: null   == =  (t = adskUser.checkBenefit("whiteLabel", "calculateModelPrice"))  ||  void 0   == =  t ? void 0 : t.useful
};
e.enterpriseId  &&  (d.enterpriseId = e.enterpriseId), e.poolId  &&  (d.poolId = e.poolId), o  +=  "&filter=".concat(window.encodeURIComponent(JSON.stringify(d))), e.shopTaskId  &&  (o  +=  "&shopTaskId=".concat(window.encodeURIComponent(e.shopTaskId))), e.tileTaskId  &&  (o  +=  "&tileTaskId=".concat(window.encodeURIComponent(e.tileTaskId))), (null   == =  (n = adskUser.getBenefitMeta("whiteLabel", "bomBrandName"))  ||  void 0   == =  n ? void 0 : n.useful)  &&  (o  +=  "&bomBrandName=true"),
function(e) {

    var t = document.createElement("a");
    t.href = e, t.target = "_blank", t.rel = "noopener noreferrer";
    var n = new MouseEvent("click", {

        view: window,
        bubbles: !0,
        cancelable: !0
    });
t.dispatchEvent(n)
}(o), i.HSApp.Util.EventTrack.instance().track(i.HSApp.Util.EventGroupEnum.Toolbar, r)
}))
}))
}))
},
toolBar_undo_Click: function() {

    i.HSApp.App.getApp().transManager.undo()
},
toolBar_redo_Click: function() {

    i.HSApp.App.getApp().transManager.redo()
},
toolBar_edit_replace_Click: function() {

    this.eventTrack.track(i.HSApp.Util.EventGroupEnum.Toolbar, "group_contextmenu_replace_title_event");
    var e = i.HSApp.App.getApp(),
    t = e.selectionManager.selected(),
    n = t[0];
    if (1   == =  t.length  &&  n.instanceOf(HSConstants.ModelClass.NgContent)  &&  (!n.instanceOf(HSConstants.ModelClass.NgCustomizedModel)  ||  n instanceof HSCore.Model.Obstacle)) {

        var o = e.cmdManager;
        o.current  &&  o.cancel();
        var a = o.createCommand(HSFPConstants.CommandType.SmartReplaceContent, [n]);
        o.execute(a)
    }
},
toolBar_edit_duplicate_Click: function() {

    this.eventTrack.track(i.HSApp.Util.EventGroupEnum.Toolbar, "toolBar_edit_duplicate_event");
    var e = i.HSApp.App.getApp().cmdManager,
    t = e.createCommand(HSFPConstants.CommandType.Duplicate, [{
        }]);
e.execute(t)
},
toolBar_edit_copy_Click: function() {

    this.userInputPlugin.fireCopy()
},
toolBar_edit_cut_Click: function() {

    this.userInputPlugin.fireCut()
},
toolBar_edit_paste_Click: function() {

    if (i.HSApp.Util.UserAgent.isIE()) this.userInputPlugin.firePaste();
    else {

        var e = ResourceManager.getString("copypaste_hotkey_popup_title"),
        t = ResourceManager.getString("copypaste_hotkey_popup_context"),
        n = ResourceManager.getString("copypaste_hotkey_popup_btntext");
        MessageBox.create(t, [n], 0, {

            title: e
        }, !1, !1).show()
}
},
toolBar_edit_flip_Click: function() {

    this.eventTrack.track(i.HSApp.Util.EventGroupEnum.Toolbar, "content_contextmenu_flip_event");
    var e = i.HSApp.App.getApp(),
    t = e.cmdManager;
    t.current  &&  t.cancel();
    var n = e.selectionManager.selected();
    if (1   == =  n.length) {

        var o = n[0],
        a = o.instanceOf(HSConstants.ModelClass.NgGroup) ? HSFPConstants.CommandType.FlipGroup : HSFPConstants.CommandType.FlipContent,
        r = t.createCommand(a, [o]);
        t.execute(r);
        var l = ResourceManager.getString("content_contextmenu_flipcontent_livehint");
        1   == =  o.flip  &&  LiveHint.show(l, 3e3, (function() {

            LiveHint.hide()
        }))
}
},
toolBar_edit_delete_Click: function() {

    this.userInputPlugin.actions.deleteSelectedItems()
},
toolBar_edit_hide_Click: function() {

    this.eventTrack.track(i.HSApp.Util.EventGroupEnum.Toolbar, "content_contextmenu_display_title_hide_event");
    var e = i.HSApp.App.getApp(),
    t = e.selectionManager.selected(),
    n = [];
    if (t.forEach((function(e) {

        if (i.HSApp.Util.Content.canHide(e)) {

            if (e instanceof HSCore.Model.Wall) return i.HSApp.Util.Content.getHideWallEntitys(e).forEach((function(e) {

                return n.push(e)
            })), void n.push(e);
        env  ! ==   HSFPConstants.Environment.TPZZCabinet  &&  env  ! ==   i.HSApp.App.getApp().defaultEnvironmentId  &&  env  ! ==   HSFPConstants.Environment.MoldingEnv  &&  env  ! ==   HSFPConstants.Environment.Elevation  &&  i.HSApp.Util.Content.isCustomModel(e)  ||  n.push(e)
    } else e instanceof HSCore.Model.Wall  &&  LiveHint.show(ResourceManager.getString("plugin_leftmenu_hide_wall"), 3e3, null, {

    status: LiveHint.statusEnum.warning,
    canclose: !0
})
})), n.length) {

var o = e.cmdManager,
a = o.createCommand(HSFPConstants.CommandType.DisplayContents, [n, !1]);
o.execute(a),
o.complete(a)
}
},
toolBar_edit_emptyFurniture_Click: function() {

    i.HSApp.App.getApp().userTrackLogger.push("clearContent", {

        description: "工具栏-点击清空家具",
        group: HSFPConstants.LogGroupTypes.ContentOperation
    }),
this.eventTrack.track(i.HSApp.Util.EventGroupEnum.Edit, "toolBar_edit_emptyFurniture_event"),
this.userInputPlugin.actions.clearFurnitures(!0, void 0, !0)
},
toolBar_edit_emptyHardDecoration_Click: function() {

    i.HSApp.App.getApp().userTrackLogger.push("clearHardDecorations", {

        description: "工具栏-点击清空硬装",
        group: HSFPConstants.LogGroupTypes.HardOperation
    }),
this.userInputPlugin.actions.clearHardDecorations(!0, void 0, !0)
},
toolBar_edit_emptyDecoration_Click: function() {

    i.HSApp.App.getApp().userTrackLogger.push("clearAllDecorations", {

        description: "工具栏-点击清空装修",
        group: HSFPConstants.LogGroupTypes.ContentOperation
    }),
this.userInputPlugin.actions.clearDecorations(!0, void 0, !0)
},
toolBar_edit_emptyAuxiliaryLine_Click: function() {

    var e = i.HSApp.App.getApp(),
    t = e.cmdManager,
    n = Object.values(e.floorplan.scene.activeLayer.auxiliaryLines),
    o = t.createCommand(HSFPConstants.CommandType.RemoveAuxiliaryLines, [n]);
    t.execute(o),
    t.complete()
},
toolBar_edit_group_Click: function() {

    i.HSApp.Util.EventTrack.instance().track(i.HSApp.Util.EventGroupEnum.Toolbar, "group_contextmenu_group_title_event");
    var e = i.HSApp.App.getApp(),
    t = e.cmdManager,
    n = e.selectionManager,
    o = n.selected();
    if (!(o.length  <=  1  ||  o.some((function(e) {

        return e instanceof HSCore.Model.CustomizedModel
    }))  ||  o.some(i.HSApp.Util.Content.isDiyModel))) {

    var a = t.createCommand(HSFPConstants.CommandType.AddGroup, [o]);
    t.execute(a);
    var r = a.output;
    r  &&  n.select(r)
}
},
toolBar_edit_ungroup_Click: function() {

    i.HSApp.Util.EventTrack.instance().track(i.HSApp.Util.EventGroupEnum.Toolbar, "group_contextmenu_ungroup_title_event");
    var e = i.HSApp.App.getApp(),
    t = e.cmdManager,
    n = e.selectionManager.selected();
    if (n.length) {

        var o = n[0],
        a = t.createCommand(HSFPConstants.CommandType.RemoveGroup, [o]);
        t.execute(a),
        e.pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu).hideLeftMenu()
    }
},
toolBar_check_wall_closed_Change: function(e) {

    i.HSApp.App.getApp().userTrackLogger.push("checkRoomClosed", {

        activeSection: HSFPConstants.LogGroupTypes.WallOperation,
        activeSectionName: "墙体操作",
        clicksRatio: {

            id: "checkRoomClosed",
            name: "检测墙体封闭"
        },
    isClose: e
}),
i.HSApp.App.getApp().appSettings.checkRoomClosed = e
},
_newDocument: function() {

    var e = document.getElementById("totalOverlay");
    e  &&  (e.style.display = "none"),
    i.HSApp.App.getApp().clearAutoSave(),
    onNewDocument(),
    this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).OpenDesignHandler.emptyUrlPath()
},
toolBar_share_case_Click: function() {

    var e = i.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ShareCase);
    e  &&  e.shareCase()
},
toolbar_toggleOtherFurniture_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("otherFurnitureVisible", e)
},
toolbar_toggleElectricalAppliances_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("electricalAppliancesVisible", e)
},
toolbar_toggleCustomizedAccessory_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("customizedAccessoryVisible", e)
},
toolbar_toggleCustomizedFurniture_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("customizedFurnitureVisible", e)
},
toolbar_toggleCabinetDoor_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("cabinetDoorVisible", e)
},
toolbar_toggleFeatureWall_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("featureWallVisible", e)
},
toolbar_togglePlatform_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("platformVisible", e)
},
toolbar_toggleMarketingCabinet_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("marketingCabinetVisible", e)
},
toolbar_toggleMarketingCloset_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("marketingClosetVisible", e)
},
toolbar_toggleMarketingSystemCabinet_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("marketingSystemCabinetVisible", e)
},
toolbar_toggleMarketingDecoration_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("marketingDecorationVisible", e)
},
toolbar_viewOptionsModel_OnMouseEnter: function() {

    var e = i.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar).getItem("toolbar_viewOptions/toolbar_viewOptionsModel");
    e  &&  e.expand  &&  e.expand()
},
toolbar_viewOptionsModel_OnMouseLeave: function() {

    var e = i.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar).getItem("toolbar_viewOptions/toolbar_viewOptionsModel");
    e  &&  e.expand  &&  e.collapse()
},
toolbar_gypsum_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("gypsumMoldingVisible", e)
},
toolbar_baseboard_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("baseboardMoldingVisible", e)
},
toolbar_decoration_Change: function(e) {

    i.HSApp.App.getApp().appSettings.setViewItem("decorationMoldingVisible", e)
},
toolbar_ai_modeler_Click: function() {

    localStorage.setItem("toolbar-aimodeler", !0);
    var e = i.HSApp.App.getApp(),
    t = e.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog);
    t  &&  t.openPagePanel("aiModeler"),
    e.cmdManager.cancel(),
    i.HSApp.Util.EventTrack.instance().track(i.HSApp.Util.EventGroupEnum.Toolbar, "ai_modeler_event")
},
toolbar_ai_moodboard_Click: function() {

    localStorage.setItem("toolbar-aimoodboard", "true");
    var e = i.HSApp.App.getApp(),
    t = e.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog);
    t  &&  t.openPagePanel("aiMoodboard"),
    e.cmdManager.cancel(),
    i.HSApp.Util.EventTrack.instance().track(i.HSApp.Util.EventGroupEnum.Toolbar, "ai_moodboard_event")
},
toolbar_ai_material_Click: function() {

    localStorage.setItem("toolbar-aimaterial", !0);
    var e = i.HSApp.App.getApp(),
    t = e.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog);
    t  &&  t.openPagePanel("aiMaterial"),
    e.cmdManager.cancel(),
    i.HSApp.Util.EventTrack.instance().track(i.HSApp.Util.EventGroupEnum.Toolbar, "ai_material_event")
}
}
}
