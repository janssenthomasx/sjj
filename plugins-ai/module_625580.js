/**
 * Module: module_625580
 * Original ID: 625580
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = n(635589),
i = a(n(898651)),
r = n(736202),
l = n(185445),
s = n(569899),
c = {

    onPopulatePropertyBar: function(e) {

        var t = HSApp.App.getApp(),
        n = e.data,
        a = t.selectionManager.selected(),
        o = !0,
        i = t.cmdManager.getRunningCommands(),
        r = !1,
        l = t.cmdManager.current;
        !l  ||  l.type  ! ==   HSFPConstants.CommandType.CreateRectTgWall  &&  l.type  ! ==   HSFPConstants.CommandType.CreatePolygonTgWall  &&  l.type  ! ==   HSFPConstants.CommandType.CreateTgWall  &&  l.type  ! ==   HSFPConstants.CommandType.CreateFreeformNGWall  ||  (r = !0),
        (i.find((function(e) {

            return e.type   == =  HSFPConstants.CommandType.AddMaterial  ||  "hsw.plugin.materialbrush.MaterialBrush"   == =  e.type
        }))  ||  l  &&  (l.type   == =  HSFPConstants.CommandType.CustomizedTiles  ||  l.type   == =  HSFPConstants.CommandType.ShapeDecoration))  &&  (o = !1),
    0   == =  a.length  &&  (r ? this._setDrawingWallItems(n) : (t.isUnderDefaultEnvironment()  ||  t.environmentManager.activeEnvironmentId   == =  HSFPConstants.Environment.EditOriginDesign)  &&  o ? this._setWallSettingItems(n) : this._setNoChoiceItems(n))
},
onEditLayerSlabsProfile: function() {

    var e = HSApp.App.getApp(),
    t = e.floorplan.scene.activeLayer;
    if (Object.values(t.floorSlabs).length < 1) LiveHint.show(ResourceManager.getString("ngwall_defineroomfirst"), 3e3, void 0, {

        canclose: !0
    });
else {

    var n = function() {

        e.switchTo2DView(),
        HSApp.App.getApp().userTrackLogger.push("slab.edit", {

            activeSection: HSFPConstants.LogGroupTypes.SlabOperation,
            activeSectionName: "楼板编辑操作",
            clicksRatio: {

                id: "slab.edit",
                name: "编辑楼板"
            }
    }, {
}),
e.pluginManager.getPlugin(HSFPConstants.PluginType.LayerEdit).enterSlabEdit()
};
(0, s.isRoomDataValid)(t, n)  &&  n()
}
},
_setWallSettingItems: function(e) {

    var t = this,
    n = HSApp.App.getApp(),
    a = function(e, t) {

        return "number"  ==  typeof e  &&  "number"  ==  typeof t ? !o.HSCore.Util.Math.nearlyEquals(e, t) : e  ! ==   t
    },
i = function() {

    var e = n.floorplan.global_wall_height3d;
    return n.floorplan.scene.activeLayer  &&  (e = n.floorplan.scene.activeLayer.height),
    e
};
e.push({

    type: HSFPConstants.PropertyBarType.PropertyBar,
    label: ResourceManager.getString("setting_nav_layer"),
    enableDetailsInfo: !1
});
var r = {

    id: "parameter-setting-first-level",
    label: ResourceManager.getString("plugin_propertybar_parameter_setting"),
    type: HSFPConstants.PropertyBarType.FirstLevelNode,
    items: [],
    order: 1,
    className: "parameter-setting-first-level"
};
e.push(r);
var s = [o.HSCore.Util.Unit.LengthUnitTypeEnum.foot,
    o.HSCore.Util.Unit.LengthUnitTypeEnum.inch].includes(HSApp.App.getApp().floorplan.displayLengthUnit),
c = {

    id: "setting-base-property",
    parentId: "parameter-setting-first-level",
    label: ResourceManager.getString("plugin_propertybar_base_property"),
    type: HSFPConstants.PropertyBarType.SecondLevelNode,
    items: [{

            id: "base-property-area",
            type: HSFPConstants.PropertyBarType.DropdownAreaList,
            data: {

                defaultKey: n.floorplan.displayAreaType,
                options: [{

                        id: o.HSCore.Model.FloorplanDisplayAreaEnum.Outer,
                        label: ResourceManager.getString("plugin_propertybar_base_property_area_outer"),
                        tooltipText: ResourceManager.getString("plugin_propertybar_base_property_area_outer_tip")
                    },
                {

                    id: o.HSCore.Model.FloorplanDisplayAreaEnum.Inside,
                    label: ResourceManager.getString("plugin_propertybar_base_property_area_inside"),
                    tooltipText: ResourceManager.getString("plugin_propertybar_base_property_area_inside_tip")
                },
            {

                id: o.HSCore.Model.FloorplanDisplayAreaEnum.Used,
                label: ResourceManager.getString("plugin_propertybar_base_property_area_used"),
                tooltipText: ResourceManager.getString("plugin_propertybar_base_property_area_used_tip")
            }],
    onChange: function(e) {

        if (a(n.floorplan.displayAreaType, e)) {

            var t = n.cmdManager,
            o = t.createCommand(HSFPConstants.CommandType.ChangeGlobalAreaType, [n.floorplan, e]);
            t.execute(o),
            t.complete()
        }
},
calcArea: function(e) {

    var t,
    a = HSApp.Util.Floorplan.getFloorplanGrossFloorArea;
    e   == =  o.HSCore.Model.FloorplanDisplayAreaEnum.Inside ? a = HSApp.Util.Floorplan.getFloorplanGrossInternalArea : e   == =  o.HSCore.Model.FloorplanDisplayAreaEnum.Used  &&  (a = HSApp.Util.Floorplan.getFloorplanUsableArea);
    var i = 0;
    return i = (null  ==  n  ||  null   == =  (t = n.appSettings)  ||  void 0   == =  t ? void 0 : t.displayMode)   == =  HSApp.App.DisplayModeEnum.SingleLayer ? a(n.floorplan, void 0, n.floorplan.scene.activeLayer) : a(),
    s  &&  (i  *=  10.7639104),
    i.toFixed(2)
}
}
}],
order: 9
};
e.push(c);
var u = {

    id: "wall-setting",
    parentId: "parameter-setting-first-level",
    label: ResourceManager.getString("setting_nav_wall"),
    type: HSFPConstants.PropertyBarType.SecondLevelNode,
    items: [],
    order: 10
};
e.push(u);
var p = {

    parentId: "wall-setting",
    label: ResourceManager.getString("plugin_setting_lockwall"),
    id: "lockWallSwitch",
    type: HSFPConstants.PropertyBarType.Switch,
    order: 10,
    data: {

        label: ResourceManager.getString("plugin_setting_lockwall"),
        checked: n.floorplan.isWallFreezed,
        icon: {

            tooltip: ResourceManager.getString("plugin_setting_lockwall_tooltip")
        },
    onChange: function(e) {

        if (a(n.floorplan.isWallFreezed, e)) {

            var t = n.cmdManager,
            o = t.createCommand(HSFPConstants.CommandType.ChangeWallFreezed, [n.floorplan, e]);
            t.execute(o, e),
            t.complete()
        }
},
disabled: !1
}
};
e.push(p);
var d = (0, l.getUnitParam)(),
g = (o.HSConstants.Constants.MAX_WALL_THICKNESS * d).toFixed(2),
f = (o.HSConstants.Constants.MIN_WALL_THICKNESS * d).toFixed(2),
m = {

    id: "wallSize",
    parentId: "wall-setting",
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    order: 20,
    label: ResourceManager.getString("catalog_product_item_size"),
    items: [{

            id: "setGlobalHeight",
            type: HSFPConstants.PropertyBarType.LengthInput,
            order: 10,
            data: {

                label: "".concat(ResourceManager.getString("setting_global_height")),
                className: "width-input-control",
                value: i(),
                options: {

                    displayDigits: n.floorplan.displayLengthPrecisionDigits,
                    rules: {

                        range: {

                            min: o.HSConstants.Constants.MIN_WALL_3D_HEIGHT,
                            max: o.HSConstants.Constants.MAX_WALL_3D_HEIGHT
                        },
                    positiveOnly: !0
                },
            includeUnit: !0,
            readOnly: !1
        },
    onValueChange: function(e) {

        var t = e.detail.value;
        a(t, i())  &&  function(e) {

            var t = n.cmdManager,
            a = n.floorplan.scene.activeLayer;
            if (a) {

                var o = t.createCommand(HSFPConstants.CommandType.ChangeLayerHeight, [n, a, e]);
                t.execute(o),
                t.complete()
            } else {

            var i = t.createCommand(HSFPConstants.CommandType.ChangeGlobalHeight, [n.floorplan]);
            t.execute(i, e),
            t.complete()
        }
}(t)
}
}
},
{

    id: "setGlobalWidth",
    type: HSFPConstants.PropertyBarType.DropdownInput,
    order: 20,
    data: {

        title: ResourceManager.getString("setting_global_width"),
        tooltip: ResourceManager.getString("plugin_setting_wallwidth_tooltip"),
        defaultValue: (n.floorplan.globalWallWidth * d).toFixed(2),
        editable: !0,
        suffix: HSApp.App.getApp().floorplan.displayLengthUnit,
        options: (0, l.getWidthOptions)(d),
        validOptions: {

            checkValid: function(e) {

                return e  >=  f  &&  e  <=  g
            },
        errorTip: "".concat(f, " ~ ").concat(g)
    },
onChange: function(e) {

    var t = e / d;
    a(t, n.floorplan.globalWallWidth)  &&  function(e) {

        var t = n.cmdManager,
        a = t.createCommand(HSFPConstants.CommandType.ChangeGlobalWidth, [n]);
        t.execute(a, e),
        t.complete()
    }(t)
}
}
}]
};
e.push(m);
var h = n.appSettings.isSingleRoomMode,
y = HSApp.App.getApp().appParams.multiLayer;
if ((adskUser.is3dGeneralWhitelist  ||  y)  &&  !h) {

    var v = {

        id: "clearAllCall-imageTextButton",
        parentId: "wall-setting",
        type: HSFPConstants.PropertyBarType.Button,
        order: 30,
        data: {

            className: "clear-all-wall",
            text: ResourceManager.getString("setting_clear_all_wall"),
            onClick: function() {

                MessageBox.create(ResourceManager.getString("plugin_layer_edit_delete_wall_msgBox_tip"), [ResourceManager.getString("cancel"), ResourceManager.getString("confirm")], 1, {

                    title: "",
                    disablemask: !0,
                    dontShowAgain: !1
                }).show((function(e) {

                1  ! ==   e  &&  0   == =  e  &&  function() {

                    var e = n.cmdManager,
                    t = n.floorplan.scene.activeLayer;
                    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.MultiLayer, "clear_walls_event");
                    var a = e.createCommand(HSFPConstants.CommandType.CleanupLayer, [t]);
                    e.execute(a), e.complete(a)
                }()
        })),
    n.userTrackLogger.push("delete.AllWall", {

        description: "点击属性面板-删除墙体",
        group: HSFPConstants.LogGroupTypes.WallOperation,
        activeSection: HSApp.Util.EventGroupEnum.Propertybar
    })
}
}
};
e.push(v);
var C = {

    id: "slab-setting",
    parentId: "parameter-setting-first-level",
    label: ResourceManager.getString("setting_nav_slab"),
    type: HSFPConstants.PropertyBarType.SecondLevelNode,
    items: [],
    order: 20
};
e.push(C);
var _ = {

    id: "setSlabThickness",
    parentId: "slab-setting",
    type: HSFPConstants.PropertyBarType.LengthInput,
    order: 10,
    data: {

        label: "".concat(ResourceManager.getString("setting_slab_thickness")),
        className: "slab-thickness-input-control",
        value: n.floorplan.scene.activeLayer.slabThickness,
        options: {

            displayDigits: n.floorplan.displayLengthPrecisionDigits,
            rules: {

                range: {

                    min: o.HSConstants.Constants.MIN_WALL_THICKNESS,
                    max: o.HSConstants.Constants.MAX_WALL_THICKNESS
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
onValueChange: function(e) {

    var t = e.detail.value,
    o = n.floorplan.scene.activeLayer;
    a(t, o.slabThickness)  &&  function(e, t) {

        var a = n.cmdManager,
        o = a.createCommand(HSFPConstants.CommandType.ChangeLayerThickness, [n, e, t]);
        a.execute(o),
        a.complete()
    }(o, t)
}
}
};
e.push(_);
var S = {

    id: "editSlab-imageTextButton",
    parentId: "slab-setting",
    type: HSFPConstants.PropertyBarType.Button,
    order: 30,
    data: {

        className: "edit-slab btn-enter-env",
        label: ResourceManager.getString("setting_edit_slab"),
        type: "icon",
        labelPosition: "left",
        icon: "hs_xiao_danjiantou_you",
        onClick: function() {

            t.onEditLayerSlabsProfile()
        }
}
};
e.push(S)
}
},
_setDrawingWallItems: function(e) {

    var t = HSApp.App.getApp(),
    n = t.cmdManager.current;
    if (0   == =  e.length  &&  n  &&  [HSFPConstants.CommandType.CreateTgWall, HSFPConstants.CommandType.CreateRectTgWall, HSFPConstants.CommandType.CreatePolygonTgWall].includes(n.type)) {

        e.push({

            id: "propertybar-drawingwall",
            type: HSFPConstants.PropertyBarType.PropertyBar,
            label: ResourceManager.getString("setting_nav_drawingwall"),
            enableDetailsInfo: !1
        });
    var a,
    i = {

        parentId: "propertybar-drawingwall",
        id: "parameter-setting-first-level",
        label: ResourceManager.getString("plugin_propertybar_parameter_setting"),
        type: HSFPConstants.PropertyBarType.FirstLevelNode,
        items: [],
        order: 1,
        className: "parameter-setting-first-level"
    },
s = {

    id: "content-second-level",
    parentId: "parameter-setting-first-level",
    label: ResourceManager.getString("plugin_wallproperty_base_property"),
    type: HSFPConstants.PropertyBarType.SecondLevelNode,
    items: [],
    order: 1,
    className: "content-second-level"
},
c = {

    id: "content-thrid-level-drawing-params",
    parentId: "content-second-level",
    label: ResourceManager.getString("plugin_wallproperty_drawing_params"),
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    items: [],
    order: 2,
    className: "content-second-level content-thrid-level-size"
},
u = {

    id: "content-thrid-level-size",
    parentId: "content-second-level",
    label: ResourceManager.getString("plugin_propertybar_size_setting"),
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    items: [],
    order: 3,
    className: "content-second-level content-thrid-level-size"
},
p = {

    id: "content-thrid-level-property",
    parentId: "content-second-level",
    label: ResourceManager.getString("common_attribute"),
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    items: [],
    order: 4,
    className: "content-second-level content-thrid-level-property"
};
e.push(i),
e.push(s),
e.push(c),
e.push(u),
e.push(p),
n.type   == =  HSFPConstants.CommandType.CreateTgWall  &&  (a = n.wallType),
[r.WallType.ArcHeight,
    r.WallType.ArcThree].includes(a)  &&  e.push({

    id: "wallTypeDropdown",
    type: HSFPConstants.PropertyBarType.DropdownInput,
    parentId: "content-thrid-level-drawing-params",
    order: 10,
    data: {

        title: ResourceManager.getString("plugin_wallproperty_drawing_arc_type"),
        defaultValue: appSettingsUtil.wallArcHeight ? r.WallType.ArcHeight : r.WallType.ArcThree,
        options: [{

                id: r.WallType.ArcHeight,
                title: ResourceManager.getString("category_arc_high")
            }, {

            id: r.WallType.ArcThree,
            title: ResourceManager.getString("category_arc_3_points")
        }],
onChange: function(e) {

    n.updateSetting({

        wallArcHeight: e   == =  r.WallType.ArcHeight
    })
}
}
}),
e.push({

    id: "wallPositionMode",
    type: HSFPConstants.PropertyBarType.DropdownInput,
    parentId: "content-thrid-level-drawing-params",
    order: 20,
    data: {

        title: ResourceManager.getString("plugin_wallproperty_wall_position_type"),
        defaultValue: appSettingsUtil.wallMode,
        options: [{

                id: o.HSCore.Model.WallMode.Inner,
                title: ResourceManager.getString("category_wall_mode_inner")
            }, {

            id: o.HSCore.Model.WallMode.Middle,
            title: ResourceManager.getString("category_wall_mode_middle")
        }, {

        id: o.HSCore.Model.WallMode.Outer,
        title: ResourceManager.getString("category_wall_mode_outer")
    }],
onChange: function(e) {

    n.updateSetting({

        wallMode: e
    })
}
}
}),
a  &&  e.push({

    id: "wallOrthoMode",
    parentId: "content-thrid-level-drawing-params",
    type: HSFPConstants.PropertyBarType.Switch,
    order: 30,
    data: {

        label: ResourceManager.getString("plugin_wallproperty_wall_ortho_mode"),
        checked: appSettingsUtil.orthoModeOn,
        onChange: function(e) {

            n.updateSetting({

                orthoModeOn: e
            }), t.signalCustomFunctionStart.dispatch({

            key: "house.template.arcWall.orthogonal"
        })
}
}
});
var d = (0, l.getUnitParam)(),
g = (o.HSConstants.Constants.MAX_WALL_THICKNESS * d).toFixed(2),
f = (o.HSConstants.Constants.MIN_WALL_THICKNESS * d).toFixed(2);
e.push({

    id: "widthInput",
    type: HSFPConstants.PropertyBarType.DropdownInput,
    parentId: "content-thrid-level-size",
    order: 40,
    data: {

        title: ResourceManager.getString("plugin_wallproperty_width"),
        defaultValue: (appSettingsUtil.wallWidth * d).toFixed(2),
        editable: !0,
        suffix: HSApp.App.getApp().floorplan.displayLengthUnit,
        options: (0, l.getWidthOptions)(d),
        validOptions: {

            checkValid: function(e) {

                return e  >=  f  &&  e  <=  g
            },
        errorTip: "".concat(f, " ~ ").concat(g)
    },
onChange: function(e) {

    return n.updateSetting({

        wallWidth: e / d
    })
}
}
});
var m = "plugin_wallproperty_wallLoadBearing_title",
h = "plugin_wallproperty_wallUnLoadBearing_title";
e.push({

    id: "wallLoadBearingCheckBox",
    type: HSFPConstants.PropertyBarType.RadioButton,
    parentId: "content-second-level",
    order: 50,
    data: {

        label: ResourceManager.getString("plugin_wallproperty_wallLoadBearing_label"),
        defaultValue: appSettingsUtil.wallIsBearing ? m : h,
        values: [h, m],
        onChange: function(e) {

            var t = e.detail.value   == =  m;
            n.updateSetting({

                wallIsBearing: t
            })
    }
}
})
}
},
_setNoChoiceItems: function(e) {

    if (0   == =  e.length) {

        var t = {

            id: "parameter-setting-first-level",
            label: ResourceManager.getString("plugin_propertybar_parameter_setting"),
            type: HSFPConstants.PropertyBarType.FirstLevelNode,
            items: [],
            order: 1,
            className: "parameter-setting-first-level"
        };
    e.push(t);
    var n = ResourceManager.getString("plugin_right_propertybar_none_select"),
    a = {

        id: "noneChoice",
        parentId: "parameter-setting-first-level",
        type: HSFPConstants.PropertyBarType.NoChoice,
        order: 10,
        data: {

            src: i.default,
            hint: n,
            className: "noneChoice"
        }
};
e.push(a)
}
}
};
t.default = c
}
