/**
 * Module: module_155906
 * Original ID: 155906
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(126007)),
c = a(n(474653)),
u = a(n(690294)),
p = a(n(304883));
n(467888);
var d = a(n(705300)),
g = n(952401),
f = n(500992),
m = n(635589),
h = a(n(189947)),
y = a(n(831042)),
v = a(n(258650)),
C = a(n(398957)),
_ = n(736202),
S = n(118374),
b = n(936885);

function M(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, P() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function P() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (P = function() {

    return !!e
})()
}
var x = n(700625),
w = function(e) {

    return e.Rect = "rect",
    e.Convex = "convex",
    e.LShape = "l-shape",
    e
}(w  ||  {
});
t.default = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = M(this, t, [e])).eventTrack = void 0,
        n.signalHook = void 0,
        n.latestItemId = void 0,
        n.latestItemId = "",
        n.state = {

            showRoomscan: !1,
            iconfontStyle: {

                fontSize: "44px"
            },
        showCatalogDrawExploreDot: b.Utils.showMenuItemNewIcon(S.HSCatalogMenuRecordKey.UPDATE_STATUS_TEMPLATE_DATA),
        roofCurrentFreeTrial: void 0,
        roofsDrawingBuyVip: void 0,
        roofsDrawingFreeTrial: void 0
    },
n.eventTrack = HSApp.Util.EventTrack.instance(),
n.onScrollY = n.onScrollY.bind(n),
n.onCommandEnd = n.onCommandEnd.bind(n),
n.signalHook = new m.HSCore.Util.SignalHook(n),
n
}
return (0, u.default)(t, e),
(0, l.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this._updateRoofsDrawingRights(!0)
        }
}, {

key: "UNSAFE_componentWillMount",
value: function() {

    var e, t = this,
    n = HSApp.App.getApp().pluginManager.getPlugin("hsw.brand.ezhome.firstlogin.Plugin");
    !1   == =  (null   == =  (e = adskUser)  ||  void 0   == =  e ? void 0 : e.isEnterprise)  &&  this.setState({

        showRoomscan: !0
    }), this.signalHook.listen(n.signalCheckPermissionsCompleted, (function() {

    t.setState({

        showRoomscan: !adskUser.isEnterprise
    })
}))
}
}, {

key: "_updateRoofsDrawingRights",
value: (s = (0, i.default)(o.default.mark((function e() {

    var t, n, a, i, r, l = arguments;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return t = l.length > 0  &&  void 0  ! ==   l[0]  &&  l[0], n = HSApp.App.getApp(), a = n.pluginManager.getPlugin(HSFPConstants.PluginType.RoofsDrawing), e.next = 1, null  ==  a ? void 0 : a.checkEnterRights(t);
            case 1:
            return (i = e.sent)  &&  (i.isVip ? this.setState({

                roofsDrawingBuyVip: void 0,
                roofsDrawingFreeTrial: void 0
            }) : i.freeAmount > 0 ? (r = ResourceManager.getString("plugin_structure_free_trial"), this.setState({

            roofsDrawingBuyVip: void 0,
            roofsDrawingFreeTrial: {

                text: "".concat(i.freeAmount, " ").concat(r)
            }
    })) : this.setState({

    roofsDrawingBuyVip: {

        icon: "fp"   == =  HSApp.Config.TENANT ? C.default : "https://img.alicdn.com/imgextra/i3/O1CN01De3U8e1csV3S1PwWe_!!6000000003656-55-tps-20-16.svg"
    },
roofsDrawingFreeTrial: void 0
})), e.abrupt("return", i);
case 2:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return s.apply(this, arguments)
})
}, {

key: "_updateRoofCurrentFreeTrial",
value: function(e) {

    if (e  &&  !e.isVip  &&  e.freeAmount > 0) {

        var t = ResourceManager.getString("plugin_structure_free_trial");
        this.setState({

            roofCurrentFreeTrial: {

                text: "".concat(e.freeAmount, " ").concat(t)
            }
    })
} else this.setState({

roofCurrentFreeTrial: void 0
})
}
}, {

key: "dataConstruction",
value: function() {

    var e, t, n, a = this,
    r = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom),
    l = [{

            type: ResourceManager.getString("category_draw_wall"),
            isSettingVisible: !1,
            settingDescription: ResourceManager.getString("house_type_panel_wall_setting"),
            values: [{

                    type: "drop-image-button",
                    label: "",
                    icon: "",
                    iconHover: "",
                    values: [{

                            label: ResourceManager.getString("category_draw_linear_wall"),
                            icon: "center_line",
                            iconHover: "center_line_hover",
                            hotkey: {

                                win: "l",
                                mac: "l"
                            },
                        registerHotkey: !0,
                        commandValidate: function(e) {

                            return e.type   == =  HSFPConstants.CommandType.CreateTgWall  &&  [_.WallType.Line].includes(e.wallType)
                        },
                    onMouseDown: function() {

                        r.cancelSingleRoom(), HSApp.App.getApp().appSettings.layoutDesignMode  &&  HSApp.Catalog.Manager.showPageByCategoryId({

                            categoryId: HSApp.Catalog.DataConfig.MenuIdEnum.draw,
                            menuId: HSApp.Catalog.DataConfig.MenuIdEnum.draw
                        }), a.drawWallCenterLineOnClick()
                }
        }, {

        label: ResourceManager.getString("category_draw_arc_wall"),
        icon: "draw_huqiang",
        iconHover: "draw_huqiang_hover",
        hotkey: {

            win: "k",
            mac: "k"
        },
    registerHotkey: !0,
    commandValidate: function(e) {

        return e.type   == =  HSFPConstants.CommandType.CreateTgWall  &&  [_.WallType.ArcHeight, _.WallType.ArcThree].includes(e.wallType)
    },
onMouseDown: function() {

    r.cancelSingleRoom(), HSApp.App.getApp().appSettings.layoutDesignMode  &&  HSApp.Catalog.Manager.showPageByCategoryId({

        categoryId: HSApp.Catalog.DataConfig.MenuIdEnum.draw,
        menuId: HSApp.Catalog.DataConfig.MenuIdEnum.draw
    }), a.drawWallInnerLineOnClick()
}
}]
}, {

type: "drop-image-button",
label: "",
icon: "",
iconHover: "",
values: [{

        label: ResourceManager.getString("category_draw_room"),
        icon: "draw_room",
        iconHover: "draw_room_hover",
        hotkey: "r",
        registerHotkey: !0,
        commandValidate: function(e) {

            return e.type   == =  HSFPConstants.CommandType.CreateRectTgWall
        },
    onMouseDown: function() {

        a.drawRoomOnClick(w.Rect)
    }
}, {

label: ResourceManager.getString("category_draw_l_room"),
icon: "room1",
iconHover: "room1_hover",
onMouseDown: function() {

    a.drawRoomOnClick(w.LShape)
}
}, {

label: ResourceManager.getString("category_draw_t_room"),
icon: "room2",
iconHover: "room2_hover",
onMouseDown: function() {

    a.drawRoomOnClick(w.Convex)
}
}],
showNewCallBack: function() {

    return b.Utils.showMenuItemNewIcon(S.HSCatalogMenuRecordKey.NEW_STATUS_FOR_CREATE_POLYGON_WALL)
}
}, {

label: ResourceManager.getString("category_draw_area"),
icon: "draw_area",
iconHover: "draw_area_hover",
onMouseDown: function() {

    b.Utils.recordHideMenuItemNewIcon(S.HSCatalogMenuRecordKey.NEW_STATUS_FOR_CREATE_OUTDOOR), a._logAddStructure("目录添加外部区域", "category_draw_area"), a.drawAreaOnClick()
},
showNewCallBack: function() {

    return b.Utils.showMenuItemNewIcon(S.HSCatalogMenuRecordKey.NEW_STATUS_FOR_CREATE_OUTDOOR)
}
}]
}, {

type: ResourceManager.getString("category_door_window"),
isSettingVisible: !1,
values: [{

        type: "drop-image-button",
        label: "",
        icon: "",
        iconHover: "",
        values: [{

                label: ResourceManager.getString("category_single_door"),
                icon: "single_door",
                iconHover: "single_door_hover",
                onMouseDown: function() {

                    a._logAddOpening("目录添加单开门", "category_single_door"), a.addItemToCanvas("6124718c-40c3-4b7a-b3d3-c53374403c8a")
                }
        }, {

        label: ResourceManager.getString("category_double_door"),
        icon: "double_door",
        iconHover: "double_door_hover",
        onMouseDown: function() {

            a._logAddOpening("目录添加双开门", "category_double_door"), a.addItemToCanvas("7b69fcb1-0848-41bf-9a3d-36c395aa00d1")
        }
}, {

label: ResourceManager.getString("category_unequal_double_door"),
icon: "unequal_double_door",
iconHover: "unequal_double_door_hover",
onMouseDown: function() {

    a._logAddOpening("目录添加子母门", "category_unequal_double_door"), a.addItemToCanvas("a95e8bb5-0792-4dd5-8627-3da70ad522e6")
}
}, {

label: ResourceManager.getString("category_slide_door"),
icon: "slide_door",
iconHover: "slide_door_hover",
onMouseDown: function() {

    a._logAddOpening("目录添加移门", "category_slide_door"), a.addItemToCanvas("1eebceb1-bc0e-4e85-ac1c-72ce7cdead52")
}
}, "fp"   == =  HSApp.Config.TENANT ? {

label: ResourceManager.getString("category_pocket_door"),
icon: "pocket_door",
iconHover: "pocket_door_hover",
onMouseDown: function() {

    a._logAddOpening("目录添加口袋门", "category_pocket_door"), a.addItemToCanvas("a3958e42-77e6-460b-8471-f13c0c8fb090")
}
} : void 0].filter((function(e) {

return void 0  ! ==   e
}))
}, {

type: "drop-image-button",
label: "",
icon: "",
iconHover: "",
values: [{

        label: ResourceManager.getString("category_normal_window"),
        icon: "normal_window",
        iconHover: "normal_window_hover",
        onMouseDown: function() {

            a._logAddOpening("目录添加普通窗", "category_normal_window"), a.addItemToCanvas("3c966d5c-bd84-4858-af32-1c2ad731e2e7")
        }
}, {

label: ResourceManager.getString("category_french_window"),
icon: "french_window",
iconHover: "french_window_hover",
onMouseDown: function() {

    a._logAddOpening("目录添加落地窗", "category_french_window"), a.addItemToCanvas("1873bd72-a459-4610-8d82-62a81afa5528")
}
}]
}, {

type: "drop-image-button",
label: "",
icon: "",
iconHover: "",
values: [{

        label: ResourceManager.getString("category_angle_bay_window"),
        icon: "angle_bay_window",
        iconHover: "angle_bay_window_hover",
        onMouseDown: function() {

            a._logAddOpening("目录添加转角飘窗", "category_angle_bay_window"), a.addItemToCanvas("dc78a018-50b7-47aa-9767-d8742e323bf1")
        }
}, {

label: ResourceManager.getString("category_angle_window"),
icon: "angle_window",
iconHover: "angle_window_hover",
onMouseDown: function() {

    a._logAddOpening("目录添加转角窗", "category_angle_window"), a.addItemToCanvas("96287e41-80b3-48e6-8104-ab50f992d40d")
}
}, {

label: ResourceManager.getString("category_bay_window"),
icon: "bay_window",
iconHover: "bay_window_hover",
onMouseDown: function() {

    a._logAddOpening("目录添加飘窗", "category_bay_window"), a.addItemToCanvas("55f844be-611d-4a3c-9186-54998eed6b97")
}
}, {

label: ResourceManager.getString("category_arc_window"),
icon: "normal_huxingqiang",
iconHover: "hover_huxingqiang",
onMouseDown: function() {

    a._logAddOpening("目录添加弧形窗", "category_arc_window"), a.addItemToCanvas("4bca056e-abf7-41c4-bad4-cb0e9b30ebff")
}
}]
}]
}, {

type: ResourceManager.getString("category_structure"),
isSettingVisible: !1,
values: [{

        label: ResourceManager.getString("category_door_hole"),
        icon: "round_wall_hole",
        iconHover: "round_wall_hole_hover",
        onMouseDown: function() {

            a._logAddOpening("目录添加门洞", "category_door_hole"), a.addItemToCanvas("5987a2bb-f3cb-8489-5b33-3206de8b6d77")
        }
}, {

type: "drop-image-button",
label: "",
icon: "",
iconHover: "",
values: [{

        label: ResourceManager.getString("category_square_pillar"),
        icon: "square_pillar",
        iconHover: "square_pillar_hover",
        onMouseDown: function() {

            a._logAddStructure("目录添加方柱", "category_square_pillar"), a.addItemToCanvas("dbf4a0fe-e0ce-4def-84cd-6f6dff8b48ce")
        }
}, {

label: ResourceManager.getString("category_round_pillar"),
icon: "round_pillar",
iconHover: "round_pillar_hover",
onMouseDown: function() {

    a._logAddStructure("目录添加圆柱", "category_round_pillar"), a.addItemToCanvas("a36bf30f-9ed6-498f-ad43-a12ecd7bbc3f")
}
}]
}, {

label: ResourceManager.getString("category_beam"),
icon: "beam",
iconHover: "beam_hover",
onMouseDown: function() {

    a._logAddStructure("目录添加梁", "category_beam"), a.addItemToCanvas("3a8b5a99-0e47-4002-ba45-f564b82e76cc")
}
}, {

label: ResourceManager.getString("category_slab_open_hole"),
icon: "slab_open_hole",
iconHover: "slab_open_hole_hover",
onMouseDown: function() {

    a._logAddOpening("目录添加楼板开洞", "category_slab_open_hole"), a.addItemToCanvas("ae1bdb79-aa9a-4864-9b0f-a489e31edc99")
}
}, {

label: ResourceManager.getString("category_wall_niche"),
icon: "wall_niche",
iconHover: "wall_niche_hover",
onMouseDown: function() {

    a._logAddOpening("目录添加墙龛", "category_wall_niche"), a.addItemToCanvas("1680ea5e-02d3-4671-afec-2613b14c4464")
}
}, {

label: ResourceManager.getString("category_floor_subsidence"),
icon: "floor_subsidence",
iconHover: "floor_subsidence_hover",
onMouseDown: function() {

    a._logAddOpening("目录添加地面下沉", "category_floor_subsidence"), a.addItemToCanvas("2de86f1b-7be8-447d-82f7-b9ee4c1fb02f")
}
}, {

type: "drop-image-button",
label: "",
icon: "",
iconHover: "",
values: [{

        label: ResourceManager.getString("category_gas_flue"),
        icon: "gas_flue",
        iconHover: "gas_flue_hover",
        onMouseDown: function() {

            a._logAddStructure("目录添加烟道", "category_gas_flue"), a.addItemToCanvas("3a8b5a99-0e47-4002-ba45-f564b82e76cb")
        }
}, {

label: ResourceManager.getString("category_pipe_riser"),
icon: "pipe_normal",
iconHover: "pipe_hover",
onMouseDown: function() {

    a._logAddStructure("目录添加包立管", "category_pipe_riser"), a.addItemToCanvas("2a8b5a99-0e47-4002-ba45-f564b82e76c1")
}
}, {

label: ResourceManager.getString("category_outlet"),
icon: "paiwuguan_normal",
iconHover: "paiwuguan_hover",
onMouseDown: function() {

    a._logAddStructure("目录添加排污口", "category_outlet"), a.addItemToCanvas("39593d5a-ec07-4e31-96c4-55064590cba8")
}
}]
}]
}],
s = l[2];
return null  ==  s  ||  s.values.unshift({

    type: "drop-image-button",
    label: "",
    icon: "",
    iconHover: "",
    values: [{

            label: ResourceManager.getString("category_stair"),
            icon: "stair_normal",
            iconHover: "stair_hover",
            onMouseDown: function() {

                b.Utils.recordHideMenuItemNewIcon(S.HSCatalogMenuRecordKey.NEW_STATUS_FOR_CREATE_STRUCTURE_STAIR), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Catalog, "place_parametric_stair_event"), a._logAddStair("目录添加楼梯", "df751900-ae20-4ca0-8284-6b73b49cafa0"), a.addItemToCanvas("df751900-ae20-4ca0-8284-6b73b49cafa0", !0, !0)
            },
        showNewCallBack: function() {

            return b.Utils.showMenuItemNewIcon(S.HSCatalogMenuRecordKey.NEW_STATUS_FOR_CREATE_STRUCTURE_STAIR)
        }
}, {

label: ResourceManager.getString("category_step"),
icon: "step_normal",
iconHover: "step_hover",
onMouseDown: function() {

    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Catalog, "place_parametric_step_event"), a._logAddStair("目录添加台阶", "a0bec0b8-a5f6-40de-bcd1-be0ed1461702"), a.addItemToCanvas("a0bec0b8-a5f6-40de-bcd1-be0ed1461702", !1, !0)
}
}]
}), null  ==  s  ||  s.values.unshift({

type: "drop-image-button",
label: "",
icon: "",
iconHover: "",
currentFreeTrial: this.state.roofCurrentFreeTrial,
values: [{

        label: ResourceManager.getString("category_auto_roof"),
        icon: "roof_normal",
        iconHover: "roof_hover",
        onMouseDown: function() {

            HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Catalog, "auto_roof_event"), a.addRoof(), b.Utils.recordHideMenuItemNewIcon(S.HSCatalogMenuRecordKey.NEW_STATUS_FOR_CREATE_STRUCTURE_ROOF), a.setState({

                roofCurrentFreeTrial: void 0
            })
    }
}, {

label: ResourceManager.getString("category_manually_draw_roof"),
icon: "huizhiwuding_normal",
iconHover: "huizhiwuding_hover",
freeTrial: this.state.roofsDrawingFreeTrial,
freeTrialClick: (n = (0, i.default)(o.default.mark((function e(t) {

    var n;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (b.Utils.recordHideMenuItemNewIcon(S.HSCatalogMenuRecordKey.NEW_STATUS_FOR_ROOFS_DRAWING), !t) {

                e.next = 2;
                break
            }
        return e.next = 1, a._buyRoofsDrawing();
        case 1:
        e.next = 3;
        break;
        case 2:
        HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Catalog, "manually_draw_roof_event"), a.drawRoof();
        case 3:
        return e.next = 4, a._updateRoofsDrawingRights();
        case 4:
        n = e.sent, a._updateRoofCurrentFreeTrial(n);
        case 5:
        case "end":
        return e.stop()
    }
}), e)
}))), function(e) {

return n.apply(this, arguments)
}),
buyVip: this.state.roofsDrawingBuyVip,
buyVipClick: (t = (0, i.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return b.Utils.recordHideMenuItemNewIcon(S.HSCatalogMenuRecordKey.NEW_STATUS_FOR_ROOFS_DRAWING), e.next = 1, a._buyRoofsDrawing();
            case 1:
            return e.next = 2, a._updateRoofsDrawingRights();
            case 2:
            case "end":
            return e.stop()
        }
}), e)
}))), function() {

return t.apply(this, arguments)
}),
onMouseDown: (e = (0, i.default)(o.default.mark((function e() {

    var t;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Catalog, "manually_draw_roof_event"), a.drawRoof(), b.Utils.recordHideMenuItemNewIcon(S.HSCatalogMenuRecordKey.NEW_STATUS_FOR_ROOFS_DRAWING), e.next = 1, a._updateRoofsDrawingRights();
            case 1:
            t = e.sent, a._updateRoofCurrentFreeTrial(t);
            case 2:
            case "end":
            return e.stop()
        }
}), e)
}))), function() {

return e.apply(this, arguments)
})
}],
showNewCallBack: function() {

    return b.Utils.showMenuItemNewIcon(S.HSCatalogMenuRecordKey.NEW_STATUS_FOR_CREATE_STRUCTURE_ROOF)  ||  b.Utils.showMenuItemNewIcon(S.HSCatalogMenuRecordKey.NEW_STATUS_FOR_ROOFS_DRAWING)
}
}), l
}
}, {

key: "addRoof",
value: function() {

    var e, t = HSApp.App.getApp();
    if (t.appSettings.isSingleRoomMode) LiveHint.show(ResourceManager.getString("category_roof_exit_single_room_mode_first_tip"), 3e3, null, {

        status: "warning"
    });
else {

    var n = null   == =  (e = t.pluginManager.getPlugin(HSFPConstants.PluginType.ParametricRoof))  ||  void 0   == =  e ? void 0 : e.handler;
    if (n) {

        if (n.isValidLayer()) {

            var a = [];
            if (n.isShowAllLayer()) a = m.HSCore.Util.Roof.getRoofGenerativeLoops();
            else {

                var o = t.floorplan.scene.activeLayer;
                a = m.HSCore.Util.Roof.getRoofGenerativeLoops(o)
            }
        if (a.length) {

            if (a.some((function(e) {

                return e.roofLoopPostionType   == =  m.HSCore.Util.EnRoofLoopPositionType.Valid
            }))) return this._logAddStructure("目录添加屋顶", "category_roof"), void n.openAddEnv(a.filter((function(e) {

            return e.roofLoopPostionType   == =  m.HSCore.Util.EnRoofLoopPositionType.Valid
        })));
    if (a.some((function(e) {

        return e.roofLoopPostionType   == =  m.HSCore.Util.EnRoofLoopPositionType.Hide
    }))) {

    var i = "&nbsp;
    &nbsp;
    <span class='action'>".concat(ResourceManager.getString("category_roof_needs_to_be_shown"), "</span>");
    return void LiveHint.show(ResourceManager.getString("category_roof_has_been_generated"), void 0, (function() {

        LiveHint.hide();
        var e = m.HSCore.Util.Roof.getAllRoofs(),
        t = n.getTargetsAllByVisiable(e, !1);
        t.length > 0  &&  n.changeTargetsVisiable(t, !0)
    }), {

    canclose: !0,
    append: i
})
}
if (a.some((function(e) {

    return e.roofLoopPostionType   == =  m.HSCore.Util.EnRoofLoopPositionType.Intersect
}))) return void LiveHint.show(ResourceManager.getString("category_generated_area_has_intersecting_roofs"), 3e3, null, {

canclose: !0
})
}
}
LiveHint.show(ResourceManager.getString("category_roof_can_not_add_tip"), 3e3, null, {

    status: "warning"
})
}
}
}
}, {

key: "drawRoof",
value: (a = (0, i.default)(o.default.mark((function e() {

    var t, n, a, i, r;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (t = HSApp.App.getApp(), (n = t.pluginManager.getPlugin(HSFPConstants.PluginType.RoofsDrawing))  &&  n.canDrawRoofs()) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        return e.next = 2, this._updateRoofsDrawingRights();
        case 2:
        if (a = e.sent, this._updateRoofCurrentFreeTrial(a), !(a.isVip  ||  a.freeAmount > 0)) {

            e.next = 7;
            break
        }
    return e.next = 3, n.showLayerChooseDialog();
    case 3:
    if (!e.sent) {

        e.next = 6;
        break
    }
if (a.isVip) {

    e.next = 6;
    break
}
return e.next = 4, n.payTrialCost();
case 4:
return HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Roof, "draw_free_try_event"), e.next = 5, this._updateRoofsDrawingRights();
case 5:
i = e.sent, this._updateRoofCurrentFreeTrial(i);
case 6:
e.next = 10;
break;
case 7:
return e.next = 8, this._buyRoofsDrawing();
case 8:
return e.next = 9, this._updateRoofsDrawingRights();
case 9:
r = e.sent, this._updateRoofCurrentFreeTrial(r);
case 10:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return a.apply(this, arguments)
})
}, {

key: "_buyRoofsDrawing",
value: (n = (0, i.default)(o.default.mark((function e() {

    var t, n;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Roof, "draw_buy_membership_event"), t = HSApp.App.getApp(), n = t.pluginManager.getPlugin(HSFPConstants.PluginType.RoofsDrawing), e.next = 1, null  ==  n ? void 0 : n.showRoofsDrawingMarketModal();
            case 1:
            case "end":
            return e.stop()
        }
}), e)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "roomEnabled",
value: function() {

    return !HSApp.App.getApp().floorplan.isWallFreezed
}
}, {

key: "drawWall",
value: function(e) {

    if (this.roomEnabled()) {

        var t = function(e) {

            var t = HSApp.App.getApp();
            t.switchTo2DView();
            var n = t.cmdManager,
            a = n.createCommand(HSFPConstants.CommandType.CreateTgWall, [e]);
            n.cancel(), n.execute(a)
        };
    switch (e) {

        case "drawwithcenterline":
        t(!1);
        break;
        case "drawwithedgeline":
        t(!0)
    }
}
}
}, {

key: "drawRoom",
value: function(e) {

    if (this.roomEnabled()) {

        var t = HSApp.App.getApp();
        t.switchTo2DView();
        var n = t.cmdManager;
        n.cancel();
        var a, o;
        if (e  ==  w.Rect) {

            var i = HSFPConstants.CommandType.CreateRectTgWall,
            r = n.createCommand(i, [{
                }]);
        n.execute(r)
    } else {

    var l = HSFPConstants.CommandType.CreatePolygonTgWall,
    s = n.createCommand(l, [(a = [], o = t.pluginManager.getPlugin(HSFPConstants.PluginType.TgWall), o ? (e  ==  w.Convex ? a = o.getConvexPath() : e  ==  w.LShape  &&  (a = o.getLPath()), a) : a)]);
    n.execute(s)
}
}
}
}, {

key: "addItemToCanvas",
value: function(e, t, n) {

    var a = this;
    if (n) {

        var r = HSApp.App.getApp();
        r.is2DViewActive()  &&  r.switchTo3DView()
    }
m.HSCatalog.Manager.instance().getProductBySeekId(e).then(function() {

    var n = (0, i.default)(o.default.mark((function n(i) {

        var r, l, s, c, u, p, d;
        return o.default.wrap((function(n) {

            for (;;) switch (n.prev = n.next) {

                case 0:
                if (r = HSApp.App.getApp().cmdManager, null  !=  i  &&  i.contentType.isTypeOf(m.HSCatalog.ContentTypeEnum.ext_Obstacle) ? (a.latestItemId = e, a.signalHook.listen(r.signalCommandTerminated, a.onCommandEnd)) : a.latestItemId = "", HSApp.Catalog.Utils.switchEnvironment(i), l = HSApp.App.getApp(), s = l.is2DViewActive(), c = {

                    ignoreSnapOffset: !0,
                    defaultGround: s,
                    isAutoHeight: t
                }, r.cancel(), u = r.createCommand(HSFPConstants.CommandType.PlaceProduct, [i, c]), !m.HSCore.Util.Content.isParametricOpening(i)) {

                n.next = 2;
                break
            }
        return n.next = 1, m.HSCore.Model.ParametricOpening.preFetchDependentMeta(i);
        case 1:
        p = n.sent, (d = new Array(5)).push({

            depMates: p
        }), u = r.createCommand(HSFPConstants.CommandType.PlaceProduct, [i, c].concat(d));
    case 2:
    r.execute(u), adskUser.isLogin()  &&  HSApp.Util.Request.addToRecent(e);
    case 3:
    case "end":
    return n.stop()
}
}), n)
})));
return function(e) {

    return n.apply(this, arguments)
}
}())
}
}, {

key: "onCommandEnd",
value: function(e) {

    var t = HSApp.App.getApp().cmdManager;
    this.signalHook.unlisten(t.signalCommandTerminated), e.data  &&  "complete"   == =  e.data.status  &&  ""  ! ==   this.latestItemId  &&  this.addItemToCanvas(this.latestItemId)
}
}, {

key: "houseTypeSearchOnClick",
value: function() {

    var e = HSApp.App.getApp().pluginManager.getPlugin("hsw.brand.ezhome.floorplancollection.Plugin");
    e  &&  e.show({

        entry: "catalog"
    })
}
}, {

key: "houseTypeTemplatesOnClick",
value: function() {

    var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.DesignTemplates);
    e  &&  e.show(), b.Utils.recordHideMenuItemNewIcon(S.HSCatalogMenuRecordKey.UPDATE_STATUS_TEMPLATE_DATA), this.setState({

        showCatalogDrawExploreDot: !1
    }), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.DesignTemplates, "new_design_templates_clk_event")
}
}, {

key: "houseTypeExportOnClick",
value: function() {

    hsw.plugin.underlayimg  &&  hsw.plugin.underlayimg.UI.start(), HSApp.App.getApp().userTrackLogger.push("new_design_cad_export_clk_event", {

        description: "点击打开导入Floor Plan弹框",
        type: "floorplan"
    }, {
})
}
}, {

key: "updateRoomscanClickStatus",
value: function() {

    var e = "catalog_roomscan_clicked";
    localStorage.getItem(e)  ||  (localStorage.setItem(e, "true"), this.forceUpdate())
}
}, {

key: "roomscanOnClick",
value: function() {

    var e = this;
    f.Modal.basic({

        title: ResourceManager.getString("catalog_draw_roomscan_modal_title"),
        content: p.default.createElement("img", {

            src: "".concat(HSApp.Config.RES_BASEPATH, "v2/image/roomscan/").concat(HSApp.App.getApp().appParams.locale, "/img.png")
        }),
    okButtonContent: ResourceManager.getString("catalog_draw_roomscan_modal_confirm"),
    enableCheckbox: !1,
    hideCancelButton: !0,
    onOk: function() {

        return e.updateRoomscanClickStatus()
    },
onClose: function() {

    return e.updateRoomscanClickStatus()
}
}), HSApp.App.getApp().userTrackLogger.push("hsw.catalog.homepage.roomscan", {

description: "点击打开roomScan弹框",
activeSection: "homePage",
activeSectionName: "公共库-推荐"
}, {

sendNow: !1
})
}
}, {

key: "drawWallInnerLineOnClick",
value: function() {

    this.eventTrack.track(HSApp.Util.EventGroupEnum.Catalog, "leftPanel_room_freeWall_edge_mode_event"), this.drawWall("drawwithedgeline")
}
}, {

key: "drawWallCenterLineOnClick",
value: function() {

    this.eventTrack.track(HSApp.Util.EventGroupEnum.Catalog, "leftPanel_room_freeWall_center_mode_event"), this.drawWall("drawwithcenterline")
}
}, {

key: "drawRoomOnClick",
value: function(e) {

    var t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom);
    null  ==  t  ||  t.cancelSingleRoom(), b.Utils.recordHideMenuItemNewIcon(S.HSCatalogMenuRecordKey.NEW_STATUS_FOR_CREATE_POLYGON_WALL), HSApp.App.getApp().appSettings.layoutDesignMode  &&  HSApp.Catalog.Manager.showPageByCategoryId({

        categoryId: HSApp.Catalog.DataConfig.MenuIdEnum.draw,
        menuId: HSApp.Catalog.DataConfig.MenuIdEnum.draw
    }), this.eventTrack.track(HSApp.Util.EventGroupEnum.Catalog, "leftPanel_draw_square_room_event", {

    shape: e
}), this.drawRoom(e)
}
}, {

key: "drawAreaOnClick",
value: function() {

    this.eventTrack.track(HSApp.Util.EventGroupEnum.Outdoor, "enter_draw_env_event", {

        src: "catalog"
    }), HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.OutdoorDrawing).enterOutdoorDrawing()
}
}, {

key: "onScrollY",
value: function(e) {

    HSApp.Catalog.BaseApiManager.getInstance().eventsManager.listenMouseEvent({

        type: "scroll"
    })
}
}, {

key: "_logAddOpening",
value: function(e, t) {

    HSApp.App.getApp().userTrackLogger.push("hsw.catalog.opening.add", {

        description: e,
        activeSection: "catalogOpeningAdd",
        activeSectionName: "目录添加门窗洞",
        clicksRatio: {

            id: t,
            name: e
        }
}, {

sendNow: !1
})
}
}, {

key: "_logAddStair",
value: function(e, t) {

    HSApp.App.getApp().userTrackLogger.push("hsw.catalog.stair.add", {

        description: e,
        activeSection: "catalogStairAdd",
        activeSectionName: "户型目录添加楼梯",
        clicksRatio: {

            id: t,
            name: e
        }
}, {

sendNow: !1
})
}
}, {

key: "_logAddStructure",
value: function(e, t) {

    var n;
    HSApp.App.getApp().userTrackLogger.push("hsw.catalog.structure.add", {

        description: e,
        activeSection: "catalogStructureAdd",
        activeSectionName: "目录添加结构件",
        clicksRatio: {

            id: t,
            name: e
        }
}, {

sendNow: !1
}), null   == =  (n = HSApp.App.getApp().signalCustomFunctionStart)  ||  void 0   == =  n  ||  n.dispatch({

key: "hsw.catalog.structure.add.".concat(t)
})
}
}, {

key: "render",
value: function() {

    var e, t, n = this,
    a = "fp"   == =  HSApp.Config.TENANT,
    o = this.dataConstruction(),
    i = o[0],
    r = o[1],
    l = o[2],
    s = this.state,
    c = s.iconfontStyle,
    u = s.showCatalogDrawExploreDot,
    m = HSApp.App.getApp().activeEnvironmentId  ! ==   HSFPConstants.Environment.EditOriginDesign  &&  !adskUser.apartmentCustomizedUI,
    C = adskUser.storeSmartLayout,
    _ = !(null  ! ==   (e = null   == =  (t = adskUser.checkBenefit("whiteLabel", "hideExploreTemplate"))  ||  void 0   == =  t ? void 0 : t.useful)  &&  void 0  ! ==   e  &&  e  ||  adskUser.removeTemplates),
    S = localStorage.getItem("catalog_roomscan_clicked") ? ResourceManager.getString("catalog_draw_roomscan") : p.default.createElement("div", {

        className: "house-type-button-content-wrapper"
    }, p.default.createElement("span", null, ResourceManager.getString("catalog_draw_roomscan")));
return p.default.createElement("div", {

    className: "draw-room-page"
}, p.default.createElement(h.default.PageTitle, {

mainTitle: ResourceManager.getString("catalog_draw_room")
}), p.default.createElement(f.Scroll, {

className: "scroll-area",
scrollYTip: !0,
onScrollY: this.onScrollY,
type: "simple",
showScroll: !1
}, p.default.createElement("div", {

className: "draw-area"
}, p.default.createElement("div", {

className: "button-group house-type-button-group"
}, "ezhome"   == =  HSApp.Config.TENANT  &&  m  &&  !C  &&  p.default.createElement(g.HouseTypeButton, {

iconfontType: y.default,
text: ResourceManager.getString("catalog_draw_search"),
btnClick: this.houseTypeSearchOnClick,
houseTypeTip: ResourceManager.getString("toolBar_export_pic")
}), a  &&  _  &&  m  &&  p.default.createElement(g.HouseTypeButton, {

className: "house-type-button-small",
iconfontType: y.default,
text: ResourceManager.getString("catalog_draw_explore"),
btnClick: this.houseTypeTemplatesOnClick.bind(this),
houseTypeTip: ResourceManager.getString("catalog_draw_templates"),
showDot: u
}), m  &&  !C  &&  p.default.createElement(g.HouseTypeButton, {

id: "catalog_import_flooplan",
className: a ? "house-type-button-small" : "",
iconfontType: x,
text: ResourceManager.getString("catalog_draw_import"),
btnClick: this.houseTypeExportOnClick,
houseTypeTip: ResourceManager.getString("toolBar_export_pic")
}), m  &&  C  &&  p.default.createElement(g.HouseTypeButton, {

id: "catalog_import_flooplan",
className: "house-type-button-auto-layout",
iconfontType: x,
text: ResourceManager.getString("category_house_type_import"),
btnClick: this.houseTypeExportOnClick,
houseTypeTip: ""
})), p.default.createElement("div", {

className: "button-group"
}, a  &&  this.state.showRoomscan  &&  m  &&  p.default.createElement(g.HouseTypeButton, {

className: "house-type-button-large",
iconfontType: v.default,
text: S,
btnClick: function() {

    return n.roomscanOnClick()
},
houseTypeTip: ResourceManager.getString("catalog_draw_roomscan_tip")
})), p.default.createElement("div", {

className: "panel-content"
}, p.default.createElement(d.default, {

type: i.type,
isSettingVisible: i.isSettingVisible,
settingDescription: i.settingDescription,
values: i.values,
iconfontStyle: c
}), p.default.createElement("div", {

className: "door-window-area"
}, p.default.createElement(d.default, {

type: r.type,
isSettingVisible: r.isSettingVisible,
values: r.values,
iconfontStyle: c
})), p.default.createElement("div", {

className: "structure-area"
}, p.default.createElement(d.default, {

type: l.type,
isSettingVisible: l.isSettingVisible,
values: l.values,
iconfontStyle: c
}))))))
}
}]);
var n,
a,
s
}(p.default.Component)
}
