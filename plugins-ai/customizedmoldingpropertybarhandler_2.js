/**
 * Module: CustomizedMoldingPropertyBarHandler
 * Original ID: 161567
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
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(46105)),
u = a(n(88013)),
p = a(n(72029)),
d = a(n(274896)),
g = a(n(998232)),
f = a(n(563741)),
m = a(n(885485)),
h = a(n(473318)),
y = a(n(583534)),
v = a(n(740484)),
C = a(n(548990)),
S = a(n(864601)),
b = a(n(588715));

function M(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, P() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.CustomizedMoldingPropertyBarHandler = function(e) {

    return function(e) {

        function t() {

            var e;
            return (0, o.default)(this, t),
            (e = M(this, t)).app = HSApp.App.getApp(),
            e.catalogPlugin = e.app.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog),
            e.cmdMgr = e.app.cmdManager,
            e.moldingFieldChangeSignal = new HSCore.Util.Signal(e),
            e
        }
    return (0, s.default)(t, e),
    (0, i.default)(t, [{

            key: "_willShowIndependentPanel",
            value: function() {

                this.cmdMgr.cancel(), this.catalogPlugin.closeIndependent()
            }
    }, {

    key: "_onCorniceTextureRotation",
    value: function(e, t) {

        var n = t.metadata.parameters[e];
        if (n) {

            var a = _.cloneDeep(n);
            if (a.materialData.rotation = n.materialData.rotation ? 0 : 90, t.metadata.parameters[e] = a, t.metadata.parameters.parametricCeilingType   == =  HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.CornerRectCeiling) {

                var o = "flippedMoldingProfileData"   == =  e ? "moldingProfileData" : "flippedMoldingProfileData",
                i = _.cloneDeep(t.metadata.parameters[o]);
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
        a = e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  &&  !n,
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
        i = e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  &&  !o,
        r = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedFeatureModel).getParametricCeilingPresets().getProfileTypeByMoldingId(e, t).profileType;
        if (i  &&  r) {

            var l = this.cmdMgr.createCommand("hsw.cmd.customizemodel.CmdChangeSmartMoldingType", [e, a, r, !0]);
            this.cmdMgr.execute(l)
        } else if (!i) {

        var s = this.cmdMgr.createCommand("hsw.cmd.customizemodel.CmdChangeMoldingType", [e, a, t]);
        this.cmdMgr.execute(s)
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
r = [],
l = {

    min: .001,
    max: .24
},
s = a.profileData,
M = a.materialData,
P = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedFeatureModel).getParametricCeilingPresets(),
x = P.getProfileTypeByMoldingId(e, t).profileType,
w = t  &&  t.includes("manualAddMolding"),
T = e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  &&  !w;
if (P.convertContentType(s), !x  &&  T  ||  !s  ||  !M) return [];
var H, k = s.profileSizeY > s.profileSizeX,
E = {

    flipHorizontal: s.flipHorizontal  ||  !1,
    flipNormal: a.flipNormal  ||  !1,
    flip: a.flip  ||  !1,
    profileWidth: s.profileWidth,
    profileHeight: s.profileHeight,
    profileThumbnail: s.thumbnail,
    profile: s.profileHigh  ||  s.profile,
    profileSizeX: s.profileSizeX,
    profileSizeY: s.profileSizeY,
    offsetX: 10 * s.offsetX  ||  0,
    offsetY: 10 * -s.offsetY  ||  0,
    profileData: s
};
return T  &&  !o(e)  &&  (E.offsetX = 10 * s.offsetY  ||  0, E.offsetY = 10 * -s.offsetX  ||  0), r.push({

    id: "moldingTypeButton",
    type: PropertyBarControlTypeEnum.imageButton,
    order: 200,
    hasPopup: !0,
    data: {

        src: s.thumbnail,
        disabled: !1,
        tooltip: w  ||  !T ? ResourceManager.getString("plugin_right_propertybar_line") : ResourceManager.getString("plugin_right_propertybar_molding"),
        className: "moldingTypeButton",
        meta: s,
        onclick: function() {

            HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Propertybar, "replace_molding_event", {

                IF_env: i.app.activeEnvironmentId
            }), i.replaceCustomizedMoldingType(e, t)
    }
}
}, {

type: PropertyBarControlTypeEnum.divider,
order: 210,
data: {

    className: "moldingBase_firstRowHdivider"
}
}, {

id: "moldingMaterialButton",
type: PropertyBarControlTypeEnum.imageButton,
order: 220,
data: {

    asyncParam: (H = M.seekId, n.app.catalogManager.getProductBySeekId(H).then((function(e) {

        return {

            imgSrc: e.thumbnail
        }
}))),
tooltip: ResourceManager.getString("plugin_customizedcabinet_material"),
color: M.color,
seekId: M.seekId,
onclick: function() {

    i.replaceCustomizedMoldingTexture(e, t)
}
}
}, {

id: "rotateBtn",
type: PropertyBarControlTypeEnum.imgbtn,
order: 230,
data: {

    onclick: function() {

        var n = i.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedMolding, [e, t]);
        i.cmdMgr.execute(n), T ? i._onCorniceTextureRotation(x, e) : i.cmdMgr.receive("rotatetexture", {

            rotateAngle: 90
        }), i.cmdMgr.complete()
},
icon: "plugin/walldecoration/res/img/style_rotation.svg",
className: "rotateBtn"
}
}, {

type: PropertyBarControlTypeEnum.divider,
order: 240,
data: {

    className: "moldingBase_secondRowHdivider"
}
}, {

id: "widthSliderInput",
type: PropertyBarControlTypeEnum.sliderInput,
uniqueKey: !0,
order: 250,
data: {

    label: ResourceManager.getString("plugin_walldecoration_molding_width_title"),
    name: "widthSliderInput",
    options: {

        rules: {

            range: l,
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: T ? o(e) ? s.profileHeight : s.profileWidth : k ? s.profileHeight : s.profileWidth,
onValueChangeStart: function(n) {

    var a = i.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedMolding, [e, t]);
    i.cmdMgr.execute(a), i.cmdMgr.receive("ceilingchangebegin")
},
onValueChange: function(t) {

    var n = t.detail.value;
    if (T) {

        var a = _.cloneDeep(e.metadata.parameters),
        r = a[x];
        o(e) ? r  &&  (r.profileSizeY = n) : r  &&  (r.profileSizeX = n), e.metadata.parameters = a, o(e) ? i.cmdMgr.receive("ceilingchanging", {

            profileHeight: n
        }) : i.cmdMgr.receive("ceilingchanging", {

        profileWidth: n
    })
} else k ? i.cmdMgr.receive("ceilingchanging", {

profileHeight: n
}) : i.cmdMgr.receive("ceilingchanging", {

profileWidth: n
})
},
onValueChangeEnd: function(t) {

    var n = t.detail.value;
    if (T) {

        var a = _.cloneDeep(e.metadata.parameters),
        r = a[x];
        o(e) ? r  &&  (r.profileSizeY = n) : r  &&  (r.profileSizeX = n), e.metadata.parameters = a, o(e) ? i.cmdMgr.receive("ceilingchangeend", {

            profileHeight: n
        }) : i.cmdMgr.receive("ceilingchangeend", {

        profileWidth: n
    })
} else k ? i.cmdMgr.receive("ceilingchangeend", {

profileHeight: n
}) : i.cmdMgr.receive("ceilingchangeend", {

profileWidth: n
});
i.cmdMgr.complete()
}
}
}, {

id: "HeightSliderInput",
type: PropertyBarControlTypeEnum.sliderInput,
uniqueKey: !0,
order: 260,
data: {

    label: ResourceManager.getString("plugin_walldecoration_molding_height_title"),
    name: "HeightSliderInput",
    options: {

        rules: {

            range: l,
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: T ? o(e) ? s.profileWidth : s.profileHeight : k ? s.profileWidth : s.profileHeight,
onValueChangeStart: function(n) {

    var a = i.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedMolding, [e, t]);
    i.cmdMgr.execute(a), i.cmdMgr.receive("ceilingchangebegin")
},
onValueChange: function(t) {

    var n = t.detail.value;
    if (T) {

        var a = _.cloneDeep(e.metadata.parameters),
        r = a[x];
        o(e) ? r  &&  (r.profileSizeX = n) : r  &&  (r.profileSizeY = n), e.metadata.parameters = a, o(e) ? i.cmdMgr.receive("ceilingchanging", {

            profileWidth: n
        }) : i.cmdMgr.receive("ceilingchanging", {

        profileHeight: n
    })
} else k ? i.cmdMgr.receive("ceilingchanging", {

profileWidth: n
}) : i.cmdMgr.receive("ceilingchanging", {

profileHeight: n
})
},
onValueChangeEnd: function(t) {

    var n = t.detail.value;
    if (T) {

        var a = _.cloneDeep(e.metadata.parameters),
        r = a[x];
        o(e) ? r  &&  (r.profileSizeX = n) : r  &&  (r.profileSizeY = n), e.metadata.parameters = a, o(e) ? i.cmdMgr.receive("ceilingchangeend", {

            profileWidth: n
        }) : i.cmdMgr.receive("ceilingchangeend", {

        profileHeight: n
    })
} else k ? i.cmdMgr.receive("ceilingchangeend", {

profileWidth: n
}) : i.cmdMgr.receive("ceilingchangeend", {

profileHeight: n
});
i.cmdMgr.complete()
}
}
}), t  &&  w  &&  (r = r.concat([{

    id: "moldingFlip",
    type: PropertyBarControlTypeEnum.radioButton,
    order: 270,
    data: {

        className: "customized-molding-flip",
        label: ResourceManager.getString("plugin_customizedModeling_molding_flip"),
        btns: [{

                src: [f.default, m.default]
            }, {

            src: [h.default, y.default]
        }],
onchange: function(n) {

    var a = i.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedMolding, [e, t]);
    i.cmdMgr.execute(a), T  &&  !o(e) ? i.cmdMgr.receive("flipHorizontal", {

        flipHorizontal: 1   == =  n
    }) : i.cmdMgr.receive("flipNormal", {

    flipNormal: 1   == =  n
}), i.cmdMgr.complete()
},
selectedIndex: T  &&  !o(e) ? E.flipHorizontal ? 1 : 0 : E.flipNormal ? 1 : 0
}
}, {

id: "moldingFlipNormal",
type: PropertyBarControlTypeEnum.radioButton,
order: 280,
data: {

    className: "customized-molding-flip",
    label: ResourceManager.getString("plugin_customizedModeling_molding_flipNormal"),
    btns: [{

            src: [u.default, p.default]
        }, {

        src: [d.default, g.default]
    }],
onchange: function(n) {

    var a = i.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedMolding, [e, t]);
    i.cmdMgr.execute(a), T  &&  !o(e) ? i.cmdMgr.receive("flipNormal", {

        flipNormal: 1   == =  n
    }) : i.cmdMgr.receive("flipHorizontal", {

    flipHorizontal: 1   == =  n
}), i.cmdMgr.complete()
},
selectedIndex: T  &&  !o(e) ? E.flipNormal ? 1 : 0 : E.flipHorizontal ? 1 : 0
}
}, {

id: "moldingFlipAxial",
type: PropertyBarControlTypeEnum.radioButton,
order: 290,
data: {

    className: "customized-molding-flip",
    label: ResourceManager.getString("plugin_customizedModeling_molding_flipAxial"),
    btns: [{

            src: [v.default, C.default]
        }, {

        src: [S.default, b.default]
    }],
onchange: function(a) {

    var o = n.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedMolding, [e, t]);
    n.cmdMgr.execute(o), n.cmdMgr.receive("flip", {

        flip: 1   == =  a
    }), n.cmdMgr.complete()
},
selectedIndex: E.flip ? 1 : 0
}
}, {

id: "moldingOffsetX",
type: PropertyBarControlTypeEnum.doubleSliderInput,
order: 300,
uniqueKey: !0,
data: {

    label: ResourceManager.getString("plugin_style_label_content_horizontal_offset"),
    name: "horizontalOffsetSliderInput",
    value: (E.offsetX  ||  0) / 1e3,
    options: {

        rules: {

            range: {

                max: .4,
                min: -.4
            },
        positiveOnly: !0
    },
includeUnit: !0,
readOnly: !1
},
onValueChangeStart: function() {

    var n = i.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedMolding, [e, t]);
    i.cmdMgr.execute(n), i.cmdMgr.receive("ceilingchangebegin")
},
onValueChange: function(t) {

    var n = 100 * t;
    if (i.moldingFieldChangeSignal.dispatch({

        offsetX: 10 * n
    }), T) {

    var a = _.cloneDeep(e.metadata.parameters),
    r = a[x];
    r  &&  (o ? r.offsetX = n : r.offsetY = n), e.metadata.parameters = a, i.cmdMgr.receive("ceilingchanging", {

        offsetX: n
    })
} else i.cmdMgr.receive("ceilingchanging", {

offsetX: n
})
},
onValueChangeEnd: function(t) {

    var n = 100 * t;
    if (T) {

        var a = _.cloneDeep(e.metadata.parameters),
        r = a[x];
        r  &&  (o ? r.offsetX = n : r.offsetY = n), e.metadata.parameters = a, i.cmdMgr.receive("ceilingchangeend")
    } else i.cmdMgr.receive("ceilingchangeend");
i.cmdMgr.complete()
}
}
}, {

id: "moldingOffsetY",
type: PropertyBarControlTypeEnum.doubleSliderInput,
order: 350,
uniqueKey: !0,
data: {

    label: ResourceManager.getString("plugin_style_label_content_vertical_offset"),
    name: "verticalOffsetSliderInput",
    value: -(E.offsetY  ||  0) / 1e3,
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
onValueChangeStart: function() {

    var n = i.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedMolding, [e, t]);
    i.cmdMgr.execute(n), i.cmdMgr.receive("ceilingchangebegin")
},
onValueChange: function(t) {

    var n = 100 * t;
    if (i.moldingFieldChangeSignal.dispatch({

        offsetY: 10 * n
    }), T) {

    var a = _.cloneDeep(e.metadata.parameters),
    r = a[x];
    r  &&  (o ? r.offsetY = n : r.offsetX = n), e.metadata.parameters = a, i.cmdMgr.receive("ceilingchanging", {

        offsetY: n
    })
} else i.cmdMgr.receive("ceilingchanging", {

offsetY: n
})
},
onValueChangeEnd: function(t) {

    var n = 100 * t;
    if (T) {

        var a = _.cloneDeep(e.metadata.parameters),
        r = a[x];
        r  &&  (o ? r.offsetY = n : r.offsetX = n), e.metadata.parameters = a, i.cmdMgr.receive("ceilingchangeend")
    } else i.cmdMgr.receive("ceilingchangeend");
i.cmdMgr.complete()
}
}
}, {

id: "moldingPosition",
order: 400,
getRenderItem: function() {

    var n = Math.random().toString();
    return React.createElement(c.default, {

        key: n,
        entity: e,
        isSmartMolding: T,
        isXYFlip: o(e),
        moldingId: t,
        ceilingProfileType: x,
        data: E,
        moldingFieldChangeSignal: i.moldingFieldChangeSignal,
        needReverse: k
    })
}
}])), r
}
}])
}(e)
}
}
