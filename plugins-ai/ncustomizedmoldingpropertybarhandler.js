/**
 * Module: NCustomizedMoldingPropertyBarHandler
 * Original ID: 714249
 * Exports: NCustomizedMoldingPropertyBarHandler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedMoldingPropertyBarHandler = void 0;
var o = a(n(420799)),
i = a(n(684190)),
r = a(n(999944)),
l = a(n(143625)),
s = n(635589);
t.NCustomizedMoldingPropertyBarHandler = function() {

    return (0, r.default)((function e() {

        (0, i.default)(this, e), this.app = void 0, this.catalogPlugin = void 0, this.cmdMgr = void 0, this.lockTextureScale = void 0, this.lockImageScaleRatio = void 0, this._mixPaintPluginHelper = void 0, this.app = HSApp.App.getApp(), this.catalogPlugin = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog), this.cmdMgr = this.app.cmdManager, this.lockTextureScale = !1, this.lockImageScaleRatio = !0, this._mixPaintPluginHelper = HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper
    }), [{

        key: "_willShowIndependentPanel",
        value: function() {

            this.cmdMgr.cancel(), this.catalogPlugin.closeIndependent()
        }
}, {

key: "replaceNCustomizedMoldingTexture",
value: function(e) {

    if (e  &&  (!Array.isArray(e)  ||  0  ! ==   e.length)) {

        this._willShowIndependentPanel();
        var t = this.cmdMgr.createCommand(HSFPConstants.CommandType.ApplyNCustomizedModelMoldingMaterial, [e]);
        this.cmdMgr.execute(t)
    }
}
}, {

key: "replaceNCustomizedMoldingType",
value: function(e) {

    if (e  &&  (!Array.isArray(e)  ||  0  ! ==   e.length)) {

        this._willShowIndependentPanel();
        var t = this.cmdMgr.createCommand(HSFPConstants.CommandType.ChangeNCustomizedMoldingType, [e]);
        this.cmdMgr.execute(t)
    }
}
}, {

key: "getNCustomizedMoldingItems",
value: function(e, t) {

    var n, a = this;
    if (!e) return [];
    var i, r = e.getMoldingEntityById(t),
    c = r.moldingId.includes("parametricCeilingAddMolding");
    e.contentType.isTypeOf(s.HSCatalog.ContentTypeEnum.SmartCustomizedPMCeiling)  &&  JSON.parse(e.metadata.parametricMeta).parametricCeilingType   == =  s.HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.GridCeiling  &&  (i = e.getAllParametricSelfMoldings());
    var u = Array.isArray(i)  &&  i.length > 0 ? i : r,
    p = null  ==  r ? void 0 : r.parameters;
    if (!p) return [];
    var d = r.path,
    g = HSApp.Util.NCustomizedFeatureModel.getCoedgesPosition(d, e),
    f = r.contentType.isTypeOf(s.HSCatalog.ContentTypeEnum.Baseboard)  ||  r.contentType.isTypeOf(s.HSCatalog.ContentTypeEnum.Decoline),
    m = r.contentType.isTypeOf(s.HSCatalog.ContentTypeEnum.Mitre),
    h = {

        flip: (2   == =  g  ||  f)  &&  !m,
        flipHorizontal: f  &&  !m,
        flipVertical: (2   == =  g  ||  f)  &&  !m,
        offsetX: 2  ! ==   g  ||  f  ||  m ? 0 : null   == =  (n = r.parameters)  ||  void 0   == =  n ? void 0 : n.profileHeight,
        enableOffset: 2   == =  g  &&  !f  &&  !m
    },
y = this,
v = [],
C = {

    min: .001,
    max: .24
},
_ = p.materialData,
S = {

    flipHorizontal: (h.flipHorizontal ? !p.flipHorizontal : p.flipHorizontal)  ||  !1,
    flipVertical: (h.flipVertical ? !p.flipVertical : p.flipVertical)  ||  !1,
    flip: (h.flip ? !p.flip : p.flip)  ||  !1,
    profileWidth: p.profileWidth,
    profileHeight: p.profileHeight,
    profile: p.profile,
    profileSizeX: p.profileSizeX,
    profileSizeY: p.profileSizeY,
    offsetX: (p.offsetX  ||  0) - h.offsetX,
    offsetY: p.offsetY  ||  0,
    profileData: p
};
if (v.push({

    id: "customized-content-style-setting",
    label: ResourceManager.getString("plugin_propertybar_style_setting"),
    type: HSFPConstants.PropertyBarType.FirstLevelNode,
    items: [],
    order: 20
}), v.push({

id: "customized-content-base-property-size",
parentId: "content-base-property",
label: ResourceManager.getString("plugin_propertybar_size_setting"),
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
items: [],
order: 1
}), v.push({

id: "customized-content-base-property-size-width",
parentId: "customized-content-base-property-size",
type: HSFPConstants.PropertyBarType.SliderInput,
order: 10,
data: {

    label: m ? ResourceManager.getString("plugin_walldecoration_molding_width_title_1") : ResourceManager.getString("plugin_walldecoration_molding_width_title"),
    options: {

        rules: {

            range: C,
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: S.profileWidth,
onValueChangeStart: function(e) {

    var t = y.cmdMgr.createCommand(HSFPConstants.CommandType.EditNCustomizedMolding, [u]);
    y.cmdMgr.execute(t)
},
onValueChange: function(e) {

    var t = e.detail.value;
    y.cmdMgr.receive("onParametersChange", {

        profileWidth: t
    })
},
onValueChangeEnd: function(e) {

    var t = e.detail.value;
    y.cmdMgr.receive("onParametersChangeEnd", {

        profileWidth: t
    }), y.cmdMgr.complete()
}
}
}), v.push({

id: "customized-content-base-property-size-height",
parentId: "customized-content-base-property-size",
type: HSFPConstants.PropertyBarType.SliderInput,
order: 20,
data: {

    label: m ? ResourceManager.getString("plugin_walldecoration_molding_width_title_2") : ResourceManager.getString("plugin_walldecoration_molding_height_title"),
    options: {

        rules: {

            range: C,
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: S.profileHeight,
onValueChangeStart: function(e) {

    var t = y.cmdMgr.createCommand(HSFPConstants.CommandType.EditNCustomizedMolding, [u]);
    y.cmdMgr.execute(t)
},
onValueChange: function(e) {

    var t = e.detail.value,
    n = h.enableOffset ? S.offsetX + t : p.offsetX;
    y.cmdMgr.receive("onParametersChange", {

        profileHeight: t,
        offsetX: n
    })
},
onValueChangeEnd: function(e) {

    var t = e.detail.value,
    n = h.enableOffset ? S.offsetX + t : p.offsetX;
    y.cmdMgr.receive("onParametersChangeEnd", {

        profileHeight: t,
        offsetX: n
    }), y.cmdMgr.complete()
}
}
}), !t  ||  c  ||  m  ||  (v.push({

id: "customized-content-base-property-position",
parentId: "content-base-property",
label: ResourceManager.getString("plugin_propertybar_position_setting"),
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
items: [],
order: 2
}), v.push({

id: "customized-content-base-property-position-flip-axial",
parentId: "customized-content-base-property-position",
type: HSFPConstants.PropertyBarType.CheckBlock,
order: 30,
data: {

    label: ResourceManager.getString("plugin_customizedModeling_molding_flipPosition"),
    blocks: [{

            icon: "hs_shuxingmianban_zhouneifanzhuan",
            checked: !1
        }],
disabled: 3  ! ==   g  &&  2  ! ==   g,
onChange: function(e, t) {

    var n = y.cmdMgr.createCommand(HSFPConstants.CommandType.FlipNCustomizedMolding, [r]);
    y.cmdMgr.execute(n)
}
}
}, {

id: "customized-content-base-property-position-flip-verticle",
parentId: "customized-content-base-property-position",
type: HSFPConstants.PropertyBarType.CheckBlock,
order: 40,
data: {

    label: ResourceManager.getString("plugin_customizedModeling_molding_flip"),
    blocks: [{

            icon: "hs_toolbar_shangxiafanzhuan",
            checked: S.flipVertical
        }],
onChange: function(e, t) {

    var n = h.flipVertical ? !t : t,
    a = y.cmdMgr.createCommand(HSFPConstants.CommandType.EditNCustomizedMolding, [r]);
    y.cmdMgr.execute(a), y.cmdMgr.receive("onParametersChangeEnd", {

        flipVertical: n
    }), y.cmdMgr.complete()
}
}
}, {

id: "customized-content-base-property-position-flip-horizontal",
parentId: "customized-content-base-property-position",
type: HSFPConstants.PropertyBarType.CheckBlock,
order: 50,
data: {

    label: ResourceManager.getString("plugin_customizedModeling_molding_flipNormal"),
    blocks: [{

            icon: "hs_shuxingmianban_shuipingfanzhuan",
            checked: S.flipHorizontal
        }],
onChange: function(e, t) {

    var n = h.flipHorizontal ? !t : t,
    a = y.cmdMgr.createCommand(HSFPConstants.CommandType.EditNCustomizedMolding, [r]);
    y.cmdMgr.execute(a), y.cmdMgr.receive("onParametersChangeEnd", {

        flipHorizontal: n
    }), y.cmdMgr.complete()
}
}
}, {

id: "customized-content-base-property-position-offsetX",
parentId: "customized-content-base-property-position",
type: HSFPConstants.PropertyBarType.LengthInput,
order: 60,
data: {

    label: ResourceManager.getString("plugin_style_label_content_horizontal_offset"),
    value: S.offsetX  ||  0,
    options: {

        rules: {

            range: {

                max: .2,
                min: -.2
            }
    },
includeUnit: !0,
readOnly: !1
},
twoWays: !0,
onValueChangeStart: function(e) {

    var t = y.cmdMgr.createCommand(HSFPConstants.CommandType.EditNCustomizedMolding, [r]);
    y.cmdMgr.execute(t)
},
onValueChange: function(e) {

    var t = e.detail.value + h.offsetX;
    y.cmdMgr.receive("onParametersChange", {

        offsetX: t
    })
},
onValueChangeEnd: function(e) {

    var t = e.detail.value + h.offsetX;
    y.cmdMgr.receive("onParametersChangeEnd", {

        offsetX: t
    }), y.cmdMgr.complete()
}
}
}, {

id: "customized-content-base-property-position-offsetY",
parentId: "customized-content-base-property-position",
type: HSFPConstants.PropertyBarType.LengthInput,
order: 70,
data: {

    label: ResourceManager.getString("plugin_style_label_content_vertical_offset"),
    value: S.offsetY  ||  0,
    options: {

        rules: {

            range: {

                max: .2,
                min: -.2
            }
    },
includeUnit: !0,
readOnly: !1
},
twoWays: !0,
onValueChangeStart: function(e) {

    var t = y.cmdMgr.createCommand(HSFPConstants.CommandType.EditNCustomizedMolding, [r]);
    y.cmdMgr.execute(t)
},
onValueChange: function(e) {

    var t = e.detail.value;
    y.cmdMgr.receive("onParametersChange", {

        offsetY: t
    })
},
onValueChangeEnd: function(e) {

    var t = e.detail.value;
    y.cmdMgr.receive("onParametersChangeEnd", {

        offsetY: t
    }), y.cmdMgr.complete()
}
}
}, {

id: "customized-content-base-property-position-panle",
parentId: "customized-content-base-property-position",
order: 80,
getRenderItem: function() {

    var e = Math.random().toString();
    return React.createElement("div", {

        className: "rightpropertybar-line-position-panel"
    }, React.createElement(l.default, {

    key: e,
    molding: r,
    data: S,
    correctedParameter: h
}))
}
})), v.push({

id: "customized-content-base-style",
parentId: "customized-content-style-setting",
label: ResourceManager.getString("plugin_propertybar_base_style"),
type: HSFPConstants.PropertyBarType.SecondLevelNode,
items: [],
order: 1
}), v.push({

id: "customized-content-style-setting-line",
parentId: "customized-content-base-style",
label: ResourceManager.getString("plugin_right_propertybar_line"),
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
items: [{

        id: "customized-content-style-setting-line-imageButton",
        parentId: "customized-content-style-setting-line",
        type: HSFPConstants.PropertyBarType.ImageButton,
        data: {

            src: p.iconSmall,
            seekId: p.seekId,
            onClick: function() {

                HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Propertybar, "replace_molding_event", {

                    IF_env: y.app.activeEnvironmentId
                }), y.replaceNCustomizedMoldingType(u)
        }
}
}],
order: 1
}), !m) {

var b = s.HSCore.Material.Material.create(_);
s.HSCore.Util.PaintMaterial.migrateSeamMaterial(b);
var M = Array.isArray(u) ? u : [u],
P = {

    material: this._getBlendColorProps(M, b),
    isShowUnitStyle: !1
},
x = {

    material: b,
    secondNodeId: "customized-content-base-style",
    propertyParam: P
};
P.picture = this._getPictureProps(M, b), P.pavingOption = this._getPavingOptionProps(M), P.scale = this._getScaleCardProps(M, b);
var w = this._mixPaintPluginHelper.getFaceMaterialPropertyBarItems(x);
if (w.length > 0  &&  v.push.apply(v, (0, o.default)(w)), HSApp.Util.NCustomizedFeatureModel.isNCustomizedEnv()) {

    var T = r.getUniqueParent();
    T instanceof s.HSCore.Model.NCustomizedParametricCeiling  ||  T instanceof s.HSCore.Model.NCustomizedParametricBackgroundWall  ||  v.push({

        id: "molding-applyToAllMoldingsButton",
        parentId: "customized-content-base-style",
        type: HSFPConstants.PropertyBarType.Button,
        order: 200,
        data: {

            text: ResourceManager.getString("plugin_facematerial_applyToAllMoldings"),
            onClick: function() {

                var e = HSApp.App.getApp().activeEnvironment.face.customizedFeatureModel,
                t = [];
                e.forEachChild((function(e) {

                    e instanceof s.HSCore.Model.NCustomizedModelMolding  &&  t.push(e)
                }));
            var n = a.cmdMgr.createCommand(HSFPConstants.CommandType.EditNCustomizedMolding, [u]);
            a.cmdMgr.execute(n), a.cmdMgr.receive("applyAllMoldings", {

                allMoldings: t
            }), a.cmdMgr.complete()
    }
}
})
}
}
return v
}
}, {

key: "_getBlendColorProps",
value: function(e, t) {

    var n = this,
    a = HSApp.App.getApp(),
    o = a.transManager,
    i = function(t, n) {

        var i = o.createRequest(HSFPConstants.RequestType.EditNCustomizedMolding, [e]);
        i  &&  (i.receive(t, n), a.transManager.commit(i), a.signalPropertyBarRefresh.dispatch())
    };
return {

    blendRadioOnCheck: function(e) {

        var n = t.mixpaint ? HSApp.Util.ColorModeUtil.getColorModeCheckBoxValue(e) : s.HSCore.Material.ColorModeEnum.blend;
        i("onChangeColorMode", {

            colorMode: n
        })
},
wallpaperOnClick: function() {

    n.replaceNCustomizedMoldingTexture(e)
},
colorModeOnClick: function() {

    var e = s.HSCore.Material.Util.isUseBlendOfMaterial(t) ? s.HSCore.Material.ColorModeEnum.texture : s.HSCore.Material.ColorModeEnum.blend;
    i("onChangeColorMode", {

        colorMode: e
    })
},
colorOnValueChange: function(e) {

    i("onChangeBlendColor", {

        colorMode: s.HSCore.Material.ColorModeEnum.blend,
        blendColor: e
    })
}
}
}
}, {

key: "_getPictureProps",
value: function(e, t) {

    var n = this,
    a = HSApp.App.getApp(),
    o = a.transManager,
    i = function(t, n) {

        var i = o.createRequest(HSFPConstants.RequestType.EditNCustomizedMolding, [e]);
        i  &&  (i.receive(t, n), a.transManager.commit(i), a.signalPropertyBarRefresh.dispatch())
    };
return {

    lockImageScaleRatio: this.lockImageScaleRatio,
    onWidthValueChange: function(e) {

        var a = n._mixPaintPluginHelper.getPictureSize(t, {

            width: e.detail.value
        }, n.lockImageScaleRatio),
    o = {

        tileSize_x: a.width,
        tileSize_y: a.height
    };
i("onPictureChange", {

    pictureParams: o
})
},
onHeightValueChange: function(e) {

    var a = n._mixPaintPluginHelper.getPictureSize(t, {

        height: e.detail.value
    }, n.lockImageScaleRatio),
o = {

    tileSize_x: a.width,
    tileSize_y: a.height
};
i("onPictureChange", {

    pictureParams: o
})
},
onLockClick: function() {

    n.lockImageScaleRatio = !n.lockImageScaleRatio, a.signalPropertyBarRefresh.dispatch()
},
onFlipChange: function(e) {

    var n = e ? {

        flipY: !t.flipY
    } : {

    flipX: !t.flipX
};
i("onPictureFlipChange", n)
}
}
}
}, {

key: "_getPavingOptionProps",
value: function(e) {

    var t = HSApp.App.getApp(),
    n = t.transManager,
    a = function(a, o) {

        var i = n.createRequest(HSFPConstants.RequestType.EditNCustomizedMolding, [e]);
        i  &&  (i.receive(a, o), t.transManager.commit(i), t.signalPropertyBarRefresh.dispatch())
    };
return {

    onResetClick: function() {

        a("onPositionReset", {

            rotation: 0,
            offsetX: 0,
            offsetY: 0
        })
},
onAlignmentChange: function(e) {

    a("onAlignDataChange", {

        alignType: e
    })
},
onRotationChange: function(e) {

    a("onPositionChangeEnd", {

        rotation: e.detail.value
    })
},
onOffsetXChange: function(e) {

    a("onPositionChangeEnd", {

        offsetX: -e.detail.value
    })
},
onOffsetYChange: function(e) {

    a("onPositionChangeEnd", {

        offsetY: e.detail.value
    })
}
}
}
}, {

key: "_getScaleCardProps",
value: function(e, t) {

    var n = this,
    a = HSApp.App.getApp(),
    o = a.transManager,
    i = function(t, n) {

        var i = o.createRequest(HSFPConstants.RequestType.EditNCustomizedMolding, [e]);
        i  &&  (i.receive(t, n), a.transManager.commit(i), a.signalPropertyBarRefresh.dispatch())
    };
return {

    lockTextureScale: n.lockTextureScale,
    onScaleXChanged: function(e) {

        var a = (new s.HSPaveSDK.Material).setFrom({

            scaleX: t.tileSize_x / t.initTileSize_x,
            scaleY: t.tileSize_y / t.initTileSize_y
        });
    s.HSPaveSDK.MaterialApi.editScale(a, {

        lockRatio: n.lockTextureScale,
        scaleX: e.detail.value
    });
var o = {

    tileSize_x: t.initTileSize_x * a.scaleX,
    tileSize_y: t.initTileSize_y * a.scaleY
};
i("onScaleChangeEnd", {

    scaleParams: o
})
},
onScaleYChanged: function(e) {

    var a = (new s.HSPaveSDK.Material).setFrom({

        scaleX: t.tileSize_x / t.initTileSize_x,
        scaleY: t.tileSize_y / t.initTileSize_y
    });
s.HSPaveSDK.MaterialApi.editScale(a, {

    lockRatio: n.lockTextureScale,
    scaleY: e.detail.value
});
var o = {

    tileSize_x: t.initTileSize_x * a.scaleX,
    tileSize_y: t.initTileSize_y * a.scaleY
};
i("onScaleChangeEnd", {

    scaleParams: o
})
},
onLockClick: function() {

    n.lockTextureScale = !n.lockTextureScale, a.signalPropertyBarRefresh.dispatch()
},
onReset: function() {

    var e = {

        tileSize_x: t.initTileSize_x,
        tileSize_y: t.initTileSize_y
    };
i("onScaleReset", {

    scaleParams: e
})
}
}
}
}])
}()
}
