/**
 * Module: UserSettingDialog
 * Original ID: 625987
 * Exports: UserSettingDialog
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.UserSettingDialog = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294));
n(848386);
var c = n(491043),
u = i(n(376316)),
d = n(48367),
p = n(908909),
g = n(662471),
h = n(606055),
f = n(315687),
m = n(678797),
v = n(500992),
y = n(302772);

function A(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, C() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
var S = n(314580),
w = n(439766),
M = n(851443),
b = n(864754),
P = n(597268),
x = n(843026),
E = n(822953),
k = n(129364),
H = n(920750),
T = "enable-dynamic-auto-recommend",
I = "user-setting-displayLength-unit",
R = "realtime-collision-detect",
F = "door-snapping-way",
L = "user-setting-commission-bar",
D = "remember-switch-language-dialog",
B = function(e) {

    return e[e.general = 0] = "general",
    e[e.design = 1] = "design",
    e[e.wall = 2] = "wall",
    e[e.customizedTools = 3] = "customizedTools",
    e[e.concealedwork = 4] = "concealedwork",
    e[e.render = 5] = "render",
    e
}(B  ||  {
});
t.UserSettingDialog = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t),
        (n = A(this, t, [e])).needHideDialog = void 0,
        n.app = void 0,
        n.data = void 0,
        n.unitMap = void 0,
        n.checkStatusFlag = void 0,
        n.isRenderSettingVisible = function() {

            return !1
        };
    var i = e.userData.visible;
    return n.app = HSApp.App.getApp(),
    n.data = {

        unit: void 0,
        wallheight: void 0,
        wallwidth: void 0,
        envcolor: void 0,
        digits: void 0,
        lockwall: void 0,
        designStatus: void 0,
        renderNotify: void 0,
        autoSaveInterval: void 0,
        openAutoRecommend: !0,
        svgColorModel: void 0,
        default3DView: void 0,
        firstPersonCameraRotationType: void 0,
        showMenuPattern: void 0,
        mouseLeftAndRightButtonSetting: void 0,
        showProductInfo: !0,
        realtimeCollisionDetect: !0,
        doorSnappingWay: 0,
        showCommissionBar: !!adskUser.hasRate,
        concealedWorkDimensionType: void 0,
        lang: n.app.appParams.locale
    },
n.unitMap = {
},
n.needHideDialog = !1,
n.checkStatusFlag = !1,
n.initUnitMap(),
n.init(),
n.state = {

    acitveNavigatorItem: 1,
    visible: i,
    refresh: !0,
    theme: "light"
},
n
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "initUnitMap",
        value: function() {

            this.unitMap[HSCore.Util.Unit.LengthUnitTypeEnum.meter] = {

                digits: 3,
                showUnitStr: !0
            }, this.unitMap[HSCore.Util.Unit.LengthUnitTypeEnum.centimeter] = {

            digits: 1,
            showUnitStr: !0
        }, this.unitMap[HSCore.Util.Unit.LengthUnitTypeEnum.millimeter] = {

        digits: 0,
        showUnitStr: !0
    }, this.unitMap[HSCore.Util.Unit.LengthUnitTypeEnum.inch] = {

    digits: 0,
    showUnitStr: !1
}
}
}, {

key: "init",
value: function() {

    var e, t, n, i, a, o, r = this.getWallHeight();
    if (e = void 0   == =  adskUser.customizedSetting.default3DView ? HSCore.Model.CameraTypeEnum.OrbitView : adskUser.customizedSetting.default3DView, t = void 0   == =  adskUser.customizedSetting.firstPersonCameraRotationType ? 0 : adskUser.customizedSetting.firstPersonCameraRotationType, i = void 0   == =  adskUser.customizedSetting.mouseLeftAndRightButtonSetting ? 0 : adskUser.customizedSetting.mouseLeftAndRightButtonSetting, void 0   == =  adskUser.customizedSetting.showCommissionBar) {

        var l = new HSApp.Util.Storage(HSFPConstants.PluginType.UserSetting).get(L);
        a = void 0   == =  l  ||  l
    } else a = adskUser.customizedSetting.showCommissionBar;
var s = new HSApp.Util.Storage(HSFPConstants.PluginType.AutoRecommend),
c = s.get(T);
null   == =  c  &&  (s.set(T, !0), c = !0);
var u = new HSApp.Util.Storage(HSFPConstants.PluginType.UserSetting),
d = "fp"  ! ==   HSApp.Config.TENANT,
p = "disable"  ! ==   u.get(R),
g = u.get(F);
null   == =  g  &&  (u.set(F, 0), g = 0), null   == =  (n = u.get(HSFPConstants.Constants.USER_SETTING_CONTEXT_MENU))  &&  (u.set(HSFPConstants.Constants.USER_SETTING_CONTEXT_MENU, 1), n = 1), o = void 0   == =  adskUser.customizedSetting.concealedWorkDimensionType ? 0 : adskUser.customizedSetting.concealedWorkDimensionType;
var h = {

    unit: this.app.floorplan.displayLengthUnit,
    wallheight: r,
    wallwidth: this.app.floorplan.globalWallWidth,
    envcolor: this.app.floorplan.environmentColor,
    digits: this.app.floorplan.displayLengthPrecisionDigits,
    lockwall: this.app.floorplan.isWallFreezed,
    designStatus: this.app.designMetadata.get("documentStatus"),
    autoSaveInterval: appSettingsUtil.autoSaveInterval  ||  5,
    openAutoRecommend: c,
    svgColorModel: appSettingsUtil.svgColorModel,
    renderNotify: !1,
    default3DView: e,
    firstPersonCameraRotationType: t,
    showMenuPattern: n,
    mouseLeftAndRightButtonSetting: i,
    showProductInfo: d,
    realtimeCollisionDetect: p,
    doorSnappingWay: g,
    showCommissionBar: a,
    concealedWorkDimensionType: o,
    renderAppNotify: void 0   == =  adskUser.customizedSetting.renderAppNotify ? 0 : adskUser.customizedSetting.renderAppNotify,
    lang: this.app.appParams.locale  ||  ("fp"   == =  HSApp.Config.TENANT ? "en_US" : "zh_CN")
};
adskUser.isLogin()  &&  (h.renderNotify = adskUser.renderNotify);
var f = u.get(I);
if (f  &&  f.unit) {

    this.app.appSettings.defaultDisplayLengthUnit = f.unit, this.app.appSettings.defaultDisplayLengthDigits = f.digits;
    var m = f.unit   == =  HSCore.Util.Unit.LengthUnitTypeEnum.inch ? HSCore.Util.Unit.AreaUnitTypeEnum.foot : HSCore.Util.Unit.AreaUnitTypeEnum.meter;
    this.app.appSettings.defaultDisplayAreaUnit = m
}
this.setData(h), this.initSettingArray(this.data)
}
}, {

key: "setData",
value: function(e) {

    this.data.unit = e.unit, this.data.wallheight = e.wallheight, this.data.wallwidth = e.wallwidth, this.data.envcolor = e.envcolor, this.data.digits = e.digits, this.data.lockwall = e.lockwall, this.data.designStatus = e.designStatus, this.data.renderNotify = e.renderNotify, this.data.autoSaveInterval = e.autoSaveInterval, this.data.openAutoRecommend = e.openAutoRecommend, this.data.svgColorModel = e.svgColorModel, this.data.default3DView = e.default3DView, this.data.firstPersonCameraRotationType = e.firstPersonCameraRotationType, this.data.mouseLeftAndRightButtonSetting = e.mouseLeftAndRightButtonSetting, this.data.showMenuPattern = e.showMenuPattern, this.data.showProductInfo = e.showProductInfo, this.data.realtimeCollisionDetect = e.realtimeCollisionDetect, this.data.doorSnappingWay = e.doorSnappingWay, this.data.showCommissionBar = e.showCommissionBar, this.data.concealedWorkDimensionType = e.concealedWorkDimensionType, this.data.renderAppNotify = e.renderAppNotify, this.data.lang = e.lang
}
}, {

key: "initSettingArray",
value: function(e) {

    var t, n = this,
    i = e.unit,
    a = this.unitMap[i],
    o = a.showUnitStr ? i : "",
    r = HSApp.Util.UnitFormater.toLengthDisplayString(HSConstants.Constants.MIN_WALL_3D_HEIGHT, i, a.digits),
    l = HSApp.Util.UnitFormater.toLengthDisplayString(HSConstants.Constants.MAX_WALL_3D_HEIGHT, i, a.digits) + o,
    s = HSApp.Util.UnitFormater.toLengthDisplayString(HSConstants.Constants.MIN_WALL_THICKNESS, i, a.digits),
    u = HSApp.Util.UnitFormater.toLengthDisplayString(HSConstants.Constants.MAX_WALL_THICKNESS, i, a.digits) + o,
    d = i   == =  HSCore.Util.Unit.LengthUnitTypeEnum.millimeter,
    p = [HSCore.Util.Unit.LengthUnitTypeEnum.meter, HSCore.Util.Unit.LengthUnitTypeEnum.centimeter, HSCore.Util.Unit.LengthUnitTypeEnum.millimeter],
    g = p.slice();
    "fp"   == =  HSApp.Config.TENANT  &&  (p.push(HSCore.Util.Unit.LengthUnitTypeEnum.inch), g.push(HSCore.Util.Unit.LengthUnitTypeEnum.foot));
    var h, f = {

        type: c.CardEnum.DropDownCard,
        order: 0,
        id: "",
        data: {

            title: ResourceManager.getString("setting_measurement_unit"),
            children: p,
            displayChildren: g,
            selectedItem: e.unit,
            onClick: function(e) {

                var t = e.selectedItem,
                i = n.unitMap[t].digits;
                t   == =  HSCore.Util.Unit.LengthUnitTypeEnum.millimeter  &&  (i = n.unitMap[HSCore.Util.Unit.LengthUnitTypeEnum.millimeter].digits), n.setDataHandler({

                    unit: e.selectedItem,
                    digits: i
                }), n.setState({

                refresh: !0
            })
    }
}
};
d  &&  (0   == =  e.digits ? h = !1 : -1   == =  e.digits  &&  (h = !0), f.data.subCheckbox = {

    txt: ResourceManager.getString("setting_unitOption"),
    checked: h,
    onCheck: function(e) {

        n.setDataHandler({

            digits: e ? -1 : 0
        })
}
});
for (var m = [{

        backgroundColor: "#000000"
    }, {

    backgroundColor: "#656565"
}, {

backgroundColor: "#ffffff"
}, {

backgroundColor: "#a3adad"
}, {

backgroundColor: "#c2cfcf"
}, {

backgroundColor: "#e3f1ff"
}, {

backgroundColor: "#e5e5e5"
}, {

backgroundColor: "#f2f2f2"
}, {

backgroundColor: "#e9e9e9"
}], v = "#".concat(e.envcolor.toString(16)), y = "#0"   == =  v ? "#000000" : v, A = m.length, C = 0, _ = 0; _ < A; _++)
if (m[_].backgroundColor   == =  y) {

    C = _;
    break
}
m[8] = {

    backgroundImage: M
};
var b = !1;
e.renderNotify  &&  (adskUser.isLogin()  ||  (this.needHideDialog = !0, adskUser.openLoginWindow()), b = !adskUser.isLogin()  ||  ""  ! ==   adskUser.email  &&  void 0  ! ==   adskUser.email);
var P = e.autoSaveInterval,
x = ResourceManager.getString("setting_time_5");
15   == =  P ? x = ResourceManager.getString("setting_time_15") : 30   == =  P  &&  (x = ResourceManager.getString("setting_time_30"));
var E = new HSApp.Util.Storage(HSFPConstants.PluginType.UserSetting).get(L);
E = void 0   == =  E  ||  E;
var T = null   == =  (t = this.app.appParams)  ||  void 0   == =  t  ||  null   == =  (t = t.defaultRegion)  ||  void 0   == =  t ? void 0 : t.langs,
I = T.map((function(e) {

    return e.displayName
})),
R = T.map((function(e) {

    return e.code
})),
F = T.find((function(t) {

    return t.code   == =  e.lang
})).displayName,
D = [
    [f, {

            type: "",
            order: 2,
            id: "",
            data: {

                title: ResourceManager.getString("plugin_email_setting_title"),
                subTitle: ResourceManager.getString("setting_email_notification"),
                checkedChildren: ResourceManager.getString("button_toggle_on"),
                unCheckedChildren: ResourceManager.getString("button_toggle_off"),
                checked: e.renderNotify,
                canChecked: b,
                onChange: function(e) {

                    n.setDataHandler({

                        renderNotify: e
                    })
            },
        disabled: !1
    }
}, {

type: c.CardEnum.DropDownCard,
order: 3,
id: "",
data: {

    title: ResourceManager.getString("setting_autosave_time"),
    children: [ResourceManager.getString("setting_time_5"), ResourceManager.getString("setting_time_15"), ResourceManager.getString("setting_time_30")],
    selectedItem: x,
    onClick: function(e) {

        n.setDataHandler({

            autoSaveInterval: [5, 15, 30][e.index]
        })
}
}
}, {

type: c.CardEnum.ToggleButtonCard,
order: 5,
id: "",
data: {

    title: ResourceManager.getString("plugin_setting_auto_recommend"),
    checkedChildren: ResourceManager.getString("button_toggle_on"),
    unCheckedChildren: ResourceManager.getString("button_toggle_off"),
    checked: e.openAutoRecommend,
    showText: !1,
    onChange: function(e) {

        n.setDataHandler({

            openAutoRecommend: e
        })
},
disabled: "fp"   == =  HSApp.Config.TENANT  ||  !adskUser.merchentCustomizedConfig.enableAutoRecommend
}
}, {

type: c.CardEnum.ToggleButtonCard,
order: 6,
id: "",
hidden: "true"   == =  HSApp.Util.Url.getQueryStrings().hxrr,
data: {

    title: ResourceManager.getString("plugin_setting_commission_bar"),
    checkedChildren: ResourceManager.getString("button_toggle_on"),
    unCheckedChildren: ResourceManager.getString("button_toggle_off"),
    checked: E,
    showText: !1,
    onChange: function(e) {

        n.setDataHandler({

            showCommissionBar: e
        })
},
disabled: !adskUser.hasRate
}
}, {

type: c.CardEnum.DropDownCard,
order: 7,
id: "",
data: {

    title: ResourceManager.getString("usersetting_switch_language_dialog_confirm"),
    subTitle: ResourceManager.getString("usersetting_switch_language_dialog_content_extra"),
    children: I,
    selectedItem: F,
    menuClassName: "usersetting_switch_language",
    onClick: function(e) {

        n.setDataHandler({

            lang: R[e.index]
        }), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Pageheader, "usersetting_switch_language"), n.app.userTrackLogger.push("usersetting_switch_language", {

        description: ResourceManager.getString("usersetting_switch_language_dialog_confirm"),
        activeSectionName: "顶部通栏",
        activeSection: HSApp.Util.EventGroupEnum.Pageheader,
        argInfo: {

            lang: R[e.index]
        }
})
}
},
hidden: "fp"  ! ==   HSApp.Config.TENANT
}],
[{

        type: c.CardEnum.ItemSelectCard,
        order: 0,
        id: "",
        data: {

            title: ResourceManager.getString("plugin_setting_envcolor"),
            children: m,
            selectedItem: C,
            onClick: function(e) {

                var t;
                t = 8   == =  e ? "#e9e9e9" : m[e].backgroundColor;
                var i = parseInt(t.replace("#", "0x"));
                n.setDataHandler({

                    envcolor: i
                })
        }
}
}, {

type: c.CardEnum.RadioCheckCard,
order: 1,
id: "",
data: {

    title: ResourceManager.getString("setting_svgview_model"),
    buttonArr: [{

            isChecked: 0   == =  e.svgColorModel,
            txt: ResourceManager.getString("scgcolor_model_color")
        }, {

        isChecked: 1   == =  e.svgColorModel,
        txt: ResourceManager.getString("scgcolor_model_black")
    }],
onCheck: function(e) {

    n.setDataHandler({

        svgColorModel: e
    })
}
}
}, {

type: c.CardEnum.RadioCheckCard,
order: 2,
id: "",
data: {

    title: ResourceManager.getString("setting_default_3D_view"),
    buttonArr: [{

            isChecked: e.default3DView   == =  HSCore.Model.CameraTypeEnum.OrbitView,
            txt: ResourceManager.getString("setting_default_3D_view_orbitview")
        }, {

        isChecked: e.default3DView   == =  HSCore.Model.CameraTypeEnum.FirstPerson,
        txt: ResourceManager.getString("setting_default_3D_view_firstperson")
    }],
onCheck: function(e) {

    var t = HSCore.Model.CameraTypeEnum.OrbitView;
    1   == =  e  &&  (t = HSCore.Model.CameraTypeEnum.FirstPerson), n.setDataHandler({

        default3DView: t
    })
}
}
}, {

type: c.CardEnum.RadioCheckCard,
order: 3,
id: "",
data: {

    title: ResourceManager.getString("setting_mouse_left_right_button"),
    buttonArr: [{

            isChecked: 0   == =  e.mouseLeftAndRightButtonSetting,
            txt: ResourceManager.getString("setting_mouse_left_button_rotate")
        }, {

        isChecked: 1   == =  e.mouseLeftAndRightButtonSetting,
        txt: ResourceManager.getString("setting_mouse_left_button_translation")
    }],
onCheck: function(e) {

    var t = 0;
    1   == =  e  &&  (t = 1), n.setDataHandler({

        mouseLeftAndRightButtonSetting: t
    })
}
}
}, {

type: c.CardEnum.ImageCheckCard,
order: 4,
id: "",
data: {

    title: ResourceManager.getString("setting_mouse_show_menu_pattern"),
    buttonArr: [{

            isChecked: 1   == =  e.showMenuPattern,
            txt: ResourceManager.getString("setting_mouse_show_menu_pattern_classic"),
            img: k
        }, {

        isChecked: 0   == =  e.showMenuPattern,
        txt: ResourceManager.getString("setting_mouse_show_menu_pattern_right_button"),
        img: H
    }],
onCheck: function(e) {

    var t = 1;
    1   == =  e  &&  (t = 0), n.setDataHandler({

        showMenuPattern: t
    })
}
}
}, {

type: c.CardEnum.ImageCheckCard,
order: 5,
id: "",
data: {

    title: ResourceManager.getString("setting_mouse_rotate_view"),
    subTitle: ResourceManager.getString("setting_mouse_rotate_view_subtitle"),
    buttonArr: [{

            isChecked: 1   == =  e.firstPersonCameraRotationType,
            txt: ResourceManager.getString("setting_mouse_rotate_view_same_direction"),
            img: S
        }, {

        isChecked: 0   == =  e.firstPersonCameraRotationType,
        txt: ResourceManager.getString("setting_mouse_rotate_view_opposite_direction"),
        img: w
    }],
onCheck: function(e) {

    var t = 1;
    1   == =  e  &&  (t = 0), n.setDataHandler({

        firstPersonCameraRotationType: t
    })
}
}
}, {

type: c.CardEnum.RadioCheckCard,
order: 6,
id: "",
data: {

    title: ResourceManager.getString("setting_privacy"),
    buttonArr: [{

            isChecked: 0   == =  e.designStatus,
            txt: ResourceManager.getString("privacy_private")
        }, {

        isChecked: 1   == =  e.designStatus,
        txt: ResourceManager.getString("privacy_public") + ("fp"   == =  HSApp.Config.TENANT ? "[Beta]" : "")
    }],
onCheck: function(e) {

    n.setDataHandler({

        designStatus: e
    })
}
}
}],
[{

        type: c.CardEnum.ToggleButtonCard,
        order: 0,
        id: "",
        data: {

            title: ResourceManager.getString("plugin_setting_lockwall"),
            checkedChildren: ResourceManager.getString("button_toggle_on"),
            unCheckedChildren: ResourceManager.getString("button_toggle_off"),
            checked: e.lockwall,
            onChange: function(e) {

                n.setDataHandler({

                    lockwall: e
                })
        },
    disabled: !1
}
}, {

type: c.CardEnum.InputCard,
order: 1,
id: "",
data: {

    title: ResourceManager.getString("setting_global_height"),
    inputTip: "".concat(r, " - ").concat(l),
    subTitle: ResourceManager.getString("setting_global_height_extraLbl"),
    value: e.wallheight,
    options: {

        unitType: i,
        displayDigits: a.digits,
        range: {

            min: HSConstants.Constants.MIN_WALL_3D_HEIGHT,
            max: HSConstants.Constants.MAX_WALL_3D_HEIGHT
        },
    invaildTips: ResourceManager.getString("appSettings_wallheight_error_msg")
},
onValueChange: function(e) {

    n.setDataHandler({

        wallheight: e
    })
}
}
}, {

type: c.CardEnum.InputCard,
order: 2,
id: "",
data: {

    title: ResourceManager.getString("setting_global_width"),
    inputTip: "".concat(s, " - ").concat(u),
    subTitle: ResourceManager.getString("setting_global_width_extraLbl"),
    value: e.wallwidth,
    options: {

        unitType: i,
        displayDigits: a.digits,
        range: {

            min: HSConstants.Constants.MIN_WALL_THICKNESS,
            max: HSConstants.Constants.MAX_WALL_THICKNESS
        },
    invaildTips: ResourceManager.getString("appSettings_wallwidth_error_msg")
},
onValueChange: function(e) {

    n.setDataHandler({

        wallwidth: e
    })
}
}
}]
];
return this.appendCustomizationSettings(D, e), this.appendConcealedWorkSetting(D, e), this.appendRenderSetting(D, e), this._sortByOrder(D)
}
}, {

key: "appendCustomizationSettings",
value: function(e, t) {

    var n = this;
    !e  ||  e.length < 2  ||  this.app.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedProducts)  &&  e.push([{

            type: c.CardEnum.ToggleButtonCard,
            order: 6,
            id: "",
            data: {

                title: ResourceManager.getString("setting_realtime_collision_detection"),
                checkedChildren: ResourceManager.getString("button_toggle_on"),
                unCheckedChildren: ResourceManager.getString("button_toggle_off"),
                checked: t.realtimeCollisionDetect,
                onChange: function(e) {

                    n.setDataHandler({

                        realtimeCollisionDetect: e
                    })
            },
        disabled: !1
    }
}, {

type: c.CardEnum.ImageCheckCard,
order: 7,
id: "",
data: {

    title: ResourceManager.getString("door_snapping_mode"),
    subTitle: ResourceManager.getString("door_snapping_marked_words"),
    buttonArr: [{

            isChecked: 0   == =  t.doorSnappingWay,
            txt: ResourceManager.getString("door_adsorb_single_grid"),
            img: x
        }, {

        isChecked: 1   == =  t.doorSnappingWay,
        txt: ResourceManager.getString("door_adsorb_whole_cabinet"),
        img: E
    }],
onCheck: function(e) {

    n.setDataHandler({

        doorSnappingWay: e
    })
}
}
}])
}
}, {

key: "appendConcealedWorkSetting",
value: function(e, t) {

    var n = this;
    e.push([{

            type: c.CardEnum.ImageCheckCard,
            order: 4,
            id: "",
            data: {

                title: ResourceManager.getString("setting_concealedwork_dimension"),
                subTitle: ResourceManager.getString("setting_concealedwork_dimension_subtitle"),
                buttonArr: [{

                        isChecked: 0   == =  t.concealedWorkDimensionType,
                        txt: ResourceManager.getString("setting_concealedwork_dimension_center"),
                        img: b
                    }, {

                    isChecked: 1   == =  t.concealedWorkDimensionType,
                    txt: ResourceManager.getString("setting_concealedwork_dimension_side"),
                    img: P
                }],
        onCheck: function(e) {

            n.setDataHandler({

                concealedWorkDimensionType: e
            })
    }
}
}])
}
}, {

key: "appendRenderSetting",
value: function(e, t) {

    var n = this;
    e.push([{

            type: c.CardEnum.ToggleButtonCard,
            order: 5,
            id: "",
            data: {

                title: ResourceManager.getString("setting_render_notify"),
                subTitle: ResourceManager.getString("setting_render_notify_subtitle"),
                checkedChildren: ResourceManager.getString("button_toggle_on"),
                unCheckedChildren: ResourceManager.getString("button_toggle_off"),
                checked: t.renderAppNotify,
                showText: !1,
                onChange: function(e) {

                    var t = e ? 1 : 0;
                    n.setDataHandler({

                        renderAppNotify: t
                    })
            }
    }
}])
}
}, {

key: "appendProductInfoSettings",
value: function(e, t) {

    var n = this;
    if ("tpzz"  ! ==   HSApp.App.getApp().appParams.biz) {

        var i = HSApp.Util.Url.getQueryStrings();
        e[0].push({

            type: c.CardEnum.ToggleButtonCard,
            order: 4,
            id: "",
            data: {

                title: ResourceManager.getString("plugin__show_product_info_setting_title"),
                checkedChildren: ResourceManager.getString("button_toggle_yes"),
                unCheckedChildren: ResourceManager.getString("button_toggle_no"),
                checked: t.showProductInfo,
                onChange: function(e) {

                    n.setDataHandler({

                        showProductInfo: e
                    })
            },
        disabled: "fp"   == =  HSApp.Config.TENANT  ||  "icbu"   == =  i.env
    }
})
}
}
}, {

key: "_sortByOrder",
value: function(e) {

    return e.map((function(e) {

        return _.filter(_.sortBy(e, "order"), (function(e) {

            return !e.hidden
        }))
}))
}
}, {

key: "getWallHeight",
value: function() {

    var e = this.app.floorplan.global_wall_height3d;
    return this.app.floorplan.scene.activeLayer  &&  (e = this.app.floorplan.scene.activeLayer.height), e
}
}, {

key: "setDataHandler",
value: function(e) {

    var t = {
    };
t.unit = void 0  ! ==   e.unit ? e.unit : this.data.unit, t.wallheight = void 0  ! ==   e.wallheight ? e.wallheight : this.data.wallheight, t.wallwidth = void 0  ! ==   e.wallwidth ? e.wallwidth : this.data.wallwidth, t.envcolor = void 0  ! ==   e.envcolor ? e.envcolor : this.data.envcolor, t.digits = void 0  ! ==   e.digits ? e.digits : this.data.digits, t.lockwall = void 0  ! ==   e.lockwall ? e.lockwall : this.data.lockwall, t.designStatus = void 0  ! ==   e.designStatus ? e.designStatus : this.data.designStatus, t.renderNotify = void 0  ! ==   e.renderNotify ? e.renderNotify : this.data.renderNotify, t.autoSaveInterval = void 0  ! ==   e.autoSaveInterval ? e.autoSaveInterval : this.data.autoSaveInterval, t.openAutoRecommend = void 0  ! ==   e.openAutoRecommend ? e.openAutoRecommend : this.data.openAutoRecommend, t.svgColorModel = void 0  ! ==   e.svgColorModel ? e.svgColorModel : this.data.svgColorModel, t.default3DView = void 0  ! ==   e.default3DView ? e.default3DView : this.data.default3DView, t.mouseLeftAndRightButtonSetting = void 0  ! ==   e.mouseLeftAndRightButtonSetting ? e.mouseLeftAndRightButtonSetting : this.data.mouseLeftAndRightButtonSetting, t.firstPersonCameraRotationType = void 0  ! ==   e.firstPersonCameraRotationType ? e.firstPersonCameraRotationType : this.data.firstPersonCameraRotationType, t.showMenuPattern = void 0  ! ==   e.showMenuPattern ? e.showMenuPattern : this.data.showMenuPattern, t.showProductInfo = void 0  ! ==   e.showProductInfo ? e.showProductInfo : this.data.showProductInfo, t.realtimeCollisionDetect = void 0  ! ==   e.realtimeCollisionDetect ? e.realtimeCollisionDetect : this.data.realtimeCollisionDetect, t.doorSnappingWay = void 0  ! ==   e.doorSnappingWay ? e.doorSnappingWay : this.data.doorSnappingWay, t.showCommissionBar = void 0  ! ==   e.showCommissionBar ? e.showCommissionBar : this.data.showCommissionBar, t.concealedWorkDimensionType = void 0  ! ==   e.concealedWorkDimensionType ? e.concealedWorkDimensionType : this.data.concealedWorkDimensionType, t.renderAppNotify = void 0  ! ==   e.renderAppNotify ? e.renderAppNotify : this.data.renderAppNotify, t.lang = void 0  ! ==   e.lang ? e.lang : this.data.lang, this.setData(t)
}
}, {

key: "saveDataHandler",
value: function() {

    var e = this.props.handleSubmit,
    t = new HSApp.Util.Storage(HSFPConstants.PluginType.UserSetting),
    n = function(e, t) {

        return "number"  ==  typeof e  &&  "number"  ==  typeof t ? !HSCore.Util.Math.nearlyEquals(e, t) : e  ! ==   t
    };
if (n(this.data.unit, this.app.floorplan.displayLengthUnit)) {

    appSettingsUtil.defaultDisplayLengthUnit = this.data.unit, this.app.floorplan.displayLengthUnit = this.data.unit, new HSApp.Util.Storage(HSFPConstants.PluginType.UserSetting).set(I, {

        unit: this.data.unit,
        digits: this.data.digits
    });
var i = this.data.unit   == =  HSCore.Util.Unit.LengthUnitTypeEnum.inch ? HSCore.Util.Unit.AreaUnitTypeEnum.foot : HSCore.Util.Unit.AreaUnitTypeEnum.meter;
appSettingsUtil.defaultDisplayAreaUnit = i, this.app.floorplan.displayAreaUnit = i, this.app.appSettings.signalValueChanged.dispatch({

    fieldName: "displayLengthUnit",
    value: i
}), this.app.signalPropertyBarRefresh.dispatch()
}
if (n(this.data.digits, this.app.floorplan.displayLengthPrecisionDigits)) {

    appSettingsUtil.defaultDisplayLengthDigits = this.data.digits, this.app.floorplan.displayLengthPrecisionDigits = this.data.digits;
    var a = this.data.unit   == =  HSCore.Util.Unit.LengthUnitTypeEnum.inch ? 0 : 2;
    appSettingsUtil.defaultDisplayAreaDigits = a, this.app.floorplan.displayAreaPrecisionDigits = a
}
n(this.data.envcolor, this.app.floorplan.environmentColor)  &&  (this.app.floorplan.environmentColor = this.data.envcolor), n(this.data.wallheight, this.getWallHeight())  &&  this.updatewallheightRun(), n(this.data.wallwidth, this.app.floorplan.globalWallWidth)  &&  this.updatewallwidthRun();
var o = this.app.floorplan.isWallFreezed;
n(this.data.lockwall, o)  &&  (this.app.floorplan.isWallFreezed = this.data.lockwall), n(this.data.autoSaveInterval, this.app.appSettings.autoSaveInterval)  &&  (appSettingsUtil.autoSaveInterval = this.data.autoSaveInterval, this.app.appSettings.signalValueChanged.dispatch({

    fieldName: "autoSaveInterval",
    value: this.data.autoSaveInterval
})), n(this.data.svgColorModel, this.app.appSettings.svgColorModel)  &&  (appSettingsUtil.svgColorModel = this.data.svgColorModel, this.app.appSettings.signalValueChanged.dispatch({

fieldName: "svgColorModel",
value: this.data.svgColorModel
}));
var r = adskUser.customizedSetting,
l = r.default3DView,
s = r.firstPersonCameraRotationType,
c = r.mouseLeftAndRightButtonSetting,
u = r.showCommissionBar,
d = r.concealedWorkDimensionType,
p = r.renderAppNotify,
g = !1;
n(this.data.default3DView, l)  &&  (g = !0, adskUser.customizedSetting.default3DView = this.data.default3DView), n(this.data.mouseLeftAndRightButtonSetting, c)  &&  (g = !0, adskUser.customizedSetting.mouseLeftAndRightButtonSetting = this.data.mouseLeftAndRightButtonSetting), n(this.data.firstPersonCameraRotationType, s)  &&  (g = !0, adskUser.customizedSetting.firstPersonCameraRotationType = this.data.firstPersonCameraRotationType);
var h = t.get(HSFPConstants.Constants.USER_SETTING_CONTEXT_MENU);
if (n(this.data.showMenuPattern, h)  &&  (g = !0, t.set(HSFPConstants.Constants.USER_SETTING_CONTEXT_MENU, this.data.showMenuPattern)), n(this.data.showCommissionBar, u)  &&  (g = !0, adskUser.customizedSetting.showCommissionBar = this.data.showCommissionBar, t.set(L, this.data.showCommissionBar), this.app.appSettings.signalValueChanged.dispatch({

    fieldName: "commissionBarVisible",
    value: this.data.showCommissionBar
})), n(this.data.concealedWorkDimensionType, d)  &&  (g = !0, adskUser.customizedSetting.concealedWorkDimensionType = this.data.concealedWorkDimensionType, this.app.appSettings.signalValueChanged.dispatch({

fieldName: "concealedWorkDimensionType",
value: this.data.concealedWorkDimensionType
})), n(this.data.renderAppNotify, p)  &&  (g = !0, adskUser.customizedSetting.renderAppNotify = this.data.renderAppNotify), g) {

var f = {

    default3DView: this.data.default3DView,
    firstPersonCameraRotationType: this.data.firstPersonCameraRotationType,
    mouseLeftAndRightButtonSetting: this.data.mouseLeftAndRightButtonSetting,
    concealedWorkDimensionType: this.data.concealedWorkDimensionType,
    renderAppNotify: this.data.renderAppNotify
};
if (null  ==  e  ||  e(f), "fp"   == =  HSApp.Config.TENANT) t.set("user-setting-camera-rotation", f), HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.UserSetting).initSettingStatus({

    default3DView: !0,
    firstPersonCameraRotationType: !0,
    mouseLeftAndRightButtonSetting: !0,
    concealedWorkDimensionType: f.concealedWorkDimensionType
});
else NWTK.mtop.UserSetting.updateSetting({

    data: f
}).then((function() {

HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.UserSetting).initSettingStatus({

    default3DView: !0,
    firstPersonCameraRotationType: !0,
    mouseLeftAndRightButtonSetting: !0,
    concealedWorkDimensionType: f.concealedWorkDimensionType
})
})).catch((function(e) {
}))
}
"tpzz"  ! ==   this.app.appParams.biz  &&  n(this.data.showProductInfo, !0)  &&  (appSettingsUtil.showProductInfo = this.data.showProductInfo, t.set("key_env_show_product", this.data.showProductInfo ? "enable" : "disable"));
var m = "disable"  ! ==   t.get(R);
n(this.data.realtimeCollisionDetect, m)  &&  t.set(R, this.data.realtimeCollisionDetect ? "enable" : "disable");
var v = t.get(F);
n(this.data.doorSnappingWay, v)  &&  t.set(F, this.data.doorSnappingWay);
var y = new HSApp.Util.Storage(HSFPConstants.PluginType.AutoRecommend),
A = y.get(T);
n(this.data.openAutoRecommend, A)  &&  (y.set(T, this.data.openAutoRecommend), this.data.openAutoRecommend ? y.set("close-auto-recommend-count", 0) : HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Recommendation, "close_dynamic_recommend_button_event"));
this.close(), appSettingsUtil.save(), this.updateDesignStatus(this.data.designStatus), this.updateUserSettings({

    renderNotify: this.data.renderNotify
});
var C = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools);
(C  &&  C.refresh(), this.data.lang  ! ==   this.app.appParams.locale)  &&  ("disable"  ! ==   t.get(D) ? this.switchLanguageDialog() : this.saveDesignToSwitchLanguageByRefreshPage())
}
}, {

key: "switchLanguageDialog",
value: function() {

    var e = this,
    t = ResourceManager.getString("usersetting_switch_language_dialog_content"),
    n = ResourceManager.getString("usersetting_switch_language_dialog_extraContentString"),
    i = ResourceManager.getString("usersetting_switch_language_dialog_Cancel"),
    a = ResourceManager.getString("usersetting_switch_language_dialog_confirm"),
    o = {

        title: ResourceManager.getString("usersetting_switch_language_dialog_title"),
        checkboxContent: ResourceManager.getString("usersetting_switch_language_dialog_checkboxContent"),
        isChecked: !1,
        extraContent: {

            style: {

                marginTop: "15px"
            },
        strs: [n]
    }
};
MessageBox.create(t, [i, a, !1], 1, o).show((function(t, n, i) {

    if (0   == =  t) {

        var a = new HSApp.Util.Storage(HSFPConstants.PluginType.UserSetting);
        e.checkStatusFlag  &&  a.set(D, "disable"), e.saveDesignToSwitchLanguageByRefreshPage()
    } else 1   == =  t  ||  -1   == =  t  &&  (e.checkStatusFlag = i)
}))
}
}, {

key: "saveDesignToSwitchLanguageByRefreshPage",
value: function() {

    var e;
    this.app.appParams.setLocale(this.data.lang), (0, y.setCookie)("siteLocale", this.data.lang, {

        maxage: 31536e3,
        domain: "fp"   == =  this.app.appParams.tenant ? ".homestyler.com" : ".shejishi.com"
    });
var t = HSApp.Util.Url,
n = window.location.href;
n = null  ! ==   (e = t.getQueryStrings())  &&  void 0  ! ==   e  &&  e.lang ? t.replaceParamsInUrl({

    lang: this.data.lang
}) : t.addParam(n, "lang", this.data.lang);
var i = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence);
this.app.designMetadata.get("designId") ? i  &&  i.save().then((function() {

    window.open(n, "_self", "noopener=yes, noreferrer=yes")
})) : window.open(n, "_self", "noopener=yes, noreferrer=yes")
}
}, {

key: "updatewallheightRun",
value: function() {

    var e = this.data.wallheight,
    t = this.app.cmdManager,
    n = this.app.floorplan.scene.activeLayer;
    if (n) {

        var i = t.createCommand(HSFPConstants.CommandType.ChangeLayerHeight, [this.app, n, e]);
        t.execute(i), t.complete()
    } else {

    var a = t.createCommand(HSFPConstants.CommandType.ChangeGlobalHeight, [this.app.floorplan]);
    t.execute(a, e), t.complete()
}
}
}, {

key: "updatewallwidthRun",
value: function() {

    this.app.floorplan.globalWallWidth = this.data.wallwidth, this.app.appSettings.defaultGlobalWallWidth = this.data.wallwidth, appSettingsUtil.wallWidth = this.data.wallwidth, appSettingsUtil.save(), this.app.signalPropertyBarRefresh.dispatch()
}
}, {

key: "updateDesignStatus",
value: function(e) {

    var t = this.app;
    adskUser.isLogin()  &&  t.designMetadata.get("designId") ? HSApp.Util.Request.updateDesignStatusByAssetId(t.designMetadata.get("designId"), e).then((function() {

        t.designMetadata.set("documentStatus", e), t.designMetadata.flush()
    })).catch((function() {
})) : (t.designMetadata.set("documentStatus", e), t.designMetadata.flush())
}
}, {

key: "updateUserSettings",
value: function(e) {

    e  &&  void 0  ! ==   e.renderNotify  &&  adskUser.isLogin()  &&  e.renderNotify  ! ==   adskUser.renderNotify  &&  (adskUser.renderNotify = e.renderNotify, HSApp.Io.Request.Render.updateEmailNotification(adskUser.sid, e.renderNotify))
}
}, {

key: "show",
value: function(e, t) {

    this.init(), this.needHideDialog = !1;
    var n = this.state.acitveNavigatorItem;
    void 0  ! ==   e  &&  (n = e), this.setState({

        visible: !0,
        acitveNavigatorItem: n,
        theme: t  ||  "light"
    })
}
}, {

key: "rightSetting",
value: function() {

    for (var e = this.state, t = e.acitveNavigatorItem, n = e.theme, i = this.initSettingArray(this.data)[t], a = [], o = i.length, r = 0; r < o; r++) {

        var l = i[r];
        switch (l.type) {

            case c.CardEnum.RadioCheckCard:
            a.push(React.createElement(u.default, {

                data: l.data,
                key: r
            }));
        break;
        case c.CardEnum.ImageCheckCard:
        a.push(React.createElement(d.ImageCheckCard, {

            data: l.data,
            key: r
        }));
    break;
    case c.CardEnum.ToggleButtonCard:
    a.push(React.createElement(p.ToggleButtonCard, {

        data: l.data,
        key: r
    }));
break;
case c.CardEnum.DropDownCard:
a.push(React.createElement(g.DropdownCard, {

    data: l.data,
    key: r,
    theme: n
}));
break;
case c.CardEnum.InputCard:
a.push(React.createElement(h.InputCard, {

    data: l.data,
    key: r
}));
break;
case c.CardEnum.ItemSelectCard:
a.push(React.createElement(f.ItemSelectCard, {

    data: l.data,
    key: r
}))
}
}
return a
}
}, {

key: "changeNavigatorItems",
value: function(e) {

    this.setState({

        acitveNavigatorItem: e
    })
}
}, {

key: "close",
value: function() {

    this.setState({

        visible: !1
    })
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.state,
    n = t.visible,
    i = t.acitveNavigatorItem,
    a = t.theme,
    o = "user-setting-dialog-wrapper " + a,
    r = this.rightSetting();
    if (!1   == =  n  ||  this.needHideDialog) return o  +=  " hide", null;
    var l = i   == =  B.general ? "left-navigator-item left-navigator-item-acitved" : "left-navigator-item",
    s = i   == =  B.design ? "left-navigator-item left-navigator-item-acitved" : "left-navigator-item",
    c = i   == =  B.wall ? "left-navigator-item left-navigator-item-acitved" : "left-navigator-item",
    u = i   == =  B.customizedTools ? "left-navigator-item left-navigator-item-acitved" : "left-navigator-item",
    d = i   == =  B.concealedwork ? "left-navigator-item left-navigator-item-acitved" : "left-navigator-item",
    p = i   == =  B.render ? "left-navigator-item left-navigator-item-acitved" : "left-navigator-item",
    g = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedProducts),
    h = "light"   == =  a ? "#f5f5f5" : "transparent";
    return React.createElement("div", {

        className: o
    }, React.createElement("div", {

    className: "user-setting-dialog-overLay",
    onClick: function() {

        return e.close()
    }
}), React.createElement("div", {

className: "user-setting-dialog-main"
}, React.createElement("div", {

className: "user-setting-dialog-head"
}, React.createElement("span", {

className: "user-setting-dialog-title"
}, ResourceManager.getString("setting_preferences")), React.createElement("span", {

onClick: function() {

    return e.close()
}
}, React.createElement(m.IconfontView, {

customClass: "user-setting-dialog-close-btn",
showType: "hs_xian_guanbi",
clickColor: "#396EFE",
hoverBgColor: h,
bgExtendSize: 10
}))), React.createElement("div", {

className: "user-setting-dialog-content"
}, React.createElement("div", {

className: "left-navigator"
}, React.createElement("div", {

className: l,
onClick: function() {

    return e.changeNavigatorItems(B.general)
}
}, ResourceManager.getString("setting_nav_preferences")), React.createElement("div", {

className: s,
onClick: function() {

    return e.changeNavigatorItems(B.design)
}
}, ResourceManager.getString("setting_nav_design")), React.createElement("div", {

className: c,
onClick: function() {

    return e.changeNavigatorItems(B.wall)
}
}, ResourceManager.getString("setting_nav_wall")), g  &&  React.createElement("div", {

className: u,
onClick: function() {

    return e.changeNavigatorItems(B.customizedTools)
}
}, ResourceManager.getString("setting_customized_tools")), ("fp"  ! ==   HSApp.Config.TENANT  ||  "fp"   == =  HSApp.Config.TENANT  &&  HSApp.Config.ENABLE_CW2_GLOBAL)  &&  React.createElement("div", {

className: d,
onClick: function() {

    return e.changeNavigatorItems(B.concealedwork)
}
}, ResourceManager.getString("setting_concealedwork")), this.isRenderSettingVisible()  &&  React.createElement("div", {

className: p,
onClick: function() {

    return e.changeNavigatorItems(B.render)
}
}, ResourceManager.getString("setting_render"))), React.createElement("div", {

className: "right-setting"
}, React.createElement(v.Scroll, {

option: {

    suppressScrollX: !0
},
className: "right-setting-scrollbar"
}, r))), React.createElement(v.Button, {

className: "user-setting-dialog-save-button",
type: "primary",
onClick: function() {

    return e.saveDataHandler()
}
}, ResourceManager.getString("setting_save"))))
}
}])
}(React.Component)
}
