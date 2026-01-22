/**
 * Module: module_785146
 * Original ID: 785146
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.exportJointMenuItems = t.exportGlobalConstructionItems = t.default = void 0;
var a = o(n(797560)),
i = n(518193),
r = o(n(697415)),
l = [{

        name: "toolBar_new",
        type: "button",
        order: 100,
        label: "toolBar_new"
    },
{

    name: "toolBar_load",
    type: "button",
    order: 300,
    label: "toolBar_load",
    hotkey: "o",
    hotkeyOptions: {

        description: "工具栏-打开",
        group: HSFPConstants.LogGroupTypes.OpenDesign
    }
},
{

    name: "toolBar_file_divider1",
    type: "divider",
    order: 400
},
{

    name: "toolBar_save",
    type: "button",
    order: 600,
    label: "toolBar_save",
    hotkey: {

        win: "ctrl+s",
        mac: "meta+s"
    },
lock: !0,
hotkeyOptions: {

    description: "工具栏-保存",
    group: HSFPConstants.LogGroupTypes.SaveDesign
}
},
{

    name: "toolBar_save_as",
    type: "button",
    order: 700,
    label: "toolBar_save_as",
    hotkey: {

        win: "ctrl+shift+s",
        mac: "meta+shift+s"
    },
hotkeyOptions: {

    description: "工具栏-另存为",
    group: HSFPConstants.LogGroupTypes.SaveDesign
}
},
{

    name: "toolBar_file_divider2",
    type: "divider",
    order: 800
},
{

    name: "toolBar_edit_properties",
    type: "button",
    order: 900,
    label: "toolBar_edit_properties"
},
{

    name: "toolBar_share_case",
    type: "button",
    order: 1e3,
    label: "toolBar_share_case"
}],
s = [{

        name: "toolbar_edit_divider1",
        type: "divider",
        order: 200
    },
{

    name: "toolBar_edit_copy",
    type: "button",
    order: 300,
    label: "toolBar_edit_copy",
    hotkey: {

        win: "ctrl+c",
        mac: "meta+c"
    },
registerHotkey: !1
},
{

    name: "toolBar_edit_cut",
    type: "button",
    order: 310,
    label: "toolBar_edit_cut",
    hotkey: {

        win: "ctrl+x",
        mac: "meta+x"
    },
registerHotkey: !1
},
{

    name: "toolBar_edit_paste",
    type: "button",
    order: 320,
    label: "toolBar_edit_paste",
    hotkey: {

        win: "ctrl+v",
        mac: "meta+v"
    },
registerHotkey: !1
},
{

    name: "toolbar_edit_divider2",
    type: "divider",
    order: 400
},
{

    name: "toolBar_edit_duplicate",
    type: "button",
    order: 500,
    label: "toolBar_edit_duplicate",
    icon: "res/ImgToolBar/menu/duplicate.svg",
    hotkey: {

        win: "ctrl+d",
        mac: "meta+d"
    },
registerHotkey: !1
},
{

    name: "toolbar_edit_divider3",
    type: "divider",
    order: 600
},
{

    name: "toolBar_edit_flip",
    type: "button",
    order: 700,
    label: "content_contextmenu_flip",
    icon: "res/ImgToolBar/menu/flip.svg"
},
{

    name: "toolBar_edit_delete",
    type: "button",
    order: 710,
    label: "toolBar_edit_delete",
    icon: "res/ImgToolBar/menu/delete.svg",
    hotkey: "Del",
    registerHotkey: !1
},
{

    name: "toolBar_edit_hide",
    type: "button",
    order: 720,
    label: "toolBar_edit_hide",
    hotkey: {

        win: "ctrl+h",
        mac: "meta+h"
    },
icon: "res/ImgToolBar/menu/hide.svg",
hotkeyOptions: {

    description: "工具栏-隐藏",
    group: HSFPConstants.LogGroupTypes.ContentOperation
}
},
{

    name: "toolbar_edit_divider4",
    type: "divider",
    order: 750
},
{

    name: "toolbar_edit_divider5",
    type: "divider",
    order: 800
},
{

    name: "toolBar_edit_group",
    type: "button",
    order: 900,
    label: "toolBar_edit_group",
    hotkey: {

        win: "ctrl+g",
        mac: "meta+g"
    },
icon: "res/ImgToolBar/menu/group.svg",
hotkeyOptions: {

    description: "工具栏-组合",
    group: HSFPConstants.LogGroupTypes.ContentOperation
}
},
{

    name: "toolBar_edit_ungroup",
    type: "button",
    order: 910,
    label: "toolBar_edit_ungroup",
    hotkey: {

        win: "ctrl+shift+g",
        mac: "meta+shift+g"
    },
icon: "res/ImgToolBar/menu/ungroup.svg",
hotkeyOptions: {

    description: "工具栏-解组",
    group: HSFPConstants.LogGroupTypes.ContentOperation
}
},
{

    name: "toolbar_edit_divider6",
    type: "divider",
    order: 1e3
}],
c = [{

        name: "toolBar_edit_emptyFurniture",
        type: "button",
        order: 200,
        label: "toolBar_edit_emptyFurniture",
        hotkey: {

            win: "shift+delete",
            mac: "shift+backspace"
        },
    hotkeyOptions: {

        description: "工具栏-清空家具",
        group: HSFPConstants.LogGroupTypes.ContentOperation
    }
},
{

    name: "toolBar_edit_emptyHardDecoration",
    type: "button",
    order: 300,
    label: "toolBar_edit_emptyHardDecoration"
},
{

    name: "toolBar_edit_emptyDecoration",
    type: "button",
    order: 400,
    label: "toolBar_edit_emptyDecoration"
},
{

    name: "toolBar_edit_emptyAuxiliaryLine",
    type: "button",
    order: 500,
    label: "toolBar_edit_emptyAuxiliaryLine"
}],
u = [{

        name: "toolBar_floorplan_auxiliaryline",
        type: "button",
        label: "toolBar_floorplan_auxiliaryline",
        order: 50,
        logGroup: HSFPConstants.LogGroupTypes.WallOperation,
        hotkey: {

            win: ["ctrl+u"],
            mac: ["meta+u"]
        }
},
{

    name: "toolBar_floorplan_mirrorHorizontal",
    type: "button",
    label: "toolBar_floorplan_mirrorHorizontal",
    order: 100,
    logGroup: HSFPConstants.LogGroupTypes.WallOperation
},
{

    name: "toolBar_floorplan_mirrorVertical",
    type: "button",
    label: "toolBar_floorplan_mirrorVertical",
    order: 200,
    logGroup: HSFPConstants.LogGroupTypes.WallOperation
},
{

    name: "toolBar_floorplan_copy",
    type: "button",
    label: "toolBar_floorplan_copy",
    order: 205,
    logGroup: HSFPConstants.LogGroupTypes.WallOperation,
    showNewCallBack: function() {

        return "true"  ! ==   localStorage.getItem("toolbar-floorplan-copy")
    }
},
{

    name: "toolbar_assistant_divider1",
    type: "divider",
    order: 225
},
{

    name: "toolBar_floorplan_alignLayers",
    order: 290,
    type: "folder",
    label: "toolBar_floorplan_alignLayers",
    labelIcon: "hs_shuxingmianban_xiangqing",
    tooltip: ResourceManager.getString("plugin_structure_align_layers_tooltip"),
    submenu: [{

            name: "toolBar_floorplan_alignToAboveLayer",
            order: 100,
            type: "button",
            label: "toolBar_floorplan_alignToAboveLayer",
            logGroup: HSFPConstants.LogGroupTypes.WallOperation
        },
    {

        name: "toolBar_floorplan_alignToBelowLayer",
        order: 200,
        type: "button",
        label: "toolBar_floorplan_alignToBelowLayer",
        logGroup: HSFPConstants.LogGroupTypes.WallOperation
    }]
},
{

    name: "toolbar_assistant_divider2",
    type: "divider",
    order: 425
},
{

    name: "toolBar_check_wall_closed",
    order: 500,
    type: "checkbox",
    label: "toolBar_check_wall_closed"
}],
d = t.exportJointMenuItems = [{

        name: "toolBar_bom_list",
        order: 600,
        type: "button",
        label: "plugin_bomlist_menu"
    }],
p = (t.exportGlobalConstructionItems = [{

        name: "toolBar_export_pic_no_furniture",
        order: 400,
        type: "button",
        label: "toolBar_export_pic_no_furniture"
    }, {

    name: "toolbar_export_divider1",
    type: "divider",
    order: 450
}, {

name: "toolbar_export_divider2",
type: "divider",
order: 550
}, {

name: "toolBar_export_model_summary",
order: 580,
type: "button",
label: "toolBar_export_model_summary"
}, {

name: "toolBar_bom_list",
order: 600,
type: "button",
label: "plugin_bomlist_menu",
infoIcon: {

    icon: "hs_shuxingmianban_jieshi",
    hoverIcon: "hs_shuxingmianban_jieshihover",
    fontSize: "16px",
    tooltip: {

        placement: "left",
        trigger: "hover",
        imgUrl: r.default,
        textKey: "bom_list_function_description",
        offset: {

            x: 14,
            y: 0
        },
    isParentLocation: !0
}
}
}], [{

name: "setting_dim_inner",
order: 110,
type: "radio",
label: "setting_dim_inner",
groupId: "lineDimession",
logGroup: HSFPConstants.LogGroupTypes.ViewOperation
}, {

name: "setting_dim_center",
order: 120,
type: "radio",
label: "setting_dim_center",
groupId: "lineDimession",
logGroup: HSFPConstants.LogGroupTypes.ViewOperation
}, {

name: "setting_dim_hide",
order: 130,
type: "radio",
label: "setting_dim_hide",
groupId: "lineDimession",
logGroup: HSFPConstants.LogGroupTypes.ViewOperation
}]),
g = [{

        name: "toolbar_toggleLight",
        type: "checkbox",
        label: ResourceManager.getString("toolbar_toggleCustomizedLight"),
        settingKey: "lightVisible"
    },
{

    name: "toolbar_toggleCustomizedAccessory",
    type: "checkbox",
    label: ResourceManager.getString("toolbar_toggleCustomizedAccessory"),
    settingKey: "customizedAccessoryVisible"
},
{

    name: "toolbar_toggleElectricalAppliances",
    type: "checkbox",
    label: ResourceManager.getString("toolbar_toggleElectricalAppliances"),
    settingKey: "electricalAppliancesVisible"
},
{

    name: "toolbar_toggleOtherFurniture",
    type: "checkbox",
    label: ResourceManager.getString("toolbar_toggleCustomizedOtherFurniture"),
    settingKey: "otherFurnitureVisible"
}],
m = [{

        name: "toolbar_toggleCustomizedFurniture",
        type: "checkbox",
        label: ResourceManager.getString("other"),
        settingKey: "customizedFurnitureVisible",
        logGroup: HSFPConstants.LogGroupTypes.ViewOperation
    },
{

    name: "toolbar_toggleCabinetDoor",
    type: "checkbox",
    label: ResourceManager.getString("toolbar_toggleCabinetDoor"),
    settingKey: "cabinetDoorVisible",
    logGroup: HSFPConstants.LogGroupTypes.ViewOperation
},
{

    name: "toolbar_toggleMarketingCabinet",
    type: "checkbox",
    label: "toolbar_toggleCupboard",
    settingKey: "marketingCabinetVisible"
},
{

    name: "toolbar_toggleMarketingCloset",
    type: "checkbox",
    label: "toolbar_toggleWardrobe",
    settingKey: "marketingClosetVisible"
},
{

    name: "toolbar_toggleMarketingSystemCabinet",
    type: "checkbox",
    label: "toolbar_toggleSystemCabinet",
    settingKey: "marketingSystemCabinetVisible"
},
{

    name: "toolbar_toggleMarketingDecoration",
    type: "checkbox",
    label: "toolbar_toggleGarnish",
    settingKey: "marketingDecorationVisible"
}],
h = [{

        name: "toolbar_gypsum",
        type: "checkbox",
        label: "toolbar_gypsum",
        order: 0,
        settingKey: "gypsumMoldingVisible"
    },
{

    name: "toolbar_baseboard",
    type: "checkbox",
    label: "toolbar_baseboard",
    order: 10,
    settingKey: "baseboardMoldingVisible"
},
{

    name: "toolbar_decoration",
    type: "checkbox",
    label: "toolbar_decoration",
    order: 20,
    settingKey: "decorationMoldingVisible"
}],
f = function() {

    var e;
    return [{

            name: "toolbar_toggleShowAll",
            order: 50,
            type: "button",
            label: "toolbar_toggleShowAll",
            hotkey: {

                win: "ctrl+shift+h",
                mac: "meta+shift+h"
            },
        hotkeyOptions: {

            description: "工具栏-显示所有隐藏"
        },
    logGroup: HSFPConstants.LogGroupTypes.ContentOperation
},
{

    name: "toolbar_toggleHiddenModelList",
    type: "folder",
    order: 60,
    delayDisappearTime: 200,
    className: "thirdLevelFolder",
    label: "toolbar_toggleHiddenModelList",
    enable: (null   == =  (e = i.HSApp.Util.Design.getHiddenModelsInEnv())  ||  void 0   == =  e ? void 0 : e.length) > 0
}]
};
t.default = function() {

    return [{

            name: "toolBar_file",
            type: "folder",
            order: 100,
            label: "toolBar_file",
            icon: "hs_toolbar_wenjian",
            submenu: l
        },
    {

        name: "toolBar_save",
        type: "button",
        order: 150,
        label: "toolBar_save",
        icon: "hs_toolbar_baocun",
        hotkey: {

            win: "ctrl+s",
            mac: "meta+s"
        },
    hotkeyOptions: {

        description: "工具栏-保存",
        group: HSFPConstants.LogGroupTypes.SaveDesign
    },
lock: !0
},
{

    name: "toolBar_undo",
    order: 200,
    label: "toolBar_undo",
    icon: "hs_toolbar_chexiao",
    hotkey: {

        win: "ctrl+z",
        mac: "meta+z",
        isSoloHandler: !0
    },
hotkeyOptions: {

    description: "工具栏-撤销"
}
},
{

    name: "toolBar_redo",
    order: 250,
    label: "toolBar_redo",
    icon: "hs_toolbar_huifu",
    hotkey: {

        win: "ctrl+y",
        mac: "meta+y",
        isSoloHandler: !0
    },
hotkeyOptions: {

    description: "工具栏-撤销"
}
},
{

    name: "toolBar_clear",
    order: 300,
    label: "toolBar_clear",
    icon: "hs_toolbar_qingkong1",
    submenu: c
},
{

    name: "toolBar_root_divider1",
    type: "divider",
    order: 300
},
{

    name: "toolBar_construction",
    type: "folder",
    order: 400,
    label: "toolBar_construction",
    icon: "hs_toolbar_huxing",
    submenu: u,
    count: "true"  ! ==   localStorage.getItem("toolbar-floorplan-copy")
},
{

    name: "toolBar_assistant",
    type: "folder",
    order: 500,
    label: "toolBar_assistant",
    icon: "hs_toolbar_gongju1",
    submenu: [{

            name: "toolBar_material_brush",
            type: "button",
            order: 100,
            label: "toolBar_material_brush",
            command: HSFPConstants.CommandType.MaterialBrush,
            getBenefitAmount: function() {

                var e,
                t = i.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MaterialBrush);
                return null  ==  t  ||  null   == =  (e = t.getBenefitAmount)  ||  void 0   == =  e ? void 0 : e.call(t)
            },
        showMarketModal: function() {

            var e,
            t = i.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MaterialBrush);
            return null  ==  t  ||  null   == =  (e = t.showMarketModal)  ||  void 0   == =  e ? void 0 : e.call(t)
        },
    hotkey: {

        win: ["B"],
        mac: ["B"]
    },
logGroup: HSFPConstants.LogGroupTypes.FaceOperation
},
{

    name: "toolBar_measure",
    order: 200,
    type: "button",
    label: "toolBar_measure",
    hotkey: "u",
    hotkeyOptions: {

        description: "工具栏-标尺"
    },
command: "".concat(HSFPConstants.CommandType.MeasureTool, ", ").concat(HSFPConstants.CommandType.MeasureTool3D),
logGroup: HSFPConstants.LogGroupTypes.ViewOperation
}]
},
{

    name: "toolBar_edit",
    type: "folder",
    order: 550,
    label: "toolBar_edit_empty",
    icon: "hs_toolbar_bianji",
    submenu: s,
    visible: !1
},
{

    name: "toolbar_viewOptions",
    order: 500,
    type: "folder",
    label: "toolbar_viewOptions",
    icon: "hs_toolbar_xianshisuoyou",
    firstTooltip: ResourceManager.getString("toolbar_view_tips"),
    showTipBySignal: !0,
    delayDisappearTime: 200,
    submenu: [{

            name: "toolbar_viewOptionsModel",
            type: "folder",
            order: 50,
            label: "toolbar_viewOptionsModel",
            delayDisappearTime: 200,
            submenu: f()
        },
    {

        name: "toolbar_assistant_divider1",
        type: "divider",
        order: 75
    },
{

    name: "toolbar_toggleDimension",
    type: "folder",
    order: 100,
    label: "toolbar_toggleDimension",
    delayDisappearTime: 200,
    submenu: p
},
{

    name: "toolbar_toggleNoWallMode",
    type: "checkbox",
    order: 170,
    delayDisappearTime: 200,
    label: "toolbar_toggleNoWallMode",
    settingKey: "showHalfWall",
    tooltip: "toolbar_toggleNoWallMode_title"
},
{

    name: "toolbar_toggleRoof",
    type: "checkbox",
    order: 175,
    delayDisappearTime: 200,
    label: "toolbar_toggleRoof",
    checkHalfStatus: function() {

        var e,
        t = null   == =  (e = i.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ParametricRoof))  ||  void 0   == =  e ? void 0 : e.handler;
        if (t) {

            var n = HSCore.Util.Roof.getAllRoofs();
            if (0   == =  n.length) return "all";
            var o = t.getTargetsAllByVisiable(n, !0);
            return 0   == =  o.length ? "none" : o.length   == =  n.length ? "all" : "half"
        }
}
},
{

    name: "toolbar_toggleTopCeiling",
    type: "checkbox",
    order: 180,
    delayDisappearTime: 200,
    label: "toolbar_toggleTopCeiling",
    checkHalfStatus: function() {

        var e,
        t = null   == =  (e = i.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ParametricRoof))  ||  void 0   == =  e ? void 0 : e.handler;
        if (t) {

            var n = t.getAllTopCeilings();
            if (0   == =  n.length) return "all";
            var o = t.getTargetsAllByVisiable(n, !0);
            return 0   == =  o.length ? "none" : o.length   == =  n.length ? "all" : "half"
        }
}
},
{

    name: "toolbar_assistant_divider1",
    type: "divider",
    order: 200
},
{

    name: "toolbar_toggleArea",
    type: "checkbox",
    order: 300,
    delayDisappearTime: 200,
    label: "toolbar_toggleArea",
    settingKey: "roomAreaVisible",
    logGroup: HSFPConstants.LogGroupTypes.ViewOperation
},
{

    name: "toolBar_toggle2DPrecisionLocationMode",
    type: "checkbox",
    order: 350,
    delayDisappearTime: 200,
    label: "toolBar_toggle2DPrecisionLocationMode",
    tooltip: "toolBar_toggle2DPrecisionLocationMode_title",
    settingKey: "contentPrecisionLocation",
    logGroup: HSFPConstants.LogGroupTypes.ViewOperation
},
{

    name: "toolBar_toggle3DPrecisionLocationMode",
    type: "checkbox",
    order: 360,
    delayDisappearTime: 200,
    label: "toolBar_toggle3DPrecisionLocationMode",
    tooltip: "toolBar_toggle3DPrecisionLocationMode_title",
    settingKey: "contentPrecisionLocation3d",
    logGroup: HSFPConstants.LogGroupTypes.ViewOperation
},
{

    name: "toolbar_toggleRoomType",
    type: "checkbox",
    order: 400,
    delayDisappearTime: 200,
    label: "toolbar_toggleRoomType",
    settingKey: "roomTypeVisible",
    logGroup: HSFPConstants.LogGroupTypes.ViewOperation
},
{

    name: "toolbar_toggleBackground",
    type: "checkbox",
    order: 500,
    delayDisappearTime: 200,
    label: "toolbar_toggleBackground",
    settingKey: "backgroundVisible",
    isChecked: !0,
    visible: !1,
    hotkey: "h",
    hotkeyOptions: {

        description: "工具栏-背景图"
    },
logGroup: HSFPConstants.LogGroupTypes.ViewOperation
},
{

    name: "toolbar_toggleAuxiliaryLine",
    type: "checkbox",
    order: 550,
    label: "toolbar_toggleAuxiliaryLine",
    settingKey: "auxiliaryLineVisible",
    logGroup: HSFPConstants.LogGroupTypes.ViewOperation
},
{

    name: "toolbar_toggleGrid",
    type: "checkbox",
    order: 600,
    delayDisappearTime: 200,
    label: "toolbar_toggleGrid",
    settingKey: "gridVisible",
    logGroup: HSFPConstants.LogGroupTypes.ViewOperation
},
{

    name: "toolbar_viewOptions_divider1",
    type: "divider",
    order: 650
},
{

    name: "toolbar_toggleFurniture",
    type: "folder",
    isGroup: !0,
    delayDisappearTime: 200,
    order: 700,
    label: "toolbar_toggleFurniture",
    logGroup: HSFPConstants.LogGroupTypes.ViewOperation,
    settingKey: "furnitureVisible",
    submenu: g
},
{

    name: "toolbar_toggleHardModelling",
    isGroup: !0,
    type: "folder",
    delayDisappearTime: 200,
    order: 800,
    label: "toolbar_toggleHardModelling",
    logGroup: HSFPConstants.LogGroupTypes.ViewOperation,
    submenu: [{

            name: "toolbar_toggleCeiling",
            type: "checkbox",
            order: 710,
            label: "toolbar_toggleCeiling",
            settingKey: "ceilingVisible",
            logGroup: HSFPConstants.LogGroupTypes.ViewOperation
        },
    {

        name: "toolbar_toggleFeatureWall",
        type: "checkbox",
        order: 720,
        label: "toolbar_toggleFeatureWall",
        settingKey: "featureWallVisible",
        logGroup: HSFPConstants.LogGroupTypes.ViewOperation
    },
{

    name: "toolbar_togglePlatform",
    type: "checkbox",
    order: 730,
    label: "toolbar_togglePlatform",
    settingKey: "platformVisible",
    logGroup: HSFPConstants.LogGroupTypes.ViewOperation
}]
},
{

    name: "toolbar_toggleCustomizedFurniture_folder",
    isGroup: !0,
    type: "folder",
    order: 900,
    delayDisappearTime: 200,
    label: "toolbar_toggleCustomizedFurniture",
    settingKey: "customizedFurnitureVisible",
    logGroup: HSFPConstants.LogGroupTypes.ViewOperation,
    submenu: m
},
(0, a.default)((0, a.default)((0, a.default)((0, a.default)((0, a.default)({

    name: "toolbar_toggleWaterAndElec",
    isGroup: !0,
    type: "folder",
    order: 1e3
}, "isGroup", !0), "delayDisappearTime", 200), "label", "toolbar_toggleWaterAndElec"), "logGroup", HSFPConstants.LogGroupTypes.ViewOperation), "submenu", [{

    name: "toolbar_togglePowerSwitch",
    type: "checkbox",
    order: 500,
    label: "toolbar_togglePowerSwitch",
    settingKey: "powerSwitchVisible",
    logGroup: HSFPConstants.LogGroupTypes.ViewOperation
}, {

name: "toolbar_toggleStrongSocket",
type: "checkbox",
order: 550,
label: "toolbar_toggleStrongSocket",
settingKey: "strongSocketVisible",
logGroup: HSFPConstants.LogGroupTypes.ViewOperation
}, {

name: "toolbar_toggleWeakSocket",
type: "checkbox",
order: 600,
label: "toolbar_toggleWeakSocket",
settingKey: "weakSocketVisible",
logGroup: HSFPConstants.LogGroupTypes.ViewOperation
}, {

name: "toolbar_toggleWaterHole",
type: "checkbox",
order: 610,
label: "toolbar_toggleWaterHole",
settingKey: "waterHoleVisible",
logGroup: HSFPConstants.LogGroupTypes.ViewOperation
}]),
{

    name: "toolbar_toggleDIY2",
    type: "checkbox",
    order: 1150,
    delayDisappearTime: 200,
    label: "toolbar_toggleDIY2",
    settingKey: "diy2Visible",
    logGroup: HSFPConstants.LogGroupTypes.ViewOperation
},
{

    name: "toolbar_molding",
    type: "folder",
    label: ResourceManager.getString("toolbar_molding"),
    order: 1200,
    isGroup: !0,
    delayDisappearTime: 200,
    logGroup: HSFPConstants.LogGroupTypes.ViewOperation,
    submenu: h
}]
},
{

    name: "toolBar_ai_tools",
    type: "folder",
    order: 550,
    label: "toolbar_ai_tools",
    icon: "hs_toolbar_ai",
    showNewCallBack: function() {

        return "true"  ! ==   localStorage.getItem("toolbar-aimaterial")
    },
submenu: [{

        order: 0,
        name: "toolbar_ai_modeler",
        type: "button",
        label: "AI Modeler"
    },
{

    order: 2,
    name: "toolbar_ai_moodboard",
    type: "button",
    label: "AI Moodboard"
},
{

    order: 3,
    name: "toolbar_ai_material",
    type: "button",
    label: "AI Texturer",
    showNewCallBack: function() {

        return "true"  ! ==   localStorage.getItem("toolbar-aimaterial")
    }
}],
visible: "fp"   == =  i.HSApp.Config.TENANT
},
{

    name: "toolBar_root_divider2",
    type: "divider",
    order: 600
},
{

    name: "toolBar_export",
    type: "folder",
    order: 620,
    label: "toolBar_export",
    icon: "hs_toolbar_tuzhiguanli",
    submenu: d,
    styleName: "toolBar_export_floorplan"
}]
}
}
