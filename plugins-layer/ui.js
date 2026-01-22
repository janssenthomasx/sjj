/**
 * Module: UI
 * Original ID: 894204
 * Exports: UI
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.UI = void 0;
var a = i(n(684190)),
r = i(n(999944));
n(821121);
t.UI = function() {

    return (0, r.default)((function e(t, n, i, r) {

        (0, a.default)(this, e), this._handler = t, this._moldingTypes = [HSCore.Model.MoldingTypeEnum.Baseboard, HSCore.Model.MoldingTypeEnum.Cornice], this._imgTypes = {

            baseboardType: "baseboardType",
            baseboardTexture: "baseboardTexture",
            corniceType: "corniceType",
            color: "color"
        }, this._catalogPlugin = i, this._catalogManager = n, this._contextualToolPlugin = r, this.baseboardEnabled = !1, this.corniceEnabled = !1, this.disableMolding = !1, this.sliderOffsetX = 0, this.sliderOffsetY = 0, this.sliderRangeX = 1, this.sliderRangeY = 1
}), [{

    key: "getMoldingParam",
    value: function(e) {

        var t = function(e, t, n) {

            var i = e.getMolding(t);
            if (!i) return "";
            switch (n) {

                case this._imgTypes.baseboardType:
                return i.metadata.thumbnail;
                case this._imgTypes.baseboardTexture:
                var a = i.material;
                return a ? this._catalogManager.getProductBySeekId(a.seekId).then((function(e) {

                    return {

                        imgSrc: e.thumbnail
                    }
            })) : "";
        case this._imgTypes.color:
        var r = i.material;
        return r ? r.color : "";
        default:
        return ""
    }
}.bind(this),
n = function(e, t, n) {

    var i = e.getMolding(t);
    if (!i) return 0;
    switch (n) {

        case "thickness":
        return i.thickness;
        case "height":
        return i.height;
        default:
        return 0
    }
},
i = {

    disabled: this.disableMolding
};
return i.baseboardType = t(e, HSCore.Model.MoldingTypeEnum.Baseboard, this._imgTypes.baseboardType), i.baseboardTexture = t(e, HSCore.Model.MoldingTypeEnum.Baseboard, this._imgTypes.baseboardTexture), i.baseboardColor = t(e, HSCore.Model.MoldingTypeEnum.Baseboard, this._imgTypes.color), i.baseboardThickness = n(e, HSCore.Model.MoldingTypeEnum.Baseboard, "thickness"), i.baseboardHeight = n(e, HSCore.Model.MoldingTypeEnum.Baseboard, "height"), i.gypsum = t(e, HSCore.Model.MoldingTypeEnum.Cornice, this._imgTypes.baseboardType), i.corniceTexture = t(e, HSCore.Model.MoldingTypeEnum.Cornice, this._imgTypes.baseboardTexture), i.corniceColor = t(e, HSCore.Model.MoldingTypeEnum.Cornice, this._imgTypes.color), i.corniceThickness = n(e, HSCore.Model.MoldingTypeEnum.Cornice, "thickness"), i.corniceHeight = n(e, HSCore.Model.MoldingTypeEnum.Cornice, "height"), i
}
}, {

key: "updateMoldingEnableStatus",
value: function(e) {

    if (e) {

        var t = e.getMolding(HSCore.Model.MoldingTypeEnum.Baseboard);
        this.baseboardEnabled = t instanceof HSCore.Model.Molding, t = e.getMolding(HSCore.Model.MoldingTypeEnum.Cornice), this.corniceEnabled = t instanceof HSCore.Model.Molding
    }
}
}, {

key: "initPropertyBarItemsV2",
value: function(e) {

    var t = this,
    n = [],
    i = this,
    a = HSApp.App.getApp();
    this.updateMoldingEnableStatus(e);
    var r = this.getMoldingParam(e);
    if (r.disabled) return [];
    n.push({

        id: "style-setting-first-level",
        label: ResourceManager.getString("plugin_propertybar_style_setting"),
        type: HSFPConstants.PropertyBarType.FirstLevelNode,
        items: [],
        order: 20,
        className: "style-setting-first-level"
    });
var o = {

    id: "enableMoldingBaseboard",
    parentId: "style-setting-first-level",
    label: ResourceManager.getString("plugin_walldecoration_molding_baseboard_title"),
    type: HSFPConstants.PropertyBarType.SecondLevelNode,
    order: 10,
    status: i.baseboardEnabled,
    onStatusChange: function(e) {

        var t = HSCore.Model.MoldingTypeEnum.Baseboard;
        i._handler.onAddMolding(e, t), i.baseboardEnabled = e, HSApp.App.getApp().signalPropertyBarRefresh.dispatch()
    },
items: []
};
if (n.push(o), this.baseboardEnabled) {

    var s = e.getMolding(HSCore.Model.MoldingTypeEnum.Baseboard),
    l = s  &&  s.metadata,
    u = {

        id: "baseboardStyle",
        parentId: "enableMoldingBaseboard",
        label: ResourceManager.getString("plugin_customizedcabinet_style"),
        type: HSFPConstants.PropertyBarType.ThirdLevelNode,
        order: 10,
        items: [{

                id: "baseboardStyleImageButton",
                type: HSFPConstants.PropertyBarType.ImageButton,
                order: 10,
                data: {

                    src: r.baseboardType,
                    meta: l,
                    onClick: function(e) {

                        this._handler.onBaseboardTypeHandler(), a.userTrackLogger.push("replaceColumnBaseboardType", {

                            description: "替换柱子踢脚线样式",
                            group: HSFPConstants.LogGroupTypes.CatalogOperation
                        })
                }.bind(this)
        }
}]
};
n.push(u);
var c = s  &&  s.material  &&  s.material.metadata,
d = {

    id: "baseboardMaterial",
    parentId: "enableMoldingBaseboard",
    label: ResourceManager.getString("plugin_right_propertybar_curtain_material"),
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    order: 20,
    items: [{

            id: "baseboardMaterialButton",
            type: HSFPConstants.PropertyBarType.ImageButton,
            order: 10,
            data: {

                asyncParam: r.baseboardTexture,
                color: r.baseboardColor,
                meta: c,
                onClick: function(e) {

                    this._handler.onBaseboardTextureHandler(), a.userTrackLogger.push("replaceColumnBaseboardTexture", {

                        description: "替换柱子踢脚线材质",
                        group: HSFPConstants.LogGroupTypes.CatalogOperation
                    })
            }.bind(this)
    }
}]
};
n.push(d);
var p = {

    id: "baseboardSize",
    parentId: "enableMoldingBaseboard",
    label: ResourceManager.getString("plugin_propertybar_size"),
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    order: 30,
    items: [{

            id: "baseboardHeightInput",
            type: HSFPConstants.PropertyBarType.LengthInput,
            order: 10,
            data: {

                label: ResourceManager.getString("plugin_right_propertybar_walldecoration_molding_height"),
                options: {

                    showTunningButtons: !1,
                    rules: {

                        range: {

                            min: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MIN_HEIGHT,
                            max: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MAX_HEIGHT
                        },
                    positiveOnly: !0
                },
            includeUnit: !0
        },
    value: r.baseboardHeight,
    onValueChange: function(e) {

        t._handler.onMoldingSizeHandler({

            height: e.detail.value
        }, HSCore.Model.MoldingTypeEnum.Baseboard)
}
}
}, {

id: "baseboardWidthInput",
type: HSFPConstants.PropertyBarType.LengthInput,
order: 20,
data: {

    label: ResourceManager.getString("plugin_right_propertybar_walldecoration_molding_width"),
    labelPosition: "left",
    options: {

        showTunningButtons: !1,
        rules: {

            range: {

                min: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MIN_HEIGHT,
                max: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MAX_HEIGHT
            },
        positiveOnly: !0
    },
includeUnit: !0
},
value: r.baseboardThickness,
onValueChange: function(e) {

    t._handler.onMoldingSizeHandler({

        thickness: e.detail.value
    }, HSCore.Model.MoldingTypeEnum.Baseboard)
}
}
}]
};
n.push(p)
}
var f = {

    id: "enableMoldingCornice",
    parentId: "style-setting-first-level",
    label: ResourceManager.getString("plugin_walldecoration_molding_gypsum_title"),
    type: HSFPConstants.PropertyBarType.SecondLevelNode,
    order: 10,
    status: this.corniceEnabled,
    onStatusChange: function(e) {

        t._handler.onAddMolding(e, HSCore.Model.MoldingTypeEnum.Cornice), t.corniceEnabled = e, HSApp.App.getApp().signalPropertyBarRefresh.dispatch()
    },
items: []
};
if (n.push(f), this.corniceEnabled) {

    var h = e.getMolding(HSCore.Model.MoldingTypeEnum.Cornice),
    g = h  &&  h.metadata,
    y = {

        id: "corniceStyle",
        parentId: "enableMoldingCornice",
        label: ResourceManager.getString("plugin_customizedcabinet_style"),
        type: HSFPConstants.PropertyBarType.ThirdLevelNode,
        order: 10,
        items: [{

                id: "corniceStyleImageButton",
                type: HSFPConstants.PropertyBarType.ImageButton,
                order: 10,
                data: {

                    src: r.gypsum,
                    meta: g,
                    onClick: function(e) {

                        this._handler.onCorniceTypeHandler(), a.userTrackLogger.push("replaceColumnCorniceType", {

                            description: "替换柱子石膏线样式",
                            group: HSFPConstants.LogGroupTypes.CatalogOperation
                        })
                }.bind(this)
        }
}]
};
n.push(y);
var v = h  &&  h.material  &&  h.material.metadata,
m = {

    id: "corniceMaterial",
    parentId: "enableMoldingCornice",
    label: ResourceManager.getString("plugin_right_propertybar_curtain_material"),
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    order: 20,
    items: [{

            id: "corniceMaterialButton",
            type: HSFPConstants.PropertyBarType.ImageButton,
            order: 10,
            data: {

                asyncParam: r.corniceTexture,
                color: r.corniceColor,
                meta: v,
                onClick: function(e) {

                    this._handler.onCorniceTextureHandler(), a.userTrackLogger.push("replaceColumnCorniceTexture", {

                        description: "替换柱子石膏线材质",
                        group: HSFPConstants.LogGroupTypes.CatalogOperation
                    })
            }.bind(this)
    }
}]
};
n.push(m);
var S = {

    id: "corniceSize",
    parentId: "enableMoldingCornice",
    label: ResourceManager.getString("plugin_propertybar_size"),
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    order: 30,
    items: [{

            id: "corniceHeightInput",
            type: HSFPConstants.PropertyBarType.LengthInput,
            order: 10,
            data: {

                label: ResourceManager.getString("plugin_right_propertybar_walldecoration_molding_height"),
                options: {

                    showTunningButtons: !1,
                    rules: {

                        range: {

                            min: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MIN_HEIGHT,
                            max: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MAX_HEIGHT
                        },
                    positiveOnly: !0
                },
            includeUnit: !0
        },
    value: r.corniceHeight,
    onValueChange: function(e) {

        t._handler.onMoldingSizeHandler({

            height: e.detail.value
        }, HSCore.Model.MoldingTypeEnum.Cornice)
}
}
}, {

id: "corniceWidthInput",
type: HSFPConstants.PropertyBarType.LengthInput,
order: 20,
data: {

    label: ResourceManager.getString("plugin_right_propertybar_walldecoration_molding_width"),
    labelPosition: "left",
    options: {

        showTunningButtons: !1,
        rules: {

            range: {

                min: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MIN_HEIGHT,
                max: HSConstants.Constants.DEFAULT_MOLDING_PARAM.MAX_HEIGHT
            },
        positiveOnly: !0
    },
includeUnit: !0
},
value: r.corniceThickness,
onValueChange: function(e) {

    t._handler.onMoldingSizeHandler({

        thickness: e.detail.value
    }, HSCore.Model.MoldingTypeEnum.Cornice)
}
}
}]
};
n.push(S)
}
return n
}
}, {

key: "initRightMenuItems",
value: function(e) {

    var t = [],
    n = HSApp.App.getApp();
    return n.is3DViewActive()  &&  e instanceof HSCore.Model.Obstacle  &&  t.push({

        id: "replacematerial",
        type: PropertyBarControlTypeEnum.imageButton,
        order: 101,
        src: "replace_material",
        label: ResourceManager.getString("mixpaint_replace_material"),
        onClick: function() {

            n.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedModeling).onUIAddMaterialBtnClk(e)
        }
}), t
}
}])
}()
}
