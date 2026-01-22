/**
 * Module: Toolbar
 * Original ID: 443000
 * Exports: Toolbar
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Toolbar = void 0;
var r = a(n(796219)),
o = a(n(751224)),
i = a(n(684190)),
s = a(n(999944)),
l = n(635589),
u = n(678797),
c = n(500992);
t.Toolbar = function() {

    return (0, s.default)((function e(t, n, a) {

        (0, i.default)(this, e), this._environment = t, this.toolbarPlugin = void 0, this.pageheaderPlugin = void 0, this.handler = void 0, this.app = void 0, this.cmdMgr = void 0, this.toolbarId = void 0, this.leftItems = void 0, this.menuItems = void 0, this.rightItems = void 0, this.signalHook = void 0, this.toolbarPlugin = a[HSFPConstants.PluginType.Toolbar], this.pageheaderPlugin = a[HSFPConstants.PluginType.PageHeader], this.handler = n, this.app = HSApp.App.getApp(), this.cmdMgr = this.app.cmdManager, this.toolbarId = "roofsdrawing_toolbar"
    }), [{

        key: "activate",
        value: function() {

            this.init();
            var e = this.toolbarPlugin.getActiveToolbarId();
            return this.toolbarPlugin.activateToolbar(this.toolbarId), this.pageheaderPlugin.beforeEnterEnv(this._getPageHeaderCompleteBtn(), "left"), this.signalHook = new l.HSCore.Util.SignalHook(this), this.signalHook.listen(this.toolbarPlugin.signalToolbarChanged, this._onToolbarChanged), this.app.signalContextualtoolRefresh.dispatch({

                forceUpdate: !0
            }), e
    }
}, {

key: "_onToolbarChanged",
value: function(e) {

    e.data.newId   == =  this.toolbarId  &&  this.toolbarPlugin.showSecondToolbar(!0)
}
}, {

key: "restore",
value: function(e) {

    e  &&  this.toolbarPlugin.activateToolbar(e), this.pageheaderPlugin.afterOuterEnv(), HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.StatusBar).update(this.leftItems, this.menuItems, this.rightItems), this.signalHook.dispose(), this.signalHook = void 0
}
}, {

key: "_getPageHeaderCompleteBtn",
value: function() {

    var e = this,
    t = function() {

        var t = (0, o.default)(r.default.mark((function t() {

            var n;
            return r.default.wrap((function(t) {

                for (;;) switch (t.prev = t.next) {

                    case 0:
                    if (n = !0, e.handler.isAllDrawingRegionsValid()) {

                        t.next = 2;
                        break
                    }
                return t.next = 1, e._environment.showAutoGeneratePlaneRoofsConfirm();
                case 1:
                (n = t.sent)  &&  e.handler.autoGeneratePlaneRoofs();
                case 2:
                if (n) {

                    t.next = 3;
                    break
                }
            return t.abrupt("return");
            case 3:
            e.app.pluginManager.getPlugin(HSFPConstants.PluginType.RoofsDrawing).exitRoofsDrawing();
            case 4:
            case "end":
            return t.stop()
        }
}), t)
})));
return function() {

    return t.apply(this, arguments)
}
}();
return {

    getRenderItem: function() {

        return React.createElement("div", {

            className: "compelete-env-btn-customized"
        }, React.createElement("div", {

        className: "compelete-btn",
        onClick: t
    }, React.createElement("div", {

    className: "complete-arrow"
}, React.createElement(u.Icons, {

type: "hs_xian_fanhui",
style: {

    fontSize: "20px"
},
className: "arrow-icon"
})), React.createElement(c.SmartText, {

className: "complete-name"
}, "".concat(ResourceManager.getString("page_header_complete")).concat(ResourceManager.getString("category_manually_draw_roof")))))
}
}
}
}, {

key: "init",
value: function() {

    var e = this,
    t = {

        addItems: [
            [{

                    type: "button",
                    label: ResourceManager.getString("toolBar_save_title"),
                    name: "save",
                    icon: "hs_toolbar_baocun",
                    tooltip: ResourceManager.getString("toolBar_save_title"),
                    lock: !0,
                    order: 102,
                    logGroup: HSFPConstants.LogGroupTypes.RoofsDrawing,
                    onclick: function() {

                        e.app.cmdManager.cancel(), e.handler  &&  e.handler.onApplySave()
                    }
            }, ""],
    [{

            type: "button",
            label: ResourceManager.getString("toolBar_clear"),
            name: "plugin_roofs_drawing_clear",
            icon: "hs_toolbar_qingkong1",
            tooltip: ResourceManager.getString("toolBar_clear"),
            order: 251,
            logGroup: HSFPConstants.LogGroupTypes.RoofsDrawing,
            onclick: function() {

                e._environment  &&  (HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "clear_click_event", {

                    IF_env: HSApp.App.getApp().activeEnvironmentId
                }), e._environment.onRecoverAll())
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
    command: HSFPConstants.CommandType.RoofsDrawing.AddGuideLines,
    order: 1101,
    logGroup: HSFPConstants.LogGroupTypes.RoofsDrawing,
    onclick: function() {

        (e.app.cmdManager.cancel(), e.handler)  &&  (HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "guideline_add_event", {

            IF_env: HSApp.App.getApp().activeEnvironmentId
        }), e.handler.onAddGuideLine())
}
}, "toolBar_guide_line"],
[{

        type: "button",
        label: ResourceManager.getString("plugin_customized_toolbar_clearguidelines"),
        name: "toolBar_clear_guide_lines",
        command: HSFPConstants.CommandType.Guideline,
        order: 1102,
        logGroup: HSFPConstants.LogGroupTypes.RoofsDrawing,
        onclick: function() {

            (e.app.cmdManager.cancel(), e.handler)  &&  (HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "guideline_clear_event", {

                IF_env: HSApp.App.getApp().activeEnvironmentId
            }), e.handler.onClearGuideLines())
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
        logGroup: HSFPConstants.LogGroupTypes.RoofsDrawing,
        onclick: function() {

            (e.app.cmdManager.cancel(), e.handler)  &&  (HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "ruler_click_event", {

                IF_env: HSApp.App.getApp().activeEnvironmentId
            }), e.handler.onMeasureTool())
    }
}, ""],
[{

        type: "button",
        label: ResourceManager.getString("plugin_cusomized_feature_modeling_catalog_draw_shape_L"),
        name: "plugin_roofsdrawing_edit_add_line",
        icon: "hs_toolbar_zhixian",
        hotkey: "L",
        tooltip: ResourceManager.getString("plugin_cusomized_feature_modeling_catalog_draw_shape_L"),
        order: 2100,
        logGroup: HSFPConstants.LogGroupTypes.RoofsDrawing,
        lineType: "second",
        command: HSFPConstants.CommandType.RoofsDrawing.DrawPolygons,
        onclick: function() {

            e.app.cmdManager.cancel(), e.handler  &&  e.handler.onAddLine()
        }
}, ""],
[{

        type: "button",
        label: ResourceManager.getString("plugin_cusomized_feature_modeling_catalog_draw_shape_R"),
        name: "plugin_roofsdrawing_edit_add_rect",
        icon: "hs_toolbar_fangxing",
        hotkey: "R",
        tooltip: ResourceManager.getString("plugin_cusomized_feature_modeling_catalog_draw_shape_R"),
        order: 2200,
        logGroup: HSFPConstants.LogGroupTypes.RoofsDrawing,
        lineType: "second",
        command: HSFPConstants.CommandType.RoofsDrawing.DrawRectangle,
        onclick: function() {

            e.app.cmdManager.cancel(), e.handler  &&  e.handler.onAddRect()
        }
}, ""]
],
includeItems: ["toolBar_undo", "toolBar_redo"]
};
this.toolbarPlugin.addLinkedToolbar(this.toolbarId, this.toolbarPlugin.ToolbarIdEnum.DEFAULT_TOOLBAR_ID, t)
}
}])
}()
}
