/**
 * Module: SlabEditToolbar
 * Original ID: 827854
 * Exports: SlabEditToolbar
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SlabEditToolbar = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = n(635589),
s = n(678797);
t.SlabEditToolbar = function() {

    return (0, r.default)((function e(t) {

        (0, a.default)(this, e), this.toolbarPlugin = void 0, this.pageheaderPlugin = void 0, this.contextualToolsPlugin = void 0, this.created = void 0, this.handler = void 0, this.app = void 0, this.cmdMgr = void 0, this.toolbarId = void 0, this.leftItems = void 0, this.menuItems = void 0, this.rightItems = void 0, this.signalHook = void 0, this.sketchBuilder = void 0, this.toolbarPlugin = t[HSFPConstants.PluginType.Toolbar], this.pageheaderPlugin = t[HSFPConstants.PluginType.PageHeader], this.created = {

            outdoorspace: !1,
            other: !1
        }, this.handler = void 0, this.app = HSApp.App.getApp(), this.cmdMgr = this.app.cmdManager
}), [{

    key: "activate",
    value: function(e, t, n) {

        this.init(t), this.sketchBuilder = n;
        var i = this.toolbarPlugin.getActiveToolbarId();
        return this.toolbarPlugin.activateToolbar(this.toolbarId), this.pageheaderPlugin.beforeEnterEnv(this._getPageHeaderCompleteBtn(), "left"), this.signalHook = new o.HSCore.Util.SignalHook(this), this.contextualToolsPlugin = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools), this.signalHook.listen(this.contextualToolsPlugin.signalPopulateStatusBar, this._onPopulateStatusBar).listen(this.toolbarPlugin.signalToolbarChanged, this._onToolbarChanged), this.app.signalContextualtoolRefresh.dispatch({

            forceUpdate: !0
        }), this.handler = e, i
}
}, {

key: "_onPopulateStatusBar",
value: function(e) {

    this.leftItems = _.cloneDeep(e.data.leftItems), this.menuItems = e.data.menuItems, this.rightItems = e.data.rightItems, e.data.leftItems.length = 0
}
}, {

key: "_onToolbarChanged",
value: function(e) {

    e.data.newId   == =  this.toolbarId  &&  this.toolbarPlugin.showSecondToolbar(!0)
}
}, {

key: "restore",
value: function(e) {

    e  &&  this.toolbarPlugin.activateToolbar(e), this.pageheaderPlugin.afterOuterEnv(), HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.StatusBar).update(this.leftItems, this.menuItems, this.rightItems), this.signalHook.unlistenAll(), this.signalHook = null
}
}, {

key: "_getPageHeaderCompleteBtn",
value: function() {

    var e = this,
    t = function() {

        e.app.pluginManager.getPlugin(HSFPConstants.PluginType.LayerEdit).exitSlabEdit()
    };
return {

    getRenderItem: function() {

        return React.createElement("div", {

            className: "compelete-env-btn-customized"
        }, React.createElement("div", {

        className: "compelete-btn",
        onClick: t
    }, React.createElement("div", {

    className: "complete-arrow"
}, React.createElement(s.Icons, {

type: "hs_xian_fanhui",
style: {

    fontSize: "20px"
},
className: "arrow-icon"
})), React.createElement("div", {

className: "complete-name"
}, ResourceManager.getString("page_header_complete"), ResourceManager.getString("setting_edit_slab"))))
}
}
}
}, {

key: "init",
value: function(e) {

    var t = this,
    n = "other";
    if (e ? (n = "outdoorspace", this.toolbarId = "eidtoutdoorspace") : this.toolbarId = "editslab", !this.created[n]) {

        this.created[n] = !0;
        var i = this,
        a = {

            addItems: [
                [{

                        type: "button",
                        label: ResourceManager.getString("toolBar_save_title"),
                        name: "save",
                        icon: "hs_toolbar_baocun",
                        tooltip: ResourceManager.getString("toolBar_save_title"),
                        lock: !0,
                        order: 102,
                        logGroup: HSFPConstants.LogGroupTypes.SlabEdit,
                        onclick: function() {

                            i.handler  &&  (i.handler.onApplySave(), i.app.pluginManager.getPlugin("hsw.plugin.persistence.Plugin").save())
                        }
                }, ""],
        [{

                type: "button",
                label: ResourceManager.getString("plugin_layer_edit_all_recovery"),
                name: "plugin_layer_edit_all_recovery",
                icon: "hs_toolbar_quanbuhuifu",
                tooltip: ResourceManager.getString("plugin_layer_edit_all_recovery"),
                order: 251,
                logGroup: HSFPConstants.LogGroupTypes.SlabEdit,
                onclick: function() {

                    i.handler  &&  i.handler.onResetChanges()
                }
        }, ""],
[{

        type: "divider",
        name: "toolbar_content_styler_divider_2",
        order: 999
    }, ""],
[{

        type: "folder",
        label: ResourceManager.getString("plugin_customized_toolbar_guideline"),
        name: "toolBar_guide_line",
        icon: "hs_toolbar_fuzhuxian",
        order: 1100
    }, ""],
[{

        type: "button",
        label: ResourceManager.getString("plugin_customized_toolbar_addguideline"),
        name: "plugin_edit_layer_toolBar_guideline",
        hotkey: {

            win: ["ctrl+u"],
            mac: ["meta+u"]
        },
    command: HSFPConstants.CommandType.SlabEdit.AddGuideLines,
    order: 1101,
    logGroup: HSFPConstants.LogGroupTypes.SlabEdit,
    onclick: function() {

        i.handler  &&  i.handler.onAddGuideLine()
    }
}, "toolBar_guide_line"],
[{

        type: "button",
        label: ResourceManager.getString("plugin_customized_toolbar_clearguidelines"),
        name: "toolBar_clear_guide_lines",
        command: HSFPConstants.CommandType.Guideline,
        order: 1102,
        logGroup: HSFPConstants.LogGroupTypes.SlabEdit,
        onclick: function() {

            i.handler  &&  i.handler.onClearGuideLines()
        }
}, "toolBar_guide_line"],
[{

        type: "button",
        label: ResourceManager.getString("edit_layer_toolBar_measure"),
        name: "plugin_edit_layer_toolBar_measure",
        icon: "hs_toolbar_biaochi",
        tooltip: ResourceManager.getString("toolBar_measure"),
        hotkey: "u",
        command: HSFPConstants.CommandType.MeasureTool,
        order: 1200,
        logGroup: HSFPConstants.LogGroupTypes.SlabEdit,
        onclick: function() {

            var e = t.toolbarPlugin.getItem("plugin_edit_layer_toolBar_measure", t.toolbarId);
            e  &&  (e.setPressed(!0), i.handler  &&  i.handler.onMeasureTool())
        }
}, ""],
[{

        type: "button",
        label: ResourceManager.getString("plugin_layer_edit_add_point"),
        name: "plugin_layer_edit_add_point",
        icon: "hs_icon_add",
        tooltip: ResourceManager.getString("plugin_layer_edit_add_point"),
        order: 1300,
        logGroup: HSFPConstants.LogGroupTypes.SlabEdit,
        onclick: function() {

            var e = t.app.cmdManager.createCommand(HSFPConstants.CommandType.SlabEdit.AddSplitPoints, [t.sketchBuilder, t.handler.getSketchView().entity]);
            t.app.cmdManager.execute(e)
        }
}, ""],
[{

        type: "button",
        label: ResourceManager.getString("plugin_slab_edit_add_line"),
        name: "plugin_slab_edit_add_line",
        icon: "hs_toolbar_zhixian",
        hotkey: "L",
        tooltip: ResourceManager.getString("plugin_slab_edit_add_line"),
        order: 2100,
        logGroup: HSFPConstants.LogGroupTypes.SlabEdit,
        lineType: "second",
        command: HSFPConstants.CommandType.SlabEdit.DrawPolygons,
        onclick: function() {

            i.handler  &&  i.handler.onAddLine()
        }
}, ""],
[{

        type: "button",
        label: ResourceManager.getString("plugin_slab_edit_add_rect"),
        name: "plugin_slab_edit_add_rect",
        icon: "hs_toolbar_fangxing",
        hotkey: "R",
        tooltip: ResourceManager.getString("plugin_slab_edit_add_rect"),
        order: 2200,
        logGroup: HSFPConstants.LogGroupTypes.SlabEdit,
        lineType: "second",
        command: HSFPConstants.CommandType.SlabEdit.DrawRectangle,
        onclick: function() {

            i.handler  &&  i.handler.onAddRect()
        }
}, ""],
[{

        type: "button",
        label: ResourceManager.getString("plugin_slab_edit_add_polygon"),
        name: "plugin_slab_edit_add_polygon",
        icon: "hs_toolbar_duobianxing",
        hotkey: "P",
        tooltip: ResourceManager.getString("plugin_slab_edit_add_polygon"),
        order: 2300,
        logGroup: HSFPConstants.LogGroupTypes.SlabEdit,
        lineType: "second",
        command: HSFPConstants.CommandType.SlabEdit.DrawRegularPolygon,
        onclick: function() {

            i.handler  &&  i.handler.onAddPolygon()
        }
}, ""],
[{

        type: "button",
        label: ResourceManager.getString("plugin_slab_edit_add_circle"),
        name: "plugin_slab_edit_add_circle",
        icon: "hs_toolbar_yuan",
        hotkey: "C",
        tooltip: ResourceManager.getString("plugin_slab_edit_add_circle"),
        order: 2400,
        logGroup: HSFPConstants.LogGroupTypes.SlabEdit,
        lineType: "second",
        command: HSFPConstants.CommandType.SlabEdit.DrawCircle,
        onclick: function() {

            i.handler  &&  i.handler.onAddCircle()
        }
}, ""],
[{

        type: "divider",
        name: "toolbar_content_styler_divider_2",
        lineType: "second",
        order: 2500
    }, ""],
[{

        type: "button",
        label: ResourceManager.getString("plugin_slab_edit_fillet"),
        name: "plugin_slab_edit_fillet",
        icon: "hs_toolbar_daojiao",
        hotkey: "F",
        tooltip: ResourceManager.getString("plugin_slab_edit_fillet"),
        order: 2600,
        logGroup: HSFPConstants.LogGroupTypes.SlabEdit,
        lineType: "second",
        command: HSFPConstants.CommandType.SlabEdit.DrawFillet,
        onclick: function() {

            i.handler  &&  i.handler.onFillet()
        }
}, ""]
],
includeItems: ["toolBar_undo", "toolBar_redo"]
};
this.toolbarPlugin.addLinkedToolbar(this.toolbarId, this.toolbarPlugin.ToolbarIdEnum.DEFAULT_TOOLBAR_ID, a)
}
}
}])
}()
}
