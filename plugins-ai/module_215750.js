/**
 * Module: module_215750
 * Original ID: 215750
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(420799)),
i = a(n(684190)),
r = a(n(999944)),
l = a(n(11249)),
s = a(n(522039));
t.default = function() {

    return (0, r.default)((function e(t) {

        var n = this;
        (0, i.default)(this, e), this.resetAll = function(e) {

            var t = e.scalingTileSize_x,
            a = e.scalingTileSize_y,
            o = e.rotation,
            i = e.percentOffsetX,
            r = e.percentOffsetY,
            l = HSApp.App.getApp().selectionManager.selected(!1)[0];
            if (!l) return [];
            var s = l.meshName;
            !n.entity.getMaterial(s)  ||  (n.createEditMaterialCmd(), n.cmdMgr.receive({

                msg: "changeUV",
                data: {

                    rotation: o,
                    percentOffsetX: i,
                    percentOffsetY: r,
                    scalingTileSize_x: t,
                    scalingTileSize_y: a
                }
        }), n.endEditMaterialCmd())
}, this.MAX_TIMES = 10, this.contextualToolsPlugin = t.contextualToolsPlugin, this.catalogPlugin = t.catalogPlugin, this._signalHook = new HSCore.Util.SignalHook(this), this.lock = !1, this.buildScaleData = this.buildScaleData.bind(this), this.createEditMaterialCmd = this.createEditMaterialCmd.bind(this), this.RightPropertybarPlugin = t.rightPropertybarPlugin
}), [{

    key: "init",
    value: function(e) {

        this.cmdMgr = HSApp.App.getApp().cmdManager, this.entity = e, this._signalHook.listen(this.RightPropertybarPlugin.signalPopulatePropertyBar, this.onPopulateRightPropertyBarV2)
    }
}, {

key: "onPopulateRightPropertyBarV2",
value: function(e) {

    var t;
    if ("contentmaterialreplace"   == =  HSApp.App.getApp().activeEnvironmentId) {

        var n = HSApp.App.getApp().selectionManager.selected(!1),
        a = this.entity.getMaterial(n[0]  &&  n[0].meshName);
        if (n  &&  n.length) {

            (t = e.data).push.apply(t, [{

                    type: HSFPConstants.PropertyBarType.PropertyBar,
                    label: a  &&  a.name  ||  ResourceManager.getString("plugin_right_propertybar_attribute_bar"),
                    enableDetailsInfo: !0
                }, {

                id: "face-style-setting",
                label: ResourceManager.getString("plugin_propertybar_style_setting"),
                type: HSFPConstants.PropertyBarType.FirstLevelNode,
                items: [],
                order: 20,
                className: "face-style-setting"
            }]);
    var i, r, l = this.initPropertyBarItemsV2(),
    s = this.initPropertyBarSizeCardItemsV2();
    if (s.length)(i = e.data).push.apply(i, (0, o.default)(s));
    if (Array.isArray(l))(r = e.data).push.apply(r, (0, o.default)(l))
}
}
}
}, {

key: "createEditMaterialCmd",
value: function() {

    if (this.cmdMgr.current) {

        if (this.cmdMgr.current.type   == =  HSFPConstants.CommandType.CmdContentMaterialChangeUV) return;
        this.cmdMgr.cancel()
    }
var e = HSApp.App.getApp().selectionManager.selected(!1)[0].meshName;
this.cmd = this.cmdMgr.createCommand(HSFPConstants.CommandType.CmdContentMaterialChangeUV, [this.entity, e]), this.cmd.showGizmo = !1, this.cmdMgr.execute(this.cmd)
}
}, {

key: "endEditMaterialCmd",
value: function() {

    this.cmdMgr.complete(this.cmd)
}
}, {

key: "toggleLock",
value: function() {

    this.lock = !this.lock, HSApp.App.getApp().signalPropertyBarRefresh.dispatch()
}
}, {

key: "buildScaleData",
value: function(e) {

    if (!this.lock) return e;
    var t = HSApp.App.getApp().selectionManager.selected(!1)[0];
    if (!t) return [];
    var n = t.meshName,
    a = this.entity.getMaterial(n),
    o = a.scalingTileSize_x / a.scalingTileSize_y,
    i = e.data,
    r = i.scalingTileSize_x,
    l = i.scalingTileSize_y;
    if (r) {

        var s = r,
        c = r / o;
        c > 10 ? s = (c = 10) * o : c  <=  .1  &&  (s = (c = .1) * o), e.data.scalingTileSize_x = s, e.data.scalingTileSize_y = c
    } else {

    var u = l,
    p = l * o;
    p > 10 ? u = (p = 10) / o : p  <=  .1  &&  (u = (p = .1) / o), e.data.scalingTileSize_x = p, e.data.scalingTileSize_y = u
}
return e
}
}, {

key: "initPropertyBarItemsV2",
value: function() {

    var e = this,
    t = [],
    n = HSApp.App.getApp().selectionManager.selected(!1)[0];
    if (!n) return [];
    var a = n.meshName,
    o = n.entity  &&  n.entity.getMaterial(a),
    i = !o;
    if (o  &&  o.textureURI) {

        var r, l = o.scalingTileSize_x,
        c = o.scalingTileSize_y,
        u = o.rotation,
        p = o.percentOffsetX,
        d = o.percentOffsetY;
        void 0   == =  l  &&  (l = 1), void 0   == =  c  &&  (c = 1), void 0   == =  u  &&  (u = 0), void 0   == =  p  &&  (p = 0), void 0   == =  d  &&  (d = 0);
        var g = {

            id: "materialReplacePositionCard",
            parentId: "face-style-setting",
            disableClose: !1,
            label: ResourceManager.getString("plugin_style_material_replace_card_position"),
            type: HSFPConstants.PropertyBarType.ThirdLevelNode,
            items: [],
            order: 240,
            resetItem: {

                text: ResourceManager.getString("plugin_scalecontent_recover"),
                onResetClick: function() {

                    var t = {

                        rotation: 0,
                        percentOffsetX: 0,
                        percentOffsetY: 0,
                        scalingTileSize_x: l,
                        scalingTileSize_y: c
                    };
                e.resetAll(t)
            }
    }
},
f = [{

        id: "angle",
        parentId: "materialReplacePositionCard",
        type: HSFPConstants.PropertyBarType.SliderInput,
        order: 300,
        uniqueKey: !0,
        data: {

            className: "",
            label: ResourceManager.getString("plugin_right_propertybar_room_angle"),
            options: {

                twoWays: !0,
                rules: {

                    range: {

                        max: 180,
                        min: -180
                    }
            },
        unitType: "°",
        displayDigits: 0,
        readOnly: i
    },
value: o ? o.rotation : 0,
controller: new s.default({

    onValueChangeStart: this.createEditMaterialCmd.bind(this),
    onValueChanged: function(t) {

        e.createEditMaterialCmd(), e.cmdMgr.receive({

            msg: "changeUV",
            data: {

                rotation: t.detail.value
            }
    })
},
onValueChangeEnd: this.endEditMaterialCmd.bind(this)
})
}
}, {

id: "horizontalOffset",
parentId: "materialReplacePositionCard",
type: HSFPConstants.PropertyBarType.SliderInput,
order: 350,
uniqueKey: !0,
data: {

    label: ResourceManager.getString("plugin_style_label_content_horizontal_offset"),
    name: "horizontalOffset",
    className: "",
    options: {

        twoWays: !0,
        rules: {

            range: {

                max: 100,
                min: -100
            }
    },
unitType: "%",
displayDigits: 0,
readOnly: i
},
value: o ? o.percentOffsetX : 0,
unitType: ResourceManager.getString("plugin_contentmaterialreplace_unittype_percent"),
controller: new s.default({

    onValueChangeStart: this.createEditMaterialCmd.bind(this),
    onValueChanged: function(t) {

        e.createEditMaterialCmd(), e.cmdMgr.receive({

            msg: "changeUV",
            data: {

                percentOffsetX: t.detail.value
            }
    })
},
onValueChangeEnd: this.endEditMaterialCmd.bind(this)
})
}
}, {

id: "verticalOffset",
parentId: "materialReplacePositionCard",
type: HSFPConstants.PropertyBarType.SliderInput,
order: 400,
uniqueKey: !0,
data: {

    label: ResourceManager.getString("plugin_style_label_content_vertical_offset"),
    name: "verticalOffset",
    className: "",
    options: {

        twoWays: !0,
        rules: {

            range: {

                max: 100,
                min: -100
            }
    },
unitType: "%",
displayDigits: 0,
readOnly: i
},
unitType: ResourceManager.getString("plugin_contentmaterialreplace_unittype_percent"),
value: o ? o.percentOffsetY : 0,
controller: new s.default({

    onValueChangeStart: this.createEditMaterialCmd.bind(this),
    onValueChanged: function(t) {

        e.createEditMaterialCmd(), e.cmdMgr.receive({

            msg: "changeUV",
            data: {

                percentOffsetY: t.detail.value
            }
    })
},
onValueChangeEnd: this.endEditMaterialCmd.bind(this)
})
}
}];
(r = g.items).push.apply(r, f);
var m = {

    id: "materialReplaceScaleCard",
    parentId: "face-style-setting",
    disableClose: !1,
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    label: ResourceManager.getString("plugin_style_material_replace_card_scale"),
    items: [],
    order: 250,
    resetItem: {

        text: ResourceManager.getString("plugin_scalecontent_recover"),
        onResetClick: function() {

            var t = {

                rotation: u,
                percentOffsetX: p,
                percentOffsetY: d,
                scalingTileSize_x: 1,
                scalingTileSize_y: 1
            };
        e.resetAll(t)
    }
}
},
h = {

    sliderInputOptions: [{

            label: ResourceManager.getString("plugin_style_label_content_horizontal_scale"),
            className: "",
            name: "horizontalScale",
            options: {

                unitType: ResourceManager.getString("plugin_contentmaterialreplace_unittype_times"),
                displayDigits: 1,
                readOnly: i,
                rules: {

                    range: {

                        min: .1,
                        max: 10
                    },
                positiveOnly: !0
            }
    },
value: o ? o.scalingTileSize_x : .1,
scaleStep: .1,
controller: new s.default({

    onValueChangeStart: this.createEditMaterialCmd.bind(this),
    onValueChanged: function(t) {

        e.createEditMaterialCmd();
        var n = {

            msg: "changeUV",
            data: {

                scalingTileSize_x: t.detail.value
            }
    };
n = e.buildScaleData(n), e.cmdMgr.receive(n), HSApp.App.getApp().signalContextualtoolRefresh.dispatch(), HSApp.App.getApp().signalPropertyBarRefresh.dispatch()
},
onValueChangeEnd: this.endEditMaterialCmd.bind(this)
})
}, {

label: ResourceManager.getString("plugin_style_label_content_vertical_scale"),
name: "verticalScale",
className: "",
options: {

    unitType: ResourceManager.getString("plugin_contentmaterialreplace_unittype_times"),
    displayDigits: 1,
    readOnly: i,
    rules: {

        range: {

            min: .1,
            max: 10
        },
    positiveOnly: !0
}
},
value: o ? o.scalingTileSize_y : .1,
scaleStep: .1,
controller: new s.default({

    onValueChangeStart: this.createEditMaterialCmd.bind(this),
    onValueChanged: function(t) {

        e.createEditMaterialCmd();
        var n = {

            msg: "changeUV",
            data: {

                scalingTileSize_y: t.detail.value
            }
    };
n = e.buildScaleData(n), e.cmdMgr.receive(n), HSApp.App.getApp().signalContextualtoolRefresh.dispatch(), HSApp.App.getApp().signalPropertyBarRefresh.dispatch()
},
onValueChangeEnd: this.endEditMaterialCmd.bind(this)
})
}],
proportionalOption: {

    checked: this.lock,
    showTooltip: !0,
    disabled: i,
    onChange: this.toggleLock.bind(this)
}
},
y = {

    id: "contentMaterialEdit",
    parentId: "materialReplaceScaleCard",
    order: 550,
    type: HSFPConstants.PropertyBarType.SliderInputGroup,
    data: h
},
v = {

    type: PropertyBarControlTypeEnum.divider,
    order: 650,
    data: {

        className: "sizecardBottomRow"
    }
};
return m.items.push(y, v), t.push(g), t.push(m), t
}
return []
}
}, {

key: "initPropertyBarSizeCardItemsV2",
value: function() {

    var e = this,
    t = {

        id: "sizecard",
        label: "",
        items: []
    },
n = HSApp.App.getApp().selectionManager.selected(!1)[0];
if (!n) return [];
var a = n.meshName,
o = function() {

    var e = n.entity  &&  n.entity.getMaterial(a);
    return e  ||  ((e = new HSCore.Material.Material).textureURI = l.default), e
},
i = HSApp.App.getApp(),
r = function(t) {

    var o = e.cmdMgr.createCommand(HSFPConstants.CommandType.ContentMaterialReplace, [n.entity, a, t]);
    o  &&  (e.cmdMgr.execute(o), e.cmdMgr.complete(), i.signalContextualtoolRefresh.dispatch({

        forceUpdate: !0
    }), HSApp.App.getApp().signalPropertyBarRefresh.dispatch())
},
s = {

    material: {

        blendRadioOnCheck: function(e) {

            var t = o(),
            n = HSApp.Util.ColorModeUtil.getColorModeCheckBoxValue(e),
            a = t.clone();
            a.colorMode = n, r(a)
        },
    wallpaperOnClick: function() {

        var t = o(),
        n = [{

                categoryType: HSCatalog.CategoryTypeEnum.Filter2D,
                filters: {
                }
        }];
HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID  &&  (n[0].filters[HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID] = HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_VALUE);
var a = {

    query: {

        seekId: t.seekId,
        categoryId: ""
    },
mydata: {

    modelSearchFilter: {

        sceneType: HSApp.Catalog.DataConfig.SceneType.Material
    },
types: HSCatalog.CategoryTypeEnum.SC_Cornice_Material
},
optionFilters: n,
isKeepCategory: !1,
notFilter: !0,
uiControl: {

    type: "pickMaterial"
},
supportEnterpriseCategory: !0,
excludeType: HSCatalog.CategoryTypeEnum.ext_mixpaint_material_exclude,
sceneType: HSApp.Catalog.DataConfig.SceneType.Material
};
e.catalogPlugin.openIndependentPanel(a, "20a3b3c7-e75c-4b34-ba02-aa9c0446d2dd")
},
colorModeOnClick: function() {

    var e = o(),
    t = HSCore.Material.Util.isUseBlendOfMaterial(e) ? HSCore.Material.ColorModeEnum.texture : HSCore.Material.ColorModeEnum.blend,
    n = e.clone();
    n.colorMode = t, r(n)
},
colorOnValueChange: function(e) {

    var t = o(),
    n = HSCore.Material.ColorModeEnum.blend,
    a = t.clone();
    a.colorMode = n, a.blendColor = e, r(a)
}
}
},
c = {

    entity: n.entity,
    material: o(),
    secondNodeId: "face-style-setting-color-con",
    propertyParam: s
},
u = HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getFaceMaterialPropertyBarItems(c),
p = {

    id: "face-style-setting-color-con",
    parentId: "face-style-setting",
    label: ResourceManager.getString("plugin_right_propertybar_material"),
    order: 200,
    type: HSFPConstants.PropertyBarType.SecondLevelNode,
    items: u
};
return t.items.push(p), t.items
}
}])
}()
}
