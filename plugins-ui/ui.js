/**
 * Module: UI
 * Original ID: 674877
 * Exports: UI
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.UI = void 0;
var o = i(n(420799)),
a = i(n(684190)),
r = i(n(999944)),
s = i(n(916746)),
l = "face_material";
t.UI = function() {

    return (0, r.default)((function e() {

        var t = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {
        };
    (0, a.default)(this, e), this._app = t.app, this._handler = t.handler, this._catalogPlugin = t.catalogPlugin, this._pageHeaderPlugin = t.pageHeaderPlugin, this._toolbarPlugin = t.toolbarPlugin, this._resizeWidgetPlugin = t.resizeWidgetPlugin, this._menuPlugin = t.menuPlugin, this._faceMeshHandler = t.faceMeshHandler, this._toolbarCreated = !1, this._hidden2DView = void 0
}), [{

    key: "activate",
    value: function() {

        var e, t = this._app,
        n = t.getPendingSuspendedEnvironment();
        n  &&  n.getCanvas2d ? this._hidden2DView = n.getCanvas2d() : this._hidden2DView = t.secondaryActiveView, this._hidden2DView  &&  this._hidden2DView.hide();
        var i = t.getActive3DView();
        i  &&  i.setOptions({

            hideCameraMovementIndicators: !0
        }), t.hotkey.disable("tab"), this.createToolbar(), n  &&  [HSFPConstants.Environment.FaceMaterial].includes(n.id)  &&  (e = !1), this._resizeWidgetPlugin.animateHide(e), this._pageHeaderPlugin.beforeEnterEnv(this._getPageHeaderCompleteBtn(), "left"), t.activeEnvironment.activateToolbar()
}
}, {

key: "deactivate",
value: function() {

    var e, t = this._app,
    n = t.getPendingSuspendedEnvironment();
    this._hidden2DView  &&  (this._hidden2DView.show(), this._hidden2DView = void 0);
    var i = t.getActive3DView();
    i  &&  i.setOptions({

        hideCameraMovementIndicators: !1
    }), this._app.hotkey.enable("tab"), this._pageHeaderPlugin.afterOuterEnv(), n  &&  [HSFPConstants.Environment.FaceMaterial].includes(n.id)  &&  (e = !1), this._resizeWidgetPlugin.animateShow(e), this._catalogPlugin  &&  this._catalogPlugin.closeIndependent()
}
}, {

key: "getToolbarId",
value: function() {

    return l
}
}, {

key: "createToolbar",
value: function() {

    var e = this;
    if (!this._toolbarCreated) {

        this._toolbarCreated = !0;
        var t = this._app,
        n = {

            excludeItems: ["toolBar_file", "toolBar_save", "toolBar_edit", "toolBar_share", "toolBar_enter_cabinet_app", "toolBar_autostyler", "toolBar_snapshot_render", "toolBar_view_render_results", "toolBar_customized_model", "toolBar_bomlistdata", "plugin_bomlist_menu_divider", "toolBar_settings", "toolBar_snapshot_screenshot", "toolBar_help", "toolBar_upload_data", "toolbar_viewOptions/toolbar_toggleArea", "toolbar_viewOptions/toolbar_toggleDimension", "toolbar_viewOptions/toolbar_toggleGrid", "toolbar_viewOptions/toolbar_toggleRoomType", "toolbar_viewOptions/toolbar_toggleBackground", "toolbar_viewOptions/toolbar_toggleNoWallMode", "toolbar_viewOptions/toolbar_viewOptions_divider1", "toolbar_viewOptions/toolBar_toggle2DPrecisionLocationMode", "toolbar_viewOptions/toolbar_toggleShowAll", "toolbar_viewOptions/toolbar_viewOptions_divider2", "toolbar_viewOptions/toolbar_toggleCustomizedFurniture", "toolbar_viewOptions/toolbar_toggleCustomizedAccessory", "toolbar_viewOptions/toolbar_toggleHardModelling", "toolbar_viewOptions/toolbar_toggleWaterAndElec", "toolbar_viewOptions/toolbar_toggleFurniture", "toolbar_viewOptions/toolBar_toggle3DPrecisionLocationMode", "toolbar_viewOptions/toolbar_viewOptions_divider5", "toolbar_viewOptions/toolbar_toggleCustomizedFurniture_folder", "toolbar_viewOptions/toolbar_toggleWaterHole", "toolbar_viewOptions/toolbar_toggleDIY2", "toolBar_debuger", "toolBar_assistant", "toolBar_export", "toolBar_construction", "toolBar_root_divider2", "toolBar_measure"],
            addItems: [
                [{

                        type: "button",
                        name: "customized_model_reset",
                        order: 300,
                        icon: "hs_toolbar_quanbuhuifu",
                        label: ResourceManager.getString("customizedtiles_all_recovery"),
                        enable: !1,
                        onclick: function() {

                            for (var e = 0; e < t.transManager._activeSession._undoStack.length; e++) setTimeout((function() {

                                t.transManager.undo()
                            }), 0)
                    }
            }],
    [{

            type: "button",
            label: ResourceManager.getString("plugin_facematerial_replacesamematerial"),
            name: "customizedtiles_replace",
            icon: "hs_toolbar_tihuanxiangtongcaizhi",
            order: 400,
            command: HSFPConstants.CommandType.ChooseMutiMaterials,
            onclick: function() {

                e._handler.onFaceSameMaterialReplace()
            }
    }, ""],
[{

        type: "button",
        label: ResourceManager.getString("toolBar_material_brush"),
        name: "toolBar_material_brush",
        icon: "hs_toolbar_caizhishua",
        tooltip: ResourceManager.getString("toolBar_material_brush"),
        order: 700,
        command: HSFPConstants.CommandType.MaterialBrush,
        hotkey: {

            win: ["b", "ctrl+b"],
            mac: ["b", "meta+b"]
        },
    onclick: function() {

        HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MaterialBrush).enterMaterialBrush()
    }.bind(this)
}, ""]
]
};
this._toolbarPlugin.addLinkedToolbar(l, "default", n)
}
}
}, {

key: "updateToolbarResetItem",
value: function() {

    var e = this._toolbarPlugin.getItem("customized_model_reset", l);
    if (e) {

        var t = this._app.transManager.canUndo();
        e.data.enable  ! ==   t  &&  (t ? e.enable() : e.disable())
    }
}
}, {

key: "_getPageHeaderCompleteBtn",
value: function() {

    var e = this,
    t = {

        envName: ResourceManager.getString("plugin_customizedmodeling_edit_material_done"),
        handleClick: function() {

            e._handler.complete()
        }
};
return {

    getRenderItem: function() {

        return React.createElement(s.default, {

            data: t
        })
}
}
}
}, {

key: "populateMenuCustomizedItems",
value: function(e) {

    var t, n = e.data;
    (n.defaultItems.length = 0, n.customizedItems.length = 0, this._faceMeshHandler.isSingleGroupSelected) ? n.customizedItems.push(this._getLeftMenuGroupEditItem()): this._faceMeshHandler.isCmdActive  &&  this._faceMeshHandler.selectOnFaceCanDoMixpaint() ? (t = n.customizedItems).push.apply(t, (0, o.default)(this._getLeftMenuEntryItem())) : this._menuPlugin.hideLeftMenu()
}
}, {

key: "_getLeftMenuGroupEditItem",
value: function() {

    var e = this;
    return {

        id: "ungroupButton",
        type: PropertyBarControlTypeEnum.imageButton,
        src: "ungroup",
        order: 120,
        label: ResourceManager.getString("customized_model_facematerial_edit_group"),
        onClick: function() {

            return e._faceMeshHandler.unGroup()
        }
}
}
}, {

key: "_getLeftMenuEntryItem",
value: function() {

    var e = this;
    return [{

            id: "walldecorationAdvanced",
            type: PropertyBarControlTypeEnum.imageButton,
            order: 40,
            src: "wall_decoration_advanced",
            disable: !this._faceMeshHandler.hasFaceSelected(),
            label: ResourceManager.getString("plugin_walldecoration_advanced"),
            onClick: function(t) {

                var n = e._app,
                i = HSApp.Util.EventTrack.instance(),
                o = n.is3DViewActive() ? "3D" : "2D";
                i.track(HSApp.Util.EventGroupEnum.Rightmenu, "plugin_walldecoration_advanced_event", {

                    entrance: "leftmenu",
                    IF_env: n.activeEnvironmentId,
                    viewType: o
                }), e._faceMeshHandler.doMixpaint(), t.stopPropagation()
        }
}, {

id: "clearmaterial",
type: PropertyBarControlTypeEnum.imageButton,
label: ResourceManager.getString("mixpaint_clearshape_material"),
src: "clearmaterial",
disable: !this._faceMeshHandler.hasFaceSelected(),
order: 50,
onClick: function(t) {

    e._faceMeshHandler.clearMaterial(), t.stopPropagation()
}
}]
}
}])
}()
}
