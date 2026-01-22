/**
 * Module: module_194696
 * Original ID: 194696
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getFaceMaterialPropertyBarItemsV2 = function(e, t, n) {

    var i = [];
    if (n.isMixpaintActiveEnv  ||  n.isCustomizedTilesActiveEnv  ||  n.app.activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedCeilingModel  ||  n.app.activeEnvironmentId   == =  HSFPConstants.Environment.NCustomizedCeilingModel  ||  n.app.activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedCeilingModel  ||  n.app.activeEnvironmentId   == =  HSFPConstants.Environment.NCustomizedCeilingModel) return i;
    var a = n.getMaterialParam(e, t);
    if (!a) return i;
    var o = {

        material: g(a, n),
        pattern: p(a, n),
        seam: d(a, n),
        picture: f(a, n),
        scale: h(a, n),
        pavingOption: u(a, n),
        isShowUnitStyle: !0
    },
l = {

    entity: e,
    material: a,
    faceType: t,
    propertyParam: o
},
c = r.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getFaceMaterialPropertyBarItems(l);
c  &&  i.push(c),
"inner"   == =  n.faceType  &&  i.push({

    id: "applyWallpaperToAllWalls",
    parentId: "materialStylePattern",
    type: s.imgbtn,
    order: 400,
    data: {

        className: "applyBtn",
        icon: "plugin/walldecoration/res/img/apply_all.svg",
        rightlabel: ResourceManager.getString("plugin_wallstyle_applyAll_wallpaper"),
        onclick: function(e) {

            n.applyToAll("wallpaper"), e  &&  e.stopPropagation()
        }
}
});
return i
},
t.getFaceMoldingItemsV2 = function(e, t) {

    var n,
    i = [],
    l = e.getMaster();
    if (!(l instanceof o.HSCore.Model.Wall  ||  l instanceof o.HSCore.Model.NCustomizedStructure  ||  l instanceof o.HSCore.Model.NCustomizedBeam)) return i;
    var s = r.HSApp.App.getApp();
    t.faceType = l.getFaceType(e);
    var u = t.faceType,
    d = t.getMoldingParam(e),
    p = o.HSCore.Model.MoldingTypeEnum.Baseboard,
    g = o.HSCore.Model.MoldingTypeEnum.Cornice,
    h = !0,
    f = e.getMolding(p);
    if (t.baseboardEnabled = (null   == =  (n = f)  ||  void 0   == =  n ? void 0 : n.length)  &&  f[0].instanceOf(o.HSConstants.ModelClass.NgMolding), t.baseboardEnabled) {

        var A = f.reduce((function(e, t) {

            if (y(e, t)) return e
        }));
    t.baseboardEnabled = !!A,
    h = !!A
}
var C = !0;
if (l instanceof o.HSCore.Model.Wall) {

    var S = l.height3d,
    w = s.floorplan.scene.activeLayer.height;
    C = o.HSCore.Util.Math.nearlyEquals(S, w)
}
if (f = e.getMolding(g), t.corniceEnabled = f  &&  f.length  &&  f[0].instanceOf(o.HSConstants.ModelClass.NgMolding), t.corniceEnabled) {

    var _ = f.reduce((function(e, t) {

        if (y(e, t)) return e
    }));
t.corniceEnabled = !!_,
C = !!_
}
if ([o.HSCore.Model.WallFaceType.left, o.HSCore.Model.WallFaceType.right, o.HSCore.Model.WallFaceType.front, o.HSCore.Model.WallFaceType.back].includes(u)) {

    if (h  &&  t.isBaseboardAvailable  &&  !(e.getMaster() instanceof o.HSCore.Model.NCustomizedBeam)) {

        var M = {

            id: "enableMoldingBaseboard",
            parentId: "face-style-setting",
            order: 300,
            type: HSFPConstants.PropertyBarType.SecondLevelNode,
            label: ResourceManager.getString("plugin_walldecoration_molding_baseboard_title"),
            status: !!t.baseboardEnabled,
            resetItem: {

                text: ResourceManager.getString("plugin_scalecontent_recover"),
                onResetClick: function() {

                    var n,
                    i,
                    o = m(e, p);
                    o  &&  ((0, a.executeCmd)(t.cmdMgr, HSFPConstants.CommandType.ChangeMoldingHeight, o), t.cmdMgr.receive("changeHeight", null   == =  (n = o[0])  ||  void 0   == =  n ? void 0 : n.YLength), t.cmdMgr.complete(), (0, a.executeCmd)(t.cmdMgr, HSFPConstants.CommandType.ChangeMoldingWidth, o), t.cmdMgr.receive("changeWidth", null   == =  (i = o[0])  ||  void 0   == =  i ? void 0 : i.XLength), t.cmdMgr.complete())
                }
        },
    onStatusChange: function(e) {

        "checked"   == =  e  ||  !0   == =  e ? (t.wallMoldingPlugin.getDefaultBaseboard().then((function(e) {

            (0, a.executeCmd)(t.cmdMgr, HSFPConstants.CommandType.AddFaceMolding, e, t.entity, p), t.cmdMgr.complete()
        })), r.HSApp.Util.EventTrack.instance().track(r.HSApp.Util.EventGroupEnum.Propertybar, "add_baseboard_event")) : ((0, a.executeCmd)(t.cmdMgr, HSFPConstants.CommandType.AddFaceMolding, void 0, t.entity, p), t.cmdMgr.complete());
    t.baseboardEnabled = e,
    r.HSApp.App.getApp().signalContextualtoolRefresh.dispatch(),
    r.HSApp.App.getApp().signalPropertyBarRefresh.dispatch(),
    r.HSApp.App.getApp().signalCustomFunctionStart.dispatch({

        key: "house.template.enableMoldingBaseboard"
    })
},
items: []
};
if (t.baseboardEnabled) {

    var b = m(e, p);
    M.items = M.items.concat([{

            id: "moldingInstallationStyle",
            parentId: "enableMoldingBaseboard",
            type: HSFPConstants.PropertyBarType.RadioButton,
            label: ResourceManager.getString("customized_products_generate_draw_install_type"),
            order: 5,
            data: {

                label: ResourceManager.getString("customized_products_generate_draw_install_type"),
                defaultValue: b[0].offset > 0 ? "plugin_wallstyle_embedded" : "plugin_wallstyle_protrude",
                values: ["plugin_wallstyle_protrude", "plugin_wallstyle_embedded"],
                disabled: !1,
                onChange: function(e) {

                    var n = "plugin_wallstyle_embedded"   == =  e.detail.value ? b[0].thickness : 0;
                    (0, a.executeCmd)(t.cmdMgr, HSFPConstants.CommandType.ChangeMoldingOffset, t.entity, b), t.cmdMgr.receive("changeOffset", n), t.cmdMgr.complete()
                }
        }
}, {

id: "baseboardTypeButtonCon",
parentId: "enableMoldingBaseboard",
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
label: ResourceManager.getString("plugin_customizedcabinet_style"),
order: 120,
items: [{

        id: "baseboardTypeButton",
        type: HSFPConstants.PropertyBarType.ImageButton,
        parentId: "baseboardTypeButtonCon",
        order: 120,
        data: {

            src: d.baseboardType,
            tooltip: ResourceManager.getString("plugin_customizedcabinet_style"),
            meta: b[0].metadata,
            onClick: function() {

                t.willShowIndependentPanel(), (0, a.executeCmd)(t.cmdMgr, HSFPConstants.CommandType.ChangeFaceMoldingType, t.entity, t.faceType, p), s.userTrackLogger.push("replaceWallBaseboardType", {

                    description: "替换墙面踢脚线样式",
                    group: HSFPConstants.LogGroupTypes.CatalogOperation
                })
        }
}
}]
}, {

id: "baseboardMaterialButtonCon",
parentId: "enableMoldingBaseboard",
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
label: ResourceManager.getString("plugin_customizedcabinet_material"),
order: 120,
items: [{

        id: "baseboardMaterialButton",
        type: HSFPConstants.PropertyBarType.ImageButton,
        parentId: "baseboardMaterialButtonCon",
        order: 220,
        data: {

            asyncParam: d.baseboardTexture,
            color: d.baseboardColor,
            seekId: b[0].getMaterial().seekId,
            disableIcon: !1,
            onIconClick: function() {

                var e = s.cmdManager;
                s.userTrackLogger.push("baseboardMaterialRotate", {

                    description: "踢脚线材质旋转",
                    group: HSFPConstants.LogGroupTypes.FaceOperation,
                    type: "wall"
                });
            var n = t.entity.getMolding(p),
            i = e.createCommand(HSFPConstants.CommandType.RotateMoldingTexture, [n]);
            e.execute(i), e.complete(i)
        },
    icon: "hs_shuxingmianban_xuanzhuan45",
    onClick: function() {

        t.willShowIndependentPanel(), (0, a.executeCmd)(t.cmdMgr, HSFPConstants.CommandType.ChangeFaceMoldingTexture, t.entity, t.faceType, p), s.userTrackLogger.push("replaceWallBaseboardMaterial", {

            description: "替换墙面踢脚线材质",
            group: HSFPConstants.LogGroupTypes.CatalogOperation
        })
}
}
}]
}, {

id: "baseboardSizeCon",
parentId: "enableMoldingBaseboard",
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
label: ResourceManager.getString("plugin_right_propertybar_custom_tile_size"),
order: 120,
items: [{

        id: "moldingHeightInput",
        type: HSFPConstants.PropertyBarType.LengthInput,
        parentId: "baseboardSizeCon",
        order: 240,
        data: {

            label: ResourceManager.getString("plugin_right_propertybar_walldecoration_molding_height"),
            labelPosition: "left",
            options: {

                showTunningButtons: !1,
                rules: {

                    range: {

                        min: o.HSConstants.Constants.DEFAULT_MOLDING_PARAM.MIN_HEIGHT,
                        max: o.HSConstants.Constants.DEFAULT_MOLDING_PARAM.MAX_HEIGHT
                    },
                positiveOnly: !0
            },
        includeUnit: !0
    },
value: b[0].height,
onValueChange: function(n) {

    var i = m(e, p);
    i  &&  ((0, a.executeCmd)(t.cmdMgr, HSFPConstants.CommandType.ChangeMoldingHeight, i), t.cmdMgr.receive("changeHeight", n.detail.value), t.cmdMgr.complete())
}
}
}, {

id: "moldingWidthInput",
type: HSFPConstants.PropertyBarType.LengthInput,
parentId: "baseboardSizeCon",
order: 260,
data: {

    label: ResourceManager.getString("plugin_right_propertybar_walldecoration_molding_thickness"),
    labelPosition: "left",
    options: {

        showTunningButtons: !1,
        rules: {

            range: {

                min: o.HSConstants.Constants.DEFAULT_MOLDING_PARAM.MIN_HEIGHT,
                max: o.HSConstants.Constants.DEFAULT_MOLDING_PARAM.MAX_HEIGHT
            },
        positiveOnly: !0
    },
includeUnit: !0
},
value: b[0].thickness,
onValueChange: function(n) {

    var i = m(e, p);
    i  &&  ((0, a.executeCmd)(t.cmdMgr, HSFPConstants.CommandType.ChangeMoldingWidth, i), t.cmdMgr.receive("changeWidth", n.detail.value), t.cmdMgr.complete())
}
}
}]
}, {

id: "baseboardActions-apply",
type: HSFPConstants.PropertyBarType.MultiSelectButton,
parentId: "enableMoldingBaseboard",
order: 280,
data: {

    type: 1,
    theme: "normal",
    placement: "top",
    list: [{

            id: "applyBaseboardToAllWalls",
            label: ResourceManager.getString("plugin_wallstyle_applyAll_cur_room_baseboard"),
            level: 1,
            order: 1,
            onClick: function() {

                t.applyToAll(p)
            }
    }, {

    id: "applyBaseboardToAllRoomWalls",
    label: ResourceManager.getString("plugin_wallstyle_applyAll_all_room_baseboard"),
    level: 1,
    order: 2,
    onClick: function() {

        t.applyToAllRooms(p)
    }
}]
}
}, {

id: "baseboardActions-clear",
type: HSFPConstants.PropertyBarType.MultiSelectButton,
parentId: "enableMoldingBaseboard",
order: 281,
data: {

    type: 1,
    theme: "normal",
    placement: "top",
    list: [{

            id: "clearBaseboardToAllWalls",
            label: ResourceManager.getString("plugin_wallstyle_clearAll_cur_room_baseboard"),
            level: 1,
            order: 1,
            onClick: function() {

                t.clearToAll(p)
            }
    }, {

    id: "clearBaseboardToAllRoomWalls",
    label: ResourceManager.getString("plugin_wallstyle_clearAll_all_room_baseboard"),
    level: 1,
    order: 2,
    onClick: function() {

        t.clearToAllRooms(p)
    }
}]
}
}])
}
i.push(M)
}
if (t.isCorniceAvailable  &&  C) {

    var P = {

        parentId: "face-style-setting",
        order: 300,
        type: HSFPConstants.PropertyBarType.SecondLevelNode,
        id: "enableMoldingCornice",
        label: ResourceManager.getString("plugin_walldecoration_molding_gypsum_title"),
        status: !!t.corniceEnabled,
        resetItem: {

            text: ResourceManager.getString("plugin_scalecontent_recover"),
            onResetClick: function() {

                var n,
                i,
                o = m(e, g);
                o  &&  ((0, a.executeCmd)(t.cmdMgr, HSFPConstants.CommandType.ChangeMoldingWidth, o), t.cmdMgr.receive("changeWidth", null   == =  (n = o[0])  ||  void 0   == =  n ? void 0 : n.XLength), t.cmdMgr.complete(), (0, a.executeCmd)(t.cmdMgr, HSFPConstants.CommandType.ChangeMoldingHeight, o), t.cmdMgr.receive("changeHeight", null   == =  (i = o[0])  ||  void 0   == =  i ? void 0 : i.YLength), t.cmdMgr.complete())
            }
    },
onStatusChange: function(e) {

    "checked"   == =  e  ||  !0   == =  e ? (t.wallMoldingPlugin.getDefaultCornice().then((function(e) {

        (0, a.executeCmd)(t.cmdMgr, HSFPConstants.CommandType.AddFaceMolding, e, t.entity, g), t.cmdMgr.complete()
    })), r.HSApp.Util.EventTrack.instance().track(r.HSApp.Util.EventGroupEnum.Propertybar, "add_cornice_event")) : ((0, a.executeCmd)(t.cmdMgr, HSFPConstants.CommandType.AddFaceMolding, void 0, t.entity, g), t.cmdMgr.complete());
t.corniceEnabled = e
},
items: []
};
if (t.corniceEnabled) {

    var x = m(e, g),
    E = x.reduce((function(e, t) {

        return t.offset > e.offset ? t : e
    }));
P.items = P.items.concat([{

        id: "corniceTypeButtonCon",
        parentId: "enableMoldingCornice",
        type: HSFPConstants.PropertyBarType.ThirdLevelNode,
        label: ResourceManager.getString("plugin_customizedcabinet_style"),
        order: 120,
        items: [{

                id: "corniceTypeStyle",
                parentId: "corniceTypeButtonCon",
                type: HSFPConstants.PropertyBarType.ImageButton,
                order: 150,
                hasPopup: !0,
                data: {

                    src: d.gypsum,
                    tooltip: ResourceManager.getString("plugin_customizedcabinet_style"),
                    meta: x[0].metadata,
                    onClick: function() {

                        t.willShowIndependentPanel(), (0, a.executeCmd)(t.cmdMgr, HSFPConstants.CommandType.ChangeFaceMoldingType, t.entity, t.faceType, g), s.userTrackLogger.push("replaceWallCorniceType", {

                            description: "替换墙面石膏线样式",
                            group: HSFPConstants.LogGroupTypes.CatalogOperation
                        })
                }
        }
}]
}, {

id: "corniceMaterialButtonCon",
parentId: "enableMoldingCornice",
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
label: ResourceManager.getString("plugin_customizedcabinet_material"),
order: 120,
items: [{

        id: "corniceMaterialButtonCon",
        type: HSFPConstants.PropertyBarType.ImageButton,
        parentId: "corniceMaterialButtonCon",
        order: 220,
        data: {

            asyncParam: d.gypsumTexture,
            color: d.gypsumColor,
            seekId: x[0].getMaterial().seekId,
            disableIcon: !1,
            onIconClick: function() {

                var e = s.cmdManager;
                s.userTrackLogger.push("corniceMaterialRotate", {

                    description: "石膏线材质旋转",
                    group: HSFPConstants.LogGroupTypes.FaceOperation,
                    type: "wall"
                });
            var n = t.entity.getMolding(g),
            i = e.createCommand(HSFPConstants.CommandType.RotateMoldingTexture, [n]);
            e.execute(i), e.complete(i)
        },
    icon: "hs_shuxingmianban_xuanzhuan45",
    onClick: function() {

        t.willShowIndependentPanel(), (0, a.executeCmd)(t.cmdMgr, HSFPConstants.CommandType.ChangeFaceMoldingTexture, t.entity, t.faceType, g), s.userTrackLogger.push("replaceWallBaseboardMaterial", {

            description: "替换墙面石膏线材质",
            group: HSFPConstants.LogGroupTypes.CatalogOperation
        })
}
}
}]
}, {

id: "moldingStyleCon",
parentId: "enableMoldingCornice",
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
label: ResourceManager.getString("plugin_right_propertybar_custom_tile_size"),
order: 120,
items: [{

        id: "moldingWidthInput",
        type: HSFPConstants.PropertyBarType.LengthInput,
        parentId: "moldingStyleCon",
        order: 210,
        data: {

            label: ResourceManager.getString("plugin_right_propertybar_walldecoration_molding_width"),
            labelPosition: "bottom",
            className: "cornice-length-input",
            options: {

                showTunningButtons: !1,
                rules: {

                    range: {

                        min: o.HSConstants.Constants.DEFAULT_MOLDING_PARAM.MIN_HEIGHT,
                        max: o.HSConstants.Constants.DEFAULT_MOLDING_PARAM.MAX_HEIGHT
                    },
                positiveOnly: !0
            },
        includeUnit: !0
    },
value: x[0].thickness,
onValueChange: function(n) {

    var i = m(e, g);
    i  &&  ((0, a.executeCmd)(t.cmdMgr, HSFPConstants.CommandType.ChangeMoldingWidth, i), t.cmdMgr.receive("changeWidth", n.detail.value), t.cmdMgr.complete())
}
}
}, {

id: "moldingHeightInput",
type: HSFPConstants.PropertyBarType.LengthInput,
parentId: "moldingStyleCon",
order: 230,
data: {

    label: ResourceManager.getString("plugin_right_propertybar_walldecoration_molding_height"),
    labelPosition: "bottom",
    className: "cornice-length-input",
    options: {

        showTunningButtons: !1,
        rules: {

            range: {

                min: o.HSConstants.Constants.DEFAULT_MOLDING_PARAM.MIN_HEIGHT,
                max: o.HSConstants.Constants.DEFAULT_MOLDING_PARAM.MAX_HEIGHT
            },
        positiveOnly: !0
    },
includeUnit: !0
},
value: x[0].height,
onValueChange: function(n) {

    var i = m(e, g);
    i  &&  ((0, a.executeCmd)(t.cmdMgr, HSFPConstants.CommandType.ChangeMoldingHeight, i), t.cmdMgr.receive("changeHeight", n.detail.value), t.cmdMgr.complete())
}
}
}]
}, {

id: "moldingAutoFit",
type: HSFPConstants.PropertyBarType.CheckBox,
parentId: "enableMoldingCornice",
order: 240,
data: {

    tooltip: ResourceManager.getString("plugin_walldecoration_molding_autofit_tooltip"),
    text: ResourceManager.getString("plugin_right_propertybar_walldecoration_molding_autofit_title"),
    status: x[0].autoFit ? c.StatusEnum.checked : c.StatusEnum.unchecked,
    disabled: !1,
    className: "moldingAutoFit",
    onClick: function(n) {

        var i = m(e, g);
        i  &&  ((0, a.executeCmd)(t.cmdMgr, HSFPConstants.CommandType.ChangeMoldingAutoFit, e, i[0]), t.cmdMgr.receive("changeAutofit", n.target.checked), t.cmdMgr.complete(), r.HSApp.App.getApp().signalContextualtoolRefresh.dispatch(), r.HSApp.App.getApp().signalPropertyBarRefresh.dispatch())
    }
}
}, {

id: "moldingOffsetInput",
type: HSFPConstants.PropertyBarType.LengthInput,
parentId: "enableMoldingCornice",
order: 250,
data: {

    label: ResourceManager.getString("plugin_right_propertybar_walldecoration_molding_fit_height"),
    labelPosition: "bottom",
    className: "cornice-length-input",
    options: {

        showTunningButtons: !1,
        rules: {

            range: {

                min: o.HSConstants.Constants.DEFAULT_MOLDING_PARAM.MIN_HEIGHT,
                max: o.HSConstants.Constants.DEFAULT_MOLDING_PARAM.MAX_HEIGHT
            },
        positiveOnly: !0
    },
includeUnit: !0,
disabled: x[0].autoFit,
readOnly: x[0].autoFit
},
value: Math.floor(1e3 * E.offset) / 1e3,
onValueChange: function(n) {

    var i = m(e, g);
    i  &&  ((0, a.executeCmd)(t.cmdMgr, HSFPConstants.CommandType.ChangeMoldingOffset, t.entity, i), t.cmdMgr.receive("changeOffset", n.detail.value), t.cmdMgr.complete())
}
}
}, {

id: "applyCorniceToAllWalls",
type: HSFPConstants.PropertyBarType.Button,
parentId: "enableMoldingCornice",
order: 450,
data: {

    text: ResourceManager.getString("plugin_wallstyle_applyAll_cornice"),
    onClick: function(e) {

        t.applyToAll(g), e  &&  e.stopPropagation()
    }
}
}])
}
i.push(P)
}
}
l.instanceOf(o.HSConstants.ModelClass.NgWall)  &&  i.push({

    id: "wallproperty_btn_con",
    type: HSFPConstants.PropertyBarType.FloatItem,
    order: 99,
    items: [{

            id: "applyToAllWalls",
            parentId: "wallproperty_btn_con",
            type: HSFPConstants.PropertyBarType.Button,
            order: 110,
            data: {

                type: "primary",
                className: "applyBtn apply-all-btn",
                text: ResourceManager.getString("plugin_wallstyle_applyAll"),
                disabled: v(e),
                onClick: function(e) {

                    t.applyToAll(), e  &&  e.stopPropagation()
                }
        }
}]
});
return i
},
t.getWalldecorationAdvancedItemsV2 = function() {

    var e = r.HSApp.App.getApp(),
    t = e.selectionManager.selected(),
    n = !!(t.length > 1),
    i = r.HSApp.Util.Face.isSameFaceGroup(t);
    return [{

            id: "face-group-style-setting",
            label: ResourceManager.getString("plugin_propertybar_style_setting"),
            type: HSFPConstants.PropertyBarType.FirstLevelNode,
            items: [{

                    id: "walldecorationAdvanced",
                    parentId: "face-group-style-setting",
                    className: "walldecorationAdvanced",
                    type: HSFPConstants.PropertyBarType.Button,
                    order: 500,
                    data: {

                        className: "applyBtn apply-all-btn",
                        text: ResourceManager.getString("plugin_walldecoration_advanced"),
                        disable: !n  ||  !i,
                        onClick: function(t) {

                            e.pluginManager.getPlugin(HSFPConstants.PluginType.WallDecoration).handler.enterMixpaintEnv(),
                            t.stopPropagation()
                        }
                }
        }],
order: 20,
className: "face-style-setting"
}]
};
var i = n(503601),
a = n(674479),
o = n(635589),
r = n(518193),
l = window,
s = l.PropertyBarControlTypeEnum,
c = l.CCheckBox;

function u(e, t) {

    var n = e.mixpaint  &&  e.mixpaint.mixPave.getUniqueRegion();
    if (n) {

        var i = r.HSApp.App.getApp(),
        a = i.transManager,
        o = {

            entity: t.entity,
            faceIds: [t.faceType]
        },
    l = function(e) {

        var t = a.createRequest(HSFPConstants.RequestType.EditPavingOption, e);
        a.commit(t),
        i.signalPropertyBarRefresh.dispatch()
    };
return {

    onResetClick: function() {

        l([n, {

                reset: !0
            }, o])
},
onAlignmentChange: function(e) {

    l([n, {

            alignType: e
        }, o])
},
onRotationChange: function(e) {

    var t = e.detail.value;
    l([n, {

            rotation: t
        }, o])
},
onOffsetXChange: function(e) {

    var t = e.detail.value;
    l([n, {

            sliderOffsetX: t
        }, o])
},
onOffsetYChange: function(e) {

    var t = e.detail.value;
    l([n, {

            sliderOffsetY: t
        }, o])
}
}
}
}

function d(e, t) {

    var n = e.mixpaint  &&  e.mixpaint.mixPave.getUniqueRegion();
    if (n) return {

        onReplaceClick: function() {

            e.mixpaint  &&  t.handleSeamClick(n.pattern.seam.material)
        }
}
}

function p(e, t) {

    var n = t.entity,
    i = t.faceType;
    if (e.mixpaint  &&  e.mixpaint.mixPave.getUniqueRegion()) return {

        onReplaceClick: function() {

            e.mixpaint  &&  t.handlePatternClick(n, i)
        }
}
}

function g(e, t) {

    var n = t.entity,
    a = t.faceType,
    l = {

        entity: n,
        faceIds: [a]
    },
s = e.mixpaint  &&  e.mixpaint.mixPave.getUniqueRegion(),
c = function(t, o) {

    var c,
    u = r.HSApp.App.getApp();
    c = e.mixpaint ? u.transManager.createRequest(HSFPConstants.RequestType.ChangeMaterialColorMode, [s, t, l]) : i.WallDecorationHandler.getEditMaterialRequest(n, a, o, t),
    u.transManager.commit(c),
    u.signalPropertyBarRefresh.dispatch()
};
return {

    blendRadioOnCheck: function(t) {

        var n = e.mixpaint ? r.HSApp.Util.ColorModeUtil.getColorModeCheckBoxValue(t) : o.HSCore.Material.ColorModeEnum.blend;
        c({

            colorMode: n
        }, r.HSApp.PaintPluginHelper.Enum.PaintCmdMessageEnum.colorMode)
},
wallpaperOnClick: function() {

    t.handleWallPaper()
},
colorModeOnClick: function() {

    var t = o.HSCore.Material.ColorModeEnum.blend;
    e.mixpaint  &&  (t = new o.HSPaveSDK.RegionDecorator(s).getDefaultMaterial().isUseBlendOfMaterial() ? o.HSCore.Material.ColorModeEnum.texture : o.HSCore.Material.ColorModeEnum.blend);
    c({

        colorMode: t
    }, r.HSApp.PaintPluginHelper.Enum.PaintCmdMessageEnum.colorMode)
},
colorOnValueChange: function(e) {

    c({

        colorMode: o.HSCore.Material.ColorModeEnum.blend,
        blendColor: e
    }, r.HSApp.PaintPluginHelper.Enum.PaintCmdMessageEnum.blendColor)
},
onUseMetaRotationCheck: function(n, i) {

    e.mixpaint  &&  t.onMetaRotationValid(e, i)
},
onMixRotationCheck: function(n, i) {

    e.mixpaint  &&  t.onMixRotationPatternUnit(e, i)
}
}
}

function h(e, t) {

    var n = r.HSApp.App.getApp(),
    i = n.transManager,
    a = e.mixpaint  &&  e.mixpaint.mixPave.getUniqueRegion();
    if (a) {

        var l = {

            entity: t.entity,
            faceIds: [t.faceType]
        },
    s = function(e) {

        l  &&  e.push(l);
        var t = i.createRequest(HSFPConstants.RequestType.EditScale, e);
        i.commit(t),
        n.signalPropertyBarRefresh.dispatch()
    };
return {

    lockTextureScale: t.lockTextureScale,
    onScaleXChanged: function(e) {

        s([a, {

                scaleX: e.detail.value,
                lockRatio: t.lockTextureScale
            }])
},
onScaleYChanged: function(e) {

    s([a, {

            scaleY: e.detail.value,
            lockRatio: t.lockTextureScale
        }])
},
onLockClick: function() {

    var e = "wall";
    t.entity instanceof o.HSCore.Model.Floor  &&  (e = "floor"),
    n.userTrackLogger.push("lockScale", {

        description: "等比缩放",
        group: HSFPConstants.LogGroupTypes.FaceOperation,
        type: e,
        activeSection: "propertyPanel",
        activeSectionName: "属性面板",
        clicksRatio: {

            id: "position",
            name: "位置设置",
            subItem: {

                id: "lockScale",
                name: "等比缩放"
            }
    }
}, {
}),
t.lockTextureScale = !t.lockTextureScale,
n.signalPropertyBarRefresh.dispatch()
},
onReset: function() {

    s([a, {

            reset: !0
        }])
}
}
}
}

function f(e, t) {

    var n = r.HSApp.App.getApp(),
    i = n.transManager,
    a = e.mixpaint  &&  e.mixpaint.mixPave.getUniqueRegion();
    if (a) {

        var o = {

            entity: t.entity,
            faceIds: [t.faceType]
        },
    l = function(e) {

        o  &&  e.push(o);
        var t = i.createRequest(HSFPConstants.RequestType.EditPicture, e);
        i.commit(t),
        n.signalPropertyBarRefresh.dispatch()
    };
return {

    lockImageScaleRatio: t.lockImageScaleRatio,
    onWidthValueChange: function(e) {

        l([a, {

                lockRatio: t.lockImageScaleRatio,
                width: e.detail.value
            }])
},
onHeightValueChange: function(e) {

    l([a, {

            lockRatio: t.lockImageScaleRatio,
            height: e.detail.value
        }])
},
onLockClick: function() {

    t.lockImageScaleRatio = !t.lockImageScaleRatio,
    r.HSApp.App.getApp().signalPropertyBarRefresh.dispatch()
}
}
}
}

function m(e, t) {

    var n = e.getMolding(t)  ||  [];
    return assert(n),
    n
}

function v(e) {

    var t = o.HSCore.Util.Face.findFaceLoop(e);
    return !(t  &&  t.faces.length > 0)
}

function y(e, t) {

    if (!e  ||  !t) return !1;
    var n = t.XSize,
    i = t.YSize,
    a = t.material,
    r = t.metadata;
    return !(e instanceof o.HSCore.Model.Baseboard  &&  e.offset  ! ==   t.offset)  &&  (e.material.seekId   == =  a.seekId  &&  e.metadata.seekId   == =  r.seekId  &&  e.XSize   == =  n  &&  e.YSize   == =  i)
}
}
