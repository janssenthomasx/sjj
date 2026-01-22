/**
 * Module: module_454719
 * Original ID: 454719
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
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(457472));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
t.default = function(e) {

    function t() {

        return (0, o.default)(this, t),
        u(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "init_",
        value: function(e, t) {

            this._app = e, this._signalAPIObject = t, this._bgSettingImgIsActive = !1;
            var n = this._signalHook = new HSCore.Util.SignalHook(this);
            this._oldRenderMode = void 0, this._recordOldRender = !1, n.listen(t.signalPopulateStatusBar, this._onPopulateStatusBar).listen(e.signalDocumentOpened, this._onDocumentOpened).listen(e.signalMetadataChanged, this._onDesignMetaChanged)
        }
}, {

key: "uninit_",
value: function() {

    this._signalHook.unlistenAll()
}
}, {

key: "getCanvas2d",
value: function() {

    var e, t;
    return (null   == =  (e = (t = this._app.activeEnvironment).getCanvas2d)  ||  void 0   == =  e ? void 0 : e.call(t))  ||  this._app.getActive2DView()
}
}, {

key: "_onPopulateStatusBar",
value: function(e) {

    var t = e.data,
    n = this._getLeftItemsBasedOnView(t.view),
    a = this._getRightItemsBasedOnView(t.view);
    Array.prototype.push.apply(t.leftItems, n), Array.prototype.push.apply(t.rightItems, a), t.option  &&  (t.option.refreshStatusBar = !0), t.rightPropertyItems.push(this._getPropertyBarItemsBasedOnView(t.view))
}
}, {

key: "_onDesignMetaChanged",
value: function(e) {

    e.data.hasOwnProperty("viewMode")  &&  this._signalAPIObject.update(this._generateViewModeDropDownItm())
}
}, {

key: "_onDocumentOpened",
value: function() {

    var e = HSApp.App.RenderingMode,
    t = e.Shading,
    n = e.ShadingWithEdges,
    a = e.EdgesOnly;
    this._app.appSettings.renderingMode  ! ==   n  &&  this._app.appSettings.renderingMode  ! ==   a  ||  (this._recordOldRender = !1, this._app.appSettings.renderingMode = t)
}
}, {

key: "generateUnitDropDownItm_",
value: function() {

    return this._generateUnitDropDownItm()
}
}, {

key: "_generateUnitDropDownItm",
value: function() {

    var e = this,
    t = {
    };
t[HSCore.Util.Unit.LengthUnitTypeEnum.meter] = {

    digits: 3,
    showUnitStr: !0
}, t[HSCore.Util.Unit.LengthUnitTypeEnum.centimeter] = {

digits: 1,
showUnitStr: !0
}, t[HSCore.Util.Unit.LengthUnitTypeEnum.millimeter] = {

digits: 0,
showUnitStr: !0
}, t[HSCore.Util.Unit.LengthUnitTypeEnum.inch] = {

digits: 0,
showUnitStr: !1
};
var n = [{

        id: HSCore.Util.Unit.LengthUnitTypeEnum.meter,
        label: ResourceManager.getString("setting_m")
    }, {

    id: HSCore.Util.Unit.LengthUnitTypeEnum.centimeter,
    label: ResourceManager.getString("setting_cm")
}, {

id: HSCore.Util.Unit.LengthUnitTypeEnum.millimeter,
label: ResourceManager.getString("setting_mm")
}],
a = this._app.floorplan,
o = a.displayLengthUnit;
return [{

        id: "unitDropdown",
        type: PropertyBarControlTypeEnum.dropDownList,
        order: 20,
        data: {

            prompt: ResourceManager.getString("setting_measurement_unit"),
            options: n,
            defaultKey: o,
            title: ResourceManager.getString("plugin_right_propertybar_unit"),
            onchange: function(n) {

                a = e._app.floorplan, appSettingsUtil.defaultDisplayLengthUnit = n, a.displayLengthUnit = n, appSettingsUtil.defaultDisplayLengthDigits = t[n].digits, a.displayLengthPrecisionDigits = t[n].digits;
                var o = n   == =  HSCore.Util.Unit.LengthUnitTypeEnum.inch ? 0 : 2;
                appSettingsUtil.defaultDisplayAreaDigits = o, a.displayAreaPrecisionDigits = o;
                var i = n   == =  HSCore.Util.Unit.LengthUnitTypeEnum.inch ? HSCore.Util.Unit.AreaUnitTypeEnum.foot : HSCore.Util.Unit.AreaUnitTypeEnum.meter;
                appSettingsUtil.defaultDisplayAreaUnit = i, a.displayAreaUnit = i, appSettingsUtil.save(), e._signalAPIObject.update(e._generateUnitDropDownItm())
            }
    }
}]
}
}, {

key: "_generateViewModeDropDownItm",
value: function() {

    return []
}
}, {

key: "recordRenderMode",
value: function() {

    var e = HSApp.App.RenderingMode,
    t = e.Shading,
    n = e.ShadingWithEdges,
    a = e.EdgesOnly;
    this._app.appSettings.renderingMode  ! ==   n  &&  this._app.appSettings.renderingMode  ! ==   a  ||  (this._oldRenderMode = this._app.appSettings.renderingMode, this._recordOldRender = !0, this._app.appSettings.renderingMode = t, this._app.signalContextualtoolRefresh.dispatch())
}
}, {

key: "removeRenderModeHotKey",
value: function() {

    var e = this._app.hotkey.hotkeyMap;
    e["alt+1"]  &&  delete e["alt+1"], e["alt+2"]  &&  delete e["alt+2"], e["alt+3"]  &&  delete e["alt+3"]
}
}, {

key: "generateRenderModeDropDownItm",
value: function() {

    var e = this,
    t = this._app.hotkey.hotkeyMap;
    (t["alt+1"]  ||  t["alt+2"]  ||  t["alt+3"])  &&  this.removeRenderModeHotKey();
    var n = HSApp.App.RenderingMode,
    a = n.Shading,
    o = n.ShadingWithEdges,
    i = n.EdgesOnly,
    r = n.Wireframe,
    l = [{

            id: a,
            label: ResourceManager.getString("plugin_contextualtools_toggleMaterialMode"),
            hotKey: "Alt+1",
            iconType: "hs_mian_caizhimoshi",
            hotkeyOptions: {

                description: "材质模式"
            }
    }, {

    id: i,
    label: ResourceManager.getString("plugin_customized_toolbar_toggleFaceWireframeMode"),
    hotKey: "Alt+2",
    iconType: "hs_mian_xiankuhangmoshi",
    hotkeyOptions: {

        description: "线框模式"
    }
}, {

id: o,
label: ResourceManager.getString("plugin_customized_toolbar_toggleFaceWireframeMaterialMode"),
iconType: "hs_mian_xiankuhangcaizhimoshi",
hotKey: "Alt+3",
hotkeyOptions: {

    description: "线框+材质模式"
}
}, {

id: r,
label: ResourceManager.getString("plugin_customized_toolbar_toggleWireframeMode"),
iconType: "hs_mian_xiankuanghgetoumingmoshi",
hotKey: "Alt+4",
hotkeyOptions: {

    description: "线框+透明模式"
}
}],
s = function(t) {

    var n = e._app.activeEnvironmentId;
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Statusbar, "display_mode_event", {

        sEnvironment: n,
        sDisplayMode: t
    }), e._app.appSettings.renderingMode = t, e._app.signalContextualtoolRefresh.dispatch(), e._app.userTrackLogger.push("swtich.RenderMode", {

    argInfo: {

        param: HSFPConstants.RenderingModeDescription[t]
    },
clicksRatio: {

    id: "switchViewMode",
    name: "显示模式切换"
},
description: "切换".concat(HSFPConstants.RenderingModeDescription[t])
})
};
return this._oldRenderMode  &&  this._recordOldRender  &&  (this._recordOldRender = !1, this._app.appSettings.renderingMode = this._oldRenderMode, this._app.signalContextualtoolRefresh.dispatch()), l.forEach((function(t) {

    e._app.hotkey.registerHotkey({

        win: t.hotKey,
        mac: t.hotKey
    }, (function() {

    s(t.id)
}))
})), [{

    type: StatusBarItemTypeEnum.MaterialDropdownList,
    id: "renderingModeDropDown",
    order: 400,
    data: {

        options: l,
        onchange: function(e) {

            s(e)
        }
}
}, {

type: StatusBarItemTypeEnum.Vdivider,
order: 410
}]
}
}, {

key: "_generateOrthoModeControlBtns",
value: function() {

    var e = this;
    return [{

            id: "orthoMode",
            type: PropertyBarControlTypeEnum.imageButton,
            order: 300,
            data: {

                src: "plugin/contextualtools/res/icons/orthomode.svg",
                tooltip: ResourceManager.getString("toolBar_orthoMode_title"),
                isActive: appSettingsUtil.orthoModeOn,
                onclick: function() {

                    appSettingsUtil.orthoModeOn = !appSettingsUtil.orthoModeOn, appSettingsUtil.save(), e._signalAPIObject.update(e._generateOrthoModeControlBtns())
                }
        }
}, {

id: "orthoModeDivider",
type: PropertyBarControlTypeEnum.divider,
order: 310
}]
}
}, {

key: "_generateOrthoModeControlBtnsForPropertyBar",
value: function() {

    var e = this,
    t = "orthoModePropertyBar";
    return appSettingsUtil.orthoModeOn  &&  (t  +=  " orthoModePropertyBarActive"), [{

            type: PropertyBarControlTypeEnum.divider,
            order: 210,
            data: {

                className: "orthoMode_divider"
            }
    }, {

    id: "orthoMode",
    type: PropertyBarControlTypeEnum.imgbtn,
    order: 230,
    data: {

        icon: "plugin/contextualtools/res/icons/orthomode.svg",
        tooltip: ResourceManager.getString("plugin_right_propertybar_orthoMode_title"),
        className: t,
        onclick: function() {

            appSettingsUtil.orthoModeOn = !appSettingsUtil.orthoModeOn, appSettingsUtil.save(), e._signalAPIObject.refresh()
        }
}
}]
}
}, {

key: "_generateBackgroundSettingBtns",
value: function() {

    var e = this;
    return [{

            id: "bgSettingImgBtn",
            type: StatusBarItemTypeEnum.UnderlayimgSetting,
            order: 300,
            data: {

                onclick: function() {

                    ! function(t) {

                        document.querySelector(".import_DWG_new_fun_popup")  &&  ReactDOM.unmountComponentAtNode(document.querySelector(".import_DWG_new_fun_popup")), e._bgSettingImgIsActive = !e._bgSettingImgIsActive;
                        var n = t.currentTarget.getClientRects()[0],
                        a = {

                            left: n.left,
                            top: n.top,
                            width: n.width,
                            height: n.height
                        };
                    HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.BackgroundSetting).toggle(a)
                }(event), e._signalAPIObject.update(e._generateBackgroundSettingBtns())
        }
}
}]
}
}, {

key: "_generateSVGViewControlBtns",
value: function() {

    var e = this,
    t = (this._app.appParams.ngm  &&  this._app.appParams.ngmui, HSFPConstants.Constants.MAX_VIEWBOX_WIDTH),
    n = this.getCanvas2d().getMinViewBoxWidth(),
    a = this.getCanvas2d().getViewBox().width,
    o = Math.ceil(Math.log(t / n) / Math.log(1.11)),
    i = o - Math.log(a / n) / Math.log(1.11),
    r = this._app,
    l = r.activeEnvironmentId;
    return [{

            type: PropertyBarControlTypeEnum.space,
            data: {

                width: 6
            }
    }, {

    id: "zoom",
    type: StatusBarItemTypeEnum.ZoomView,
    order: 10,
    data: {

        environment: l,
        sliderData: {

            options: {

                rules: {

                    range: {

                        min: 0,
                        max: o
                    }
            }
    },
value: i,
onValueChange: function(t) {

    var a = $(e.getCanvas2d().domElement),
    i = t - (o - Math.log(e.getCanvas2d().getViewBox().width / n) / Math.log(1.11)),
    r = Math.round(100 * Math.abs(i)) / 100;
    e.getCanvas2d().zoom(i > 0 ? 1 : -1, a.width() / 2, a.height() / 2, r), e._signalAPIObject.signalCanvasChanging.dispatch({

        type: "slider"
    }), e._app.pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu).hideLeftMenu()
}
},
zoomOutData: {

    tooltip: ResourceManager.getString("toolBar_zoomOut_title"),
    onclick: function() {

        var t = $(e.getCanvas2d().domElement);
        e.getCanvas2d().zoom(-1, t.width() / 2, t.height() / 2), e._signalAPIObject.signalCanvasChanging.dispatch({

            type: "zoomOut"
        }), e._app.pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu).hideLeftMenu(), r.userTrackLogger.push("zoom.out.view", {

        activeSection: HSApp.Util.EventGroupEnum.Statusbar,
        activeSectionName: "状态栏",
        description: ResourceManager.getString("toolBar_zoomOut_title")
    }, {
})
}
},
zoomInData: {

    tooltip: ResourceManager.getString("toolBar_zoomIn_title"),
    onclick: function() {

        var t = $(e.getCanvas2d().domElement);
        e.getCanvas2d().zoom(1, t.width() / 2, t.height() / 2), e._signalAPIObject.signalCanvasChanging.dispatch({

            type: "zoomIn"
        }), e._app.pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu).hideLeftMenu(), r.userTrackLogger.push("zoom.In.view", {

        activeSection: HSApp.Util.EventGroupEnum.Statusbar,
        activeSectionName: "状态栏",
        description: ResourceManager.getString("toolBar_zoomIn_title")
    }, {
})
}
}
}
}, {

id: "fitButton",
type: StatusBarItemTypeEnum.ImageButton,
order: 30,
data: {

    className: "fit-button-in-2d",
    imgShowType: "hs_mian_juzhongshitu",
    tooltip: ResourceManager.getString("toolBar_fit_screen_title"),
    onclick: function() {

        e.getCanvas2d().fit(), e._signalAPIObject.signalCanvasChanging.dispatch({

            type: "fit"
        }), e._app.pluginManager.getPlugin(HSFPConstants.PluginType.LeftMenu).hideLeftMenu(), e._app.userTrackLogger.push("fit.canvas.toscreen", {

        activeSection: HSApp.Util.EventGroupEnum.Statusbar,
        activeSectionName: "状态栏",
        description: ResourceManager.getString("toolBar_fit_screen_title")
    }, {
})
},
tooltipClassName: "dark-arc-tooltip",
tooltipColor: "dark"
}
}]
}
}, {

key: "_getCameraVisibleItem",
value: function() {

    var e = this;
    return {

        id: "cameraVisible",
        type: StatusBarItemTypeEnum.ImageButton,
        order: 50,
        disable: this._app.activeEnvironmentId  ! ==   HSFPConstants.Environment.Default,
        data: {

            className: "fit-button-in-2d",
            getImageShowType: function() {

                return appSettingsUtil.primaryViewCameraVisible2D ? "hs_mian_xiangjixianshi" : "hs_mian_xiangjiyincang"
            },
        tooltip: ResourceManager.getString("statusbar_camera_visible"),
        onclick: function() {

            appSettingsUtil.primaryViewCameraVisible2D = !appSettingsUtil.primaryViewCameraVisible2D, appSettingsUtil.primaryViewCameraVisible2D  &&  e._app.appSettings.setViewItem("cameraVisible", !0), appSettingsUtil.save("primaryViewCameraVisible2D"), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Statusbar, "camera_visible_event", {

                isVisible: appSettingsUtil.primaryViewCameraVisible2D,
                primaryViewMode: e._app.primaryViewMode,
                secondaryViewMode: e._app.isMain2DViewActive() ? e._app.viewMode3D : e._app.viewMode2D
            }), e._app.userTrackLogger.push("set.camera.visible", {

            activeSection: HSApp.Util.EventGroupEnum.Statusbar,
            activeSectionName: "状态栏",
            description: ResourceManager.getString("statusbar_camera_visible"),
            argInfo: {

                isVisible: appSettingsUtil.primaryViewCameraVisible2D,
                primaryViewMode: e._app.primaryViewMode,
                secondaryViewMode: e._app.isMain2DViewActive() ? e._app.viewMode3D : e._app.viewMode2D
            }
    }, {
})
},
tooltipClassName: "dark-arc-tooltip",
tooltipColor: "dark"
}
}
}
}, {

key: "_getLeftItemsBasedOnView",
value: function(e) {

    var t = this._app.activeEnvironmentId;
    if (t   == =  HSFPConstants.Environment.ContentMaterialReplace  ||  t   == =  HSFPConstants.Environment.ManualLighting) return [];
    var n = [];
    return e  &&  e.is2DView()  &&  t  ! ==   HSFPConstants.Environment.ConcealedWorkV2  &&  t  ! ==   HSFPConstants.Environment.OpeningStyler  &&  (n = n.concat(this._generateViewModeDropDownItm())), this._app.cmdManager.getRunningCommands().find((function(e) {

        return e.type   == =  HSFPConstants.CommandType.AddMaterial
    })) ? (this.recordRenderMode(), this.removeRenderModeHotKey()) : n = n.concat(this.generateRenderModeDropDownItm()), t  ! ==   HSFPConstants.Environment.OpeningStyler  &&  (n = n.concat(this._generateUnitDropDownItm())), n
}
}, {

key: "_getPropertyBarItemsBasedOnView",
value: function(e) {

    return {

        id: "sizecard",
        label: "",
        items: []
    }
}
}, {

key: "_getRightItemsBasedOnView",
value: function(e) {

    var t = [];
    return e  &&  e.is2DView()  &&  (t = [].concat(this._generateSVGViewControlBtns()), [HSFPConstants.Environment.Default, HSFPConstants.Environment.ConcealedWorkV2, HSFPConstants.Environment.TPZZ, HSFPConstants.Environment.TPZZCabinet].includes(this._app.activeEnvironmentId)  &&  (t = t.concat(this._getCameraVisibleItem())), this._app.cmdManager.current  &&  this._app.cmdManager.current.type   == =  HSFPConstants.CommandType.CustomizedTiles  ||  (this._app.floorplan.scene.activeLayer.underlay  &&  this._app.activeEnvironmentId   == =  this._app.defaultEnvironmentId  &&  (this._bgSettingImgIsActive = !1, t = t.concat(this._generateBackgroundSettingBtns())), this._signalAPIObject.willShowStatusBarItemsForWeb()  &&  (t = t.concat(this._generateOrthoModeControlBtns())))), t
}
}, {

key: "_bgSettingPopup",
value: function() {

    var e = window.localStorage;
    null   == =  e.getItem("needImportDWGTips")  &&  e.setItem("needImportDWGTips", "true"), "false"  ! ==   e.getItem("needImportDWGTips")  &&  (document.querySelector(".import_DWG_new_fun_popup")  ||  setTimeout((function() {

        $(".import_DWG_new_fun_popup_container").append("<div class='import_DWG_new_fun_popup'></div>"), ReactDOM.render(React.createElement(HSApp.UI.BubbleTooltips, {

            styles: {

                left: "-20%",
                height: "67px",
                zIndex: 100
            },
        arrowDirection: "bottom",
        onGotIt: function() {

            e.setItem("needImportDWGTips", "false")
        }
}, ResourceManager.getString("plugin_statusBarPopup_bgsetting_tips")), document.querySelector(".import_DWG_new_fun_popup"))
}), 1))
}
}])
}(c.default)
}
