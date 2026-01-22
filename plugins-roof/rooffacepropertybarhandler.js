/**
 * Module: RoofFacePropertyBarHandler
 * Original ID: 888711
 * Exports: RoofFacePropertyBarHandler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoofFacePropertyBarHandler = void 0;
var r = a(n(420799)),
o = a(n(684190)),
i = a(n(999944)),
s = n(635589),
l = a(n(966036));
t.RoofFacePropertyBarHandler = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.lockImageScaleRatio = void 0, this.lockTextureScale = void 0, this.hasFaceMaterial = void 0, this._mixPaintPluginHelper = void 0, this._pluginHandler = void 0, this.lockImageScaleRatio = !0, this.lockTextureScale = !1, this.hasFaceMaterial = !1, this._mixPaintPluginHelper = HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper
    }), [{

        key: "pluginHandler",
        get: function() {

            if (!this._pluginHandler) {

                var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ParametricRoof);
                this._pluginHandler = e.handler
            }
        return this._pluginHandler
    }
}, {

key: "getPropertyItems",
value: function(e, t) {

    var n, a = [],
    o = HSApp.App.getApp();
    this.hasFaceMaterial = e.hasFaceMaterial(t);
    var i = l.default.getEntityFaceMaterial(e, t),
    s = this.hasFaceMaterial  &&  (null  ==  i ? void 0 : i.mixpaint)  &&  (null   == =  (n = i.mixpaint.mixPave)  ||  void 0   == =  n ? void 0 : n.getUniqueRegion());
    a.push({

        id: "parameter-setting-first-PropertyBar",
        type: HSFPConstants.PropertyBarType.PropertyBar,
        label: ResourceManager.getString("plugin_right_propertybar_attribute_bar")
    }, {

    id: "face-material-style-setting",
    parentId: "parameter-setting-first-PropertyBar",
    label: ResourceManager.getString("plugin_propertybar_style_setting"),
    type: HSFPConstants.PropertyBarType.FirstLevelNode,
    items: [],
    order: 10
}, {

id: "face-style-setting-base",
parentId: "face-material-style-setting",
label: ResourceManager.getString("plugin_propertybar_base_property_style"),
type: HSFPConstants.PropertyBarType.SecondLevelNode,
items: [],
order: 10
});
var u = {

    material: this._getBlendColorProps(e, t, i, s),
    isShowUnitStyle: !1
},
c = {

    entity: e,
    material: i,
    faceType: t,
    secondNodeId: "face-style-setting-base",
    propertyParam: u
};
if (i) {

    var d = this._mixPaintPluginHelper.getRealMaterialSeekId(i);
    o.materialManager.getMetaData(d)  ||  ["customized", "generated"].includes(d) ? (u.seam = this._getSeamProps(e, t, s), u.picture = this._getPictureProps(e, t, i, s), u.pavingOption = this._getPavingOptionProps(e, t, s), u.scale = this._getScaleCardProps(e, t, i, s), u.isShowUnitStyle = this.hasFaceMaterial) : o.catalogManager.getProductBySeekId(d).then((function(e) {

        o.materialManager.setMetaData(e), o.signalContextualtoolRefresh.dispatch({

            forceUpdate: !0
        }), o.signalPropertyBarRefresh.dispatch()
}))
}
var p = this._mixPaintPluginHelper.getFaceMaterialPropertyBarItems(c);
return p.length > 0  &&  a.push.apply(a, (0, r.default)(p)), a
}
}, {

key: "_getSeamProps",
value: function(e, t, n) {

    var a = this,
    r = HSApp.App.getApp(),
    o = r.transManager,
    i = r.cmdManager,
    l = r.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog),
    u = {

        entity: e,
        faceIds: [t]
    };
return {

    onReplaceClick: function() {

        i.current  &&  i.cancel(i.current), a.pluginHandler.beforeOpenIndependentPanel(!1, !0, [t]), l.openIndependentPanel({

            types: [s.HSCatalog.CategoryTypeEnum.SC_Seam_Filler]
        })
},
onWidthValueChange: function(i) {

    if (n) {

        var s = {

            width: i.detail.value
        },
    l = o.createRequest(HSFPConstants.RequestType.ChangePolygonSeam, [n, s, u]);
    o.commit(l), r.signalPropertyBarRefresh.dispatch()
} else a._mixPaintPluginHelper.getSeamDataAsync(e, [t], {

width: 1e3 * i.detail.value
}).then((function(t) {

var n = HSApp.App.getApp().transManager.createRequest(HSFPConstants.RequestType.ApplyNCustomizedModelMaterial, [e, t]);
r.transManager.commit(n), r.signalPropertyBarRefresh.dispatch()
}))
}
}
}
}, {

key: "_getPictureProps",
value: function(e, t, n, a) {

    var r = this,
    o = HSApp.App.getApp(),
    i = o.transManager,
    s = {

        entity: e,
        faceIds: [t]
    },
l = function(t) {

    var n = a ? i.createRequest(HSFPConstants.RequestType.EditPicture, t) : i.createRequest(HSFPConstants.RequestType.ApplyNCustomizedModelMaterial, [e, t]);
    n  &&  (o.transManager.commit(n), o.signalPropertyBarRefresh.dispatch())
};
return {

    lockImageScaleRatio: r.lockImageScaleRatio,
    onFitClick: function(n) {

        var o = a ? [a, {

                fit: n.target.checked
            }, s] : r._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [t], {

        fit: n.target.checked
    });
l(o)
},
onWidthValueChange: function(o) {

    var i;
    if (a) i = [a, {

            width: o.detail.value,
            lockRatio: r.lockImageScaleRatio
        }, s];
else {

    var u = r._mixPaintPluginHelper.getPictureSize(n, {

        width: o.detail.value
    }, r.lockImageScaleRatio);
i = r._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [t], {

    tileSize_x: u.width,
    tileSize_y: u.height
})
}
l(i)
},
onHeightValueChange: function(o) {

    var i;
    if (a) i = [a, {

            height: o.detail.value,
            lockRatio: r.lockImageScaleRatio
        }, s];
else {

    var u = r._mixPaintPluginHelper.getPictureSize(n, {

        height: o.detail.value
    }, r.lockImageScaleRatio);
i = r._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [t], {

    tileSize_x: u.width,
    tileSize_y: u.height
})
}
l(i)
},
onLockClick: function() {

    r.lockImageScaleRatio = !r.lockImageScaleRatio, o.signalPropertyBarRefresh.dispatch()
},
onFlipChange: function(o) {

    var i;
    if (a) {

        i = [a, o ? {

                clickFlipY: !0
            } : {

            clickFlipX: !0
        }, s]
} else {

var u = o ? {

    flipY: !n.flipY
} : {

flipX: !n.flipX
};
i = r._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [t], u)
}
l(i)
}
}
}
}, {

key: "_getPavingOptionProps",
value: function(e, t, n) {

    var a = this,
    r = HSApp.App.getApp(),
    o = r.transManager,
    i = {

        entity: e,
        faceIds: [t]
    },
s = function(t) {

    var a = n ? o.createRequest(HSFPConstants.RequestType.EditPavingOption, t) : o.createRequest(HSFPConstants.RequestType.ApplyNCustomizedModelMaterial, [e, t]);
    a  &&  (r.transManager.commit(a), r.signalPropertyBarRefresh.dispatch())
};
return {

    onResetClick: function() {

        var r = n ? [n, {

                reset: !0
            }, i] : a._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [t], {

        rotation: 0,
        offsetX: 0,
        offsetY: 0
    });
s(r)
},
onAlignmentChange: function(r) {

    var o = n ? [n, {

            alignType: r
        }, i] : a._mixPaintPluginHelper.getAlignData(e, [t], r);
s(o)
},
onRotationChange: function(r) {

    var o = r.detail.value,
    l = n ? [n, {

            rotation: o
        }, i] : a._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [t], {

    rotation: o
});
s(l)
},
onOffsetXChange: function(r) {

    var o = r.detail.value,
    l = n ? [n, {

            sliderOffsetX: o
        }, i] : a._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [t], {

    offsetX: -o
});
s(l)
},
onOffsetYChange: function(r) {

    var o = r.detail.value,
    l = n ? [n, {

            sliderOffsetY: o
        }, i] : a._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [t], {

    offsetY: o
});
s(l)
}
}
}
}, {

key: "_getBlendColorProps",
value: function(e, t, n, a) {

    var r = this;
    if (!n) return {

        wallpaperOnClick: function() {

            r.pluginHandler.openReplacePanel([t], e)
        }
};
var o = {

    entity: e,
    faceIds: [t]
},
i = HSApp.App.getApp(),
l = i.transManager,
u = function(n) {

    var s = a ? l.createRequest(HSFPConstants.RequestType.ChangeMaterialColorMode, [a, n, o]) : l.createRequest(HSFPConstants.RequestType.ApplyNCustomizedModelMaterial, [e, r._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [t], n)]);
    i.transManager.commit(s), i.signalPropertyBarRefresh.dispatch()
};
return {

    blendRadioOnCheck: function(e) {

        var t = n.mixpaint ? HSApp.Util.ColorModeUtil.getColorModeCheckBoxValue(e) : s.HSCore.Material.ColorModeEnum.blend;
        u({

            colorMode: t
        })
},
wallpaperOnClick: function() {

    r.pluginHandler.openReplacePanel([t], e)
},
colorModeOnClick: function() {

    var e = s.HSCore.Material.ColorModeEnum.blend;
    a ? e = new s.HSPaveSDK.RegionDecorator(a).getDefaultMaterial().isUseBlendOfMaterial() ? s.HSCore.Material.ColorModeEnum.texture : s.HSCore.Material.ColorModeEnum.blend : e = s.HSCore.Material.Util.isUseBlendOfMaterial(n) ? s.HSCore.Material.ColorModeEnum.texture : s.HSCore.Material.ColorModeEnum.blend;
    u({

        colorMode: e
    })
},
colorOnValueChange: function(e) {

    u({

        colorMode: s.HSCore.Material.ColorModeEnum.blend,
        blendColor: e
    })
}
}
}
}, {

key: "_getScaleCardProps",
value: function(e, t, n, a) {

    var r = this,
    o = HSApp.App.getApp(),
    i = o.transManager,
    l = {

        entity: e,
        faceIds: [t]
    },
u = function(t) {

    var n = a ? i.createRequest(HSFPConstants.RequestType.EditScale, t) : i.createRequest(HSFPConstants.RequestType.ApplyNCustomizedModelMaterial, [e, t]);
    n  &&  (i.commit(n), o.signalPropertyBarRefresh.dispatch())
};
return {

    lockTextureScale: r.lockTextureScale,
    onScaleXChanged: function(o) {

        var i;
        if (a) i = [a, {

                scaleX: o.detail.value,
                lockRatio: r.lockTextureScale
            }, l];
    else {

        var c = (new s.HSPaveSDK.Material).setFrom({

            scaleX: n.tileSize_x / n.initTileSize_x,
            scaleY: n.tileSize_y / n.initTileSize_y
        });
    s.HSPaveSDK.MaterialApi.editScale(c, {

        lockRatio: r.lockTextureScale,
        scaleX: o.detail.value
    }), i = r._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [t], {

    tileSize_x: n.initTileSize_x * c.scaleX,
    tileSize_y: n.initTileSize_y * c.scaleY
})
}
u(i)
},
onScaleYChanged: function(o) {

    var i;
    if (a) i = [a, {

            scaleY: o.detail.value,
            lockRatio: r.lockTextureScale
        }, l];
else {

    var c = (new s.HSPaveSDK.Material).setFrom({

        scaleX: n.tileSize_x / n.initTileSize_x,
        scaleY: n.tileSize_y / n.initTileSize_y
    });
s.HSPaveSDK.MaterialApi.editScale(c, {

    lockRatio: r.lockTextureScale,
    scaleY: o.detail.value
}), i = r._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [t], {

tileSize_x: n.initTileSize_x * c.scaleX,
tileSize_y: n.initTileSize_y * c.scaleY
})
}
u(i)
},
onLockClick: function() {

    r.lockTextureScale = !r.lockTextureScale, o.signalPropertyBarRefresh.dispatch()
},
onReset: function() {

    var o;
    o = a ? [a, {

            reset: !0
        }, l] : r._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [t], {

    tileSize_x: n.initTileSize_x,
    tileSize_y: n.initTileSize_y
}), u(o)
}
}
}
}])
}()
}
