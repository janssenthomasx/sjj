/**
 * Module: CustomizedMoldingPropertyBarHandler
 * Original ID: 946037
 * Exports: CustomizedMoldingPropertyBarHandler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedMoldingPropertyBarHandler = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(306663)),
l = n(635589),
s = a(n(873185));
t.CustomizedMoldingPropertyBarHandler = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.app = void 0, this.catalogPlugin = void 0, this.cmdMgr = void 0, this.moldingFieldChangeSignal = void 0, this.app = HSApp.App.getApp(), this.catalogPlugin = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog), this.cmdMgr = this.app.cmdManager, this.moldingFieldChangeSignal = new HSCore.Util.Signal(this)
    }), [{

        key: "_willShowIndependentPanel",
        value: function() {

            this.cmdMgr.cancel(), this.catalogPlugin.closeIndependent()
        }
}, {

key: "_onCorniceTextureRotation",
value: function(e, t) {

    var n = t.metadata.parameters[e];
    if (n) {

        var a = s.default.cloneDeep(n);
        if (a.materialData.rotation = n.materialData.rotation ? 0 : 90, t.metadata.parameters[e] = a, t.metadata.parameters.parametricCeilingType   == =  HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.CornerRectCeiling) {

            var o = "flippedMoldingProfileData"   == =  e ? "moldingProfileData" : "flippedMoldingProfileData",
            i = s.default.cloneDeep(t.metadata.parameters[o]);
            i.materialData.rotation = n.materialData.rotation ? 0 : 90, t.metadata.parameters[o] = i
        }
    t.materialManager.setMoldingMaterialDirty(e), this.cmdMgr.receive("rotatetexture", {

        rotateAngle: a.materialData.rotation
    })
}
}
}, {

key: "replaceCustomizedMoldingTexture",
value: function(e, t) {

    if (e  &&  e instanceof HSCore.Model.CustomizedModel  &&  t) {

        this._willShowIndependentPanel();
        HSCore.Model.MoldingTypeEnum.Baseboard;
        var n = t  &&  t.includes("manualAddMolding"),
        a = e.contentType.isTypeOf(l.HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  &&  !n,
        o = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedFeatureModel).getParametricCeilingPresets().getProfileTypeByMoldingId(e, t).profileType;
        if (a) {

            var i = this.cmdMgr.createCommand("hsw.cmd.customizemodel.CmdChangeSmartMoldingTexture", [e, o]);
            this.cmdMgr.execute(i)
        } else {

        var r = this.cmdMgr.createCommand("hsw.cmd.customizemodel.CmdChangeMoldingTexture", [e, t]);
        this.cmdMgr.execute(r)
    }
}
}
}, {

key: "replaceCustomizedMoldingType",
value: function(e, t) {

    if (e  &&  e instanceof HSCore.Model.CustomizedModel  &&  t) {

        var n = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.ViewSwitch);
        n  &&  n.showAutoSwitchTip(!0), this.app.switchTo3DView(), this._willShowIndependentPanel();
        var a = HSCore.Model.MoldingTypeEnum.Cornice,
        o = t  &&  t.includes("manualAddMolding"),
        i = e.contentType.isTypeOf(l.HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  &&  !o,
        r = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedFeatureModel).getParametricCeilingPresets().getProfileTypeByMoldingId(e, t).profileType;
        if (i  &&  r) {

            var s = this.cmdMgr.createCommand("hsw.cmd.customizemodel.CmdChangeSmartMoldingType", [e, a, r, !0]);
            this.cmdMgr.execute(s)
        } else if (!i) {

        var c = this.cmdMgr.createCommand("hsw.cmd.customizemodel.CmdChangeMoldingType", [e, a, t]);
        this.cmdMgr.execute(c)
    }
}
}
}, {

key: "getCustomizedMoldingItems",
value: function(e, t) {

    var n = this;
    if (!e) return [];
    var a = e.getMoldingEntityById(t).getParameters();
    if (!a  ||  -1  ! ==   a.error) return [];
    var o = function(e) {

        var t = e.metadata.parameters  &&  e.metadata.parameters.parametricCeilingType;
        return t   == =  HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.PlaneCeiling  ||  t   == =  HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.DropDownCeiling  ||  t   == =  HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.CornerRectCeiling
    },
i = this,
c = [],
u = {

    min: .001,
    max: .24
},
p = a.profileData,
d = a.materialData,
g = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedFeatureModel).getParametricCeilingPresets(),
f = g.getProfileTypeByMoldingId(e, t).profileType,
m = t  &&  t.includes("manualAddMolding"),
h = e.contentType.isTypeOf(l.HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  &&  !m;
if (g.convertContentType(p), !f  &&  h  ||  !p  ||  !d) return [];
var y, v = p.profileSizeY > p.profileSizeX,
C = {

    flipHorizontal: p.flipHorizontal  ||  !1,
    flipNormal: a.flipNormal  ||  !1,
    flip: a.flip  ||  !1,
    profileWidth: p.profileWidth,
    profileHeight: p.profileHeight,
    profileThumbnail: p.thumbnail,
    profile: p.profileHigh  ||  p.profile,
    profileSizeX: p.profileSizeX,
    profileSizeY: p.profileSizeY,
    offsetX: 10 * p.offsetX  ||  0,
    offsetY: 10 * -p.offsetY  ||  0,
    profileData: p
};
return h  &&  !o(e)  &&  (C.offsetX = 10 * p.offsetY  ||  0, C.offsetY = 10 * -p.offsetX  ||  0), c.push({

    id: "customized-content-style-setting",
    label: ResourceManager.getString("plugin_propertybar_style_setting"),
    type: HSFPConstants.PropertyBarType.FirstLevelNode,
    items: [],
    order: 20
}), c.push({

id: "customized-content-base-property-size",
parentId: "content-base-property",
label: ResourceManager.getString("plugin_propertybar_size_setting"),
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
items: [],
order: 1
}), c.push({

id: "customized-content-base-property-size-width",
parentId: "customized-content-base-property-size",
type: HSFPConstants.PropertyBarType.SliderInput,
order: 10,
data: {

    label: ResourceManager.getString("plugin_walldecoration_molding_width_title"),
    options: {

        rules: {

            range: u,
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: h ? o(e) ? p.profileHeight : p.profileWidth : v ? p.profileHeight : p.profileWidth,
onValueChangeStart: function(n) {

    var a = i.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedMolding, [e, t]);
    i.cmdMgr.execute(a), i.cmdMgr.receive("ceilingchangebegin")
},
onValueChange: function(t) {

    var n = t.detail.value;
    if (h) {

        var a = s.default.cloneDeep(e.metadata.parameters),
        r = a[f];
        o(e) ? r  &&  (r.profileSizeY = n) : r  &&  (r.profileSizeX = n), e.metadata.parameters = a, o(e) ? i.cmdMgr.receive("ceilingchanging", {

            profileHeight: n
        }) : i.cmdMgr.receive("ceilingchanging", {

        profileWidth: n
    })
} else v ? i.cmdMgr.receive("ceilingchanging", {

profileHeight: n
}) : i.cmdMgr.receive("ceilingchanging", {

profileWidth: n
})
},
onValueChangeEnd: function(t) {

    var n = t.detail.value;
    if (h) {

        var a = s.default.cloneDeep(e.metadata.parameters),
        r = a[f];
        o(e) ? r  &&  (r.profileSizeY = n) : r  &&  (r.profileSizeX = n), e.metadata.parameters = a, o(e) ? i.cmdMgr.receive("ceilingchangeend", {

            profileHeight: n
        }) : i.cmdMgr.receive("ceilingchangeend", {

        profileWidth: n
    })
} else v ? i.cmdMgr.receive("ceilingchangeend", {

profileHeight: n
}) : i.cmdMgr.receive("ceilingchangeend", {

profileWidth: n
});
i.cmdMgr.complete()
}
}
}), c.push({

id: "customized-content-base-property-size-height",
parentId: "customized-content-base-property-size",
type: HSFPConstants.PropertyBarType.SliderInput,
order: 20,
data: {

    label: ResourceManager.getString("plugin_walldecoration_molding_height_title"),
    options: {

        rules: {

            range: u,
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: h ? o(e) ? p.profileWidth : p.profileHeight : v ? p.profileWidth : p.profileHeight,
onValueChangeStart: function(n) {

    var a = i.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedMolding, [e, t]);
    i.cmdMgr.execute(a), i.cmdMgr.receive("ceilingchangebegin")
},
onValueChange: function(t) {

    var n = t.detail.value;
    if (h) {

        var a = s.default.cloneDeep(e.metadata.parameters),
        r = a[f];
        o(e) ? r  &&  (r.profileSizeX = n) : r  &&  (r.profileSizeY = n), e.metadata.parameters = a, o(e) ? i.cmdMgr.receive("ceilingchanging", {

            profileWidth: n
        }) : i.cmdMgr.receive("ceilingchanging", {

        profileHeight: n
    })
} else v ? i.cmdMgr.receive("ceilingchanging", {

profileWidth: n
}) : i.cmdMgr.receive("ceilingchanging", {

profileHeight: n
})
},
onValueChangeEnd: function(t) {

    var n = t.detail.value;
    if (h) {

        var a = s.default.cloneDeep(e.metadata.parameters),
        r = a[f];
        o(e) ? r  &&  (r.profileSizeX = n) : r  &&  (r.profileSizeY = n), e.metadata.parameters = a, o(e) ? i.cmdMgr.receive("ceilingchangeend", {

            profileWidth: n
        }) : i.cmdMgr.receive("ceilingchangeend", {

        profileHeight: n
    })
} else v ? i.cmdMgr.receive("ceilingchangeend", {

profileWidth: n
}) : i.cmdMgr.receive("ceilingchangeend", {

profileHeight: n
});
i.cmdMgr.complete()
}
}
}), t  &&  m  &&  (c.push({

id: "customized-content-base-property-position",
parentId: "content-base-property",
label: ResourceManager.getString("plugin_propertybar_position_setting"),
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
items: [],
order: 2
}), c.push({

id: "customized-content-base-property-position-flip-verticle",
parentId: "customized-content-base-property-position",
type: HSFPConstants.PropertyBarType.CheckBlock,
order: 30,
data: {

    label: ResourceManager.getString("plugin_customizedModeling_molding_flip"),
    blocks: [{

            icon: "hs_toolbar_shangxiafanzhuan",
            checked: h  &&  !o(e)  &&  C.flipHorizontal  ||  (!h  ||  o(e))  &&  C.flipNormal
        }],
onChange: function(n, a) {

    var r = i.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedMolding, [e, t]);
    i.cmdMgr.execute(r), h  &&  !o(e) ? i.cmdMgr.receive("flipHorizontal", {

        flipHorizontal: a
    }) : i.cmdMgr.receive("flipNormal", {

    flipNormal: a
}), i.cmdMgr.complete()
}
}
}, {

id: "customized-content-base-property-position-flip-horizontal",
parentId: "customized-content-base-property-position",
type: HSFPConstants.PropertyBarType.CheckBlock,
order: 40,
data: {

    label: ResourceManager.getString("plugin_customizedModeling_molding_flipNormal"),
    blocks: [{

            icon: "hs_shuxingmianban_shuipingfanzhuan",
            checked: h  &&  !o(e)  &&  C.flipNormal  ||  (!h  ||  o(e))  &&  C.flipHorizontal
        }],
onChange: function(n, a) {

    var r = i.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedMolding, [e, t]);
    i.cmdMgr.execute(r), h  &&  !o(e) ? i.cmdMgr.receive("flipNormal", {

        flipNormal: a
    }) : i.cmdMgr.receive("flipHorizontal", {

    flipHorizontal: a
}), i.cmdMgr.complete()
}
}
}, {

id: "customized-content-base-property-position-flip-axial",
parentId: "customized-content-base-property-position",
type: HSFPConstants.PropertyBarType.CheckBlock,
order: 50,
data: {

    label: ResourceManager.getString("plugin_customizedModeling_molding_flipAxial"),
    blocks: [{

            icon: "hs_shuxingmianban_zhouneifanzhuan",
            checked: C.flip
        }],
onChange: function(a, o) {

    var i = n.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedMolding, [e, t]);
    n.cmdMgr.execute(i), n.cmdMgr.receive("flip", {

        flip: o
    }), n.cmdMgr.complete()
}
}
}, {

id: "customized-content-base-property-position-offsetX",
parentId: "customized-content-base-property-position",
type: HSFPConstants.PropertyBarType.SliderInput,
order: 60,
data: {

    label: ResourceManager.getString("plugin_style_label_content_horizontal_offset"),
    value: (C.offsetX  ||  0) / 1e3,
    options: {

        rules: {

            range: {

                max: .4,
                min: -.4
            }
    },
includeUnit: !0,
readOnly: !1
},
twoWays: !0,
onValueChangeStart: function() {

    var n = i.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedMolding, [e, t]);
    i.cmdMgr.execute(n), i.cmdMgr.receive("ceilingchangebegin")
},
onValueChange: function(t) {

    var n = 100 * t.detail.value;
    if (i.moldingFieldChangeSignal.dispatch({

        offsetX: 10 * n
    }), h) {

    var a = s.default.cloneDeep(e.metadata.parameters),
    r = a[f];
    r  &&  (o ? r.offsetX = n : r.offsetY = n), e.metadata.parameters = a, i.cmdMgr.receive("ceilingchanging", {

        offsetX: n
    })
} else i.cmdMgr.receive("ceilingchanging", {

offsetX: n
})
},
onValueChangeEnd: function(t) {

    var n = 100 * t.detail.value;
    if (h) {

        var a = s.default.cloneDeep(e.metadata.parameters),
        r = a[f];
        r  &&  (o ? r.offsetX = n : r.offsetY = n), e.metadata.parameters = a, i.cmdMgr.receive("ceilingchangeend")
    } else i.cmdMgr.receive("ceilingchangeend");
i.cmdMgr.complete()
}
}
}, {

id: "customized-content-base-property-position-offsetY",
parentId: "customized-content-base-property-position",
type: HSFPConstants.PropertyBarType.SliderInput,
order: 70,
data: {

    label: ResourceManager.getString("plugin_style_label_content_vertical_offset"),
    value: -(C.offsetY  ||  0) / 1e3,
    options: {

        rules: {

            range: {

                max: .4,
                min: -.4
            }
    },
includeUnit: !0,
readOnly: !1
},
twoWays: !0,
onValueChangeStart: function() {

    var n = i.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedMolding, [e, t]);
    i.cmdMgr.execute(n), i.cmdMgr.receive("ceilingchangebegin")
},
onValueChange: function(t) {

    var n = 100 * t.detail.value;
    if (i.moldingFieldChangeSignal.dispatch({

        offsetY: 10 * n
    }), h) {

    var a = s.default.cloneDeep(e.metadata.parameters),
    r = a[f];
    r  &&  (o ? r.offsetY = n : r.offsetX = n), e.metadata.parameters = a, i.cmdMgr.receive("ceilingchanging", {

        offsetY: n
    })
} else i.cmdMgr.receive("ceilingchanging", {

offsetY: n
})
},
onValueChangeEnd: function(t) {

    var n = 100 * t.detail.value;
    if (h) {

        var a = s.default.cloneDeep(e.metadata.parameters),
        r = a[f];
        r  &&  (o ? r.offsetY = n : r.offsetX = n), e.metadata.parameters = a, i.cmdMgr.receive("ceilingchangeend")
    } else i.cmdMgr.receive("ceilingchangeend");
i.cmdMgr.complete()
}
}
}, {

id: "customized-content-base-property-position-panle",
parentId: "customized-content-base-property-position",
order: 80,
getRenderItem: function() {

    var n = Math.random().toString();
    return React.createElement("div", {

        className: "rightpropertybar-line-position-panel"
    }, React.createElement(r.default, {

    key: n,
    entity: e,
    isSmartMolding: h,
    isXYFlip: o(e),
    moldingId: t,
    ceilingProfileType: f,
    data: C,
    moldingFieldChangeSignal: i.moldingFieldChangeSignal,
    needReverse: v
}))
}
})), c.push({

id: "customized-content-base-style",
parentId: "customized-content-style-setting",
label: ResourceManager.getString("plugin_propertybar_base_style"),
type: HSFPConstants.PropertyBarType.SecondLevelNode,
items: [],
order: 1
}), c.push({

id: "customized-content-style-setting-line",
parentId: "customized-content-base-style",
label: m  ||  !h ? ResourceManager.getString("plugin_right_propertybar_line") : ResourceManager.getString("plugin_right_propertybar_molding"),
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
items: [{

        id: "customized-content-style-setting-line-imageButton",
        parentId: "customized-content-style-setting-line",
        type: HSFPConstants.PropertyBarType.ImageButton,
        data: {

            src: p.thumbnail,
            meta: p,
            onClick: function() {

                HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Propertybar, "replace_molding_event", {

                    IF_env: i.app.activeEnvironmentId
                }), i.replaceCustomizedMoldingType(e, t)
        }
}
}],
order: 1
}), c.push({

id: "customized-content-style-setting-material",
parentId: "customized-content-base-style",
label: ResourceManager.getString("plugin_customizedcabinet_material"),
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
items: [{

        id: "customized-content-style-setting-material-imageButton",
        parentId: "customized-content-style-setting-material",
        type: HSFPConstants.PropertyBarType.ImageButton,
        data: {

            asyncParam: (y = d.seekId, n.app.catalogManager.getProductBySeekId(y).then((function(e) {

                return {

                    imgSrc: e.thumbnail
                }
        }))),
    color: d.color,
    seekId: d.seekId,
    onClick: function() {

        i.replaceCustomizedMoldingTexture(e, t)
    },
disableIcon: !1,
icon: "hs_shuxingmianban_xuanzhuan45",
onIconClick: function() {

    var n = i.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedMolding, [e, t]);
    i.cmdMgr.execute(n), h ? i._onCorniceTextureRotation(f, e) : i.cmdMgr.receive("rotatetexture", {

        rotateAngle: 45
    }), i.cmdMgr.complete()
}
}
}],
order: 2
}), c
}
}])
}()
}
