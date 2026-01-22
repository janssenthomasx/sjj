/**
 * Module: module_252274
 * Original ID: 252274
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(416996)),
i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(690294)),
u = a(n(326845)),
p = a(n(588603)),
d = n(527821),
g = a(n(522039)),
f = n(161567),
m = a(n(575151)),
h = a(n(120924));

function y(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
var C = n(695557),
_ = n(213325),
S = n(408770),
b = n(407692).mix,
M = ["XScale",
    "YScale",
    "ZScale",
    "XLength",
    "YLength",
    "ZLength"],
P = new HSApp.Util.Storage(HSFPConstants.PluginType.ContentManipulation),
x = u.default.fromJS({

    showTunningButtons: !1,
    rules: {

        range: {

            min: 0,
            max: 1,
            checkMin: !0,
            checkMax: !0
        },
    positiveOnly: !0
},
includeUnit: !0
}),
w = {

    x: "x",
    y: "y",
    z: "z"
},
T = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    return e.map((function(e) {

        return t ? (0, d.getMaxmumValidSize)(e) : (0, d.getMinimumValidSize)(e)
    })).reduce((function(e, t) {

    return Object.keys(w).forEach((function(n) {

        t[n] > e[n]  &&  (e[n] = t[n])
    })), e
}))
},
H = function(e) {

    return {

        x: HSApp.Util.Entity.getEntitiesProperty(e, (function(e) {

            return e.XSize
        })),
    y: HSApp.Util.Entity.getEntitiesProperty(e, (function(e) {

        return e.YSize
    })),
z: HSApp.Util.Entity.getEntitiesProperty(e, (function(e) {

    return e.ZSize
})),
isScalable: HSApp.Util.Entity.getEntitiesProperty(e, (function(e) {

    return e.isScalable
})),
minSize: T(e),
maxsize: T(e, !0)
}
},
k = {

    XScale: "x",
    YScale: "y",
    ZScale: "z",
    XLength: "x",
    YLength: "y",
    ZLength: "z"
},
E = function(e) {

    function t(e, n, a) {

        var o;
        return (0, i.default)(this, t),
        (o = y(this, t, [a])).entities = e,
        o.fieldNames = n,
        o._contentSignalHook = new HSCore.Util.SignalHook(o),
        e.forEach((function(e) {

            o._contentSignalHook.listen(e.signalFieldChanged, o.onEntityFieldChange)
        })),
    o
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "onEntityFieldChange",
        value: function(e) {

            var t = this;
            e  &&  e.data  &&  (GeLib.MathUtils.nearlyEqual(e.data.oldValue, e.data.newValue)  ||  this.fieldNames.forEach((function(n) {

                if (n  ==  e.data.fieldName) {

                    var a = {

                        overridable: !0,
                        taskId: "update".concat(n),
                        delayLimits: 20
                    };
                if (["x", "y", "z"].includes(e.data.fieldName)) window.runInUIThread ? runInUIThread((function() {

                    t.setValue(e.data.newValue)
                }), a) : t.setValue(e.data.newValue);
            else if (["XScale", "YScale", "ZScale", "XLength", "YLength", "ZLength"].includes(e.data.fieldName)) {

                ["XScale", "XLength"].includes(n) ? a.taskId = "updateXSize" : ["YScale", "YLength"].includes(n) ? a.taskId = "updateYSize" : ["ZScale", "ZLength"].includes(n)  &&  (a.taskId = "updateZSize");
                var o = H(t.entities);
                window.runInUIThread ? runInUIThread((function() {

                    t.setValue(o[k[e.data.fieldName]])
                }), a) : t.setValue(o[k[e.data.fieldName]])
        }
}
})))
}
}, {

key: "deactive",
value: function() {

    this._contentSignalHook.dispose(), this._contentSignalHook = void 0
}
}])
}(g.default);
t.default = function(e) {

    function t() {

        var e;
        return (0, i.default)(this, t),
        (e = y(this, t)).controllers = [],
        e.customizedLightSlotPropertyBarHandler = new m.default,
        e.CustomizedLightBandPropertyBarHandler = new h.default,
        e.MixPaintUtil = void 0,
        e
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "cleanControllers",
        value: function() {

            this.controllers.forEach((function(e) {

                e.deactive()
            })), this.controllers.length = 0
    }
}, {

key: "checkMixPaintUtil",
value: function() {

    return !!this.MixPaintUtil  ||  (this.MixPaintUtil = HSApp.PaintPluginHelper.Util.MixPaintUtil, !!this.MixPaintUtil)
}
}, {

key: "getPropertyBarItems_",
value: function(e, t) {

    var n, a, o, i = this,
    r = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2];
    if (this.cleanControllers(), !this.contextualToolsPlugin.willShowPropertyBarItemsForWeb()) return [];
    var l = HSApp.App.getApp(),
    s = l.selectionManager.selected(!0);
    if (s.length > 0  &&  s[0].instanceOf(HSConstants.ModelClass.CustomizedModelMolding)) return this.getCustomizedMoldingItems(s[0].getUniqueParent(), s[0].moldingId);
    if (s.length > 0  &&  s[0].instanceOf(HSConstants.ModelClass.CustomizedModelLightSlot)) return this.customizedLightSlotPropertyBarHandler.getCustomizedLightSlotItems(s[0].getUniqueParent(), s[0].lightSlotId);
    if (s.length > 0  &&  s[0].instanceOf(HSConstants.ModelClass.CustomizedModelLightBand)) return this.CustomizedLightBandPropertyBarHandler.getCustomizedLightBandItems(s[0].getUniqueParent(), s[0].lightBandId);
    var c = HSApp.Util.Entity.getEntitiesProperty(e, "z");
    !c  &&  e[0].contentType.isTypeOf(HSCatalog.ContentTypeEnum.ArtWallAttached)  &&  (c = HSConstants.Constants.DEFAULT_WALL_3D_HEIGHT / 2);
    var u = this.isForbidCustomizedModelProperty(e[0]),
    p = this._isElevationReadOnly(e)  ||  u,
    g = new E(e, ["z"], {

        onValueChanged: function(n) {

            var a = function() {

                var a = n.detail.value;
                i._moveContent(a, e, t)
            };
        i.checkMixPaintUtil()  &&  !i.MixPaintUtil.disconnectFaceGroupWithPrompt(e, void 0, a.bind(i))  &&  a()
    }
});
switch (this.controllers.push(g), e.every((function(e) {

    return !(e instanceof HSCore.Model.Obstacle)  &&  !(e instanceof HSCore.Model.Hole  &&  (e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SlabNiche)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SlabOpening)))
}))  &&  (a = [{

    id: "elevationInput",
    type: PropertyBarControlTypeEnum.sliderInput,
    order: 250,
    data: {

        label: ResourceManager.getString("plugin_elevation"),
        name: "elevationInput",
        options: {

            showTunningButtons: !0,
            rules: {

                range: {

                    min: 0,
                    max: l.floorplan.global_wall_height3d,
                    checkMin: !0,
                    checkMax: !1
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: p
},
controller: g,
value: c
}
}]), (0, d.getSizeType)(e)) {

case d.SizeType.Default:
n = this._getDefaultPropertyBarItems(e, t, r);
break;
case d.SizeType.Opening:
n = this._getOpeningPropertyBarItems(e, t);
break;
case d.SizeType.FixedThickness:
n = this._getFixedThicknessPropertyBarItems(e, t);
break;
case d.SizeType.Mixed:
default:
n = []
}
return o = n.filter((function(e) {

    return e
})).concat(a  ||  []), HSFPConstants.Environment.MixPaint   == =  l.activeEnvironmentId  ||  e[0] instanceof HSCore.Model.CustomizedFeatureModel  ||  r  ||  (o = o.concat(this._getProportionsLockBtn(e, t))), o
}
}, {

key: "showLiveHintForUnlockModel",
value: function() {

    !0  ! ==   P.get("unlock_model_can_not_buy_product")  &&  "fp"  ! ==   HSApp.Config.TENANT  &&  LiveHint.show(ResourceManager.getString("plugin_propertybar_unlock_model_livehint_can_not_bug"), void 0, (function() {

        LiveHint.hide(), P.set("unlock_model_can_not_buy_product", !0)
    }), {

    canclose: !0
})
}
}, {

key: "unlockDim",
value: function(e, t) {

    var n = this,
    a = e[0],
    o = a  &&  a.isScalable;
    void 0  ! ==   t  &&  (o = t);
    var i = C;
    return o  &&  (i = _), a.contentType  &&  a.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_SoftCloth) ? [] : [{

            id: "unlockDimension",
            type: PropertyBarControlTypeEnum.ImageTextButton,
            order: 252,
            data: {

                className: "model-unlock-dimension",
                label: ResourceManager.getString("plugin_propertybar_unlock_model_button_label"),
                normalSrc: i,
                hoverSrc: S,
                clickSrc: S,
                tooltips: "",
                labelPosition: "right",
                disabled: o,
                onclick: function() {

                    a.isScalable = !o;
                    var i = HSApp.App.getApp();
                    if (i.selectionManager.unselect(a), i.selectionManager.select(a), i.signalContextualtoolRefresh.dispatch(), !1   == =  t)
                    for (var r = e[0].toFlatMemberList(), l = r.length, s = 0; s < l; s++) r[s]  &&  !1   == =  r[s].isScalable  &&  (r[s].isScalable = !0);
                    o  ||  (a instanceof HSCore.Model.Group  &&  (a.setFlagOn(HSCore.Model.ContentFlagEnum.ProportionsLocked), a.setFlagOn(HSCore.Model.ContentFlagEnum.LengthWidthLocked)), a.Class  ! ==   HSConstants.ModelClass.MeshContent  &&  n.showLiveHintForUnlockModel())
                }
        }
}]
}
}, {

key: "setContextualToolsPlugin_",
value: function(e) {

    this.contextualToolsPlugin = e
}
}, {

key: "onContentFlagChanged_",
value: function(e, t, n) {

    return e.data.flag   == =  HSCore.Model.ContentFlagEnum.ProportionsLocked ? this.getPropertyBarItems_(t, n) : []
}
}, {

key: "_getDefaultPropertyBarItems",
value: function(e, t) {

    var n = this,
    a = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
    o = H(e),
    i = o.isScalable  ||  a,
    r = i  &&  !e.some((function(e) {

        return HSCore.Util.Content.isWallOpening(e)  &&  !HSCore.Util.Content.isWallNiche(e)
    })),
l = i  &&  !e.some((function(e) {

    return HSCore.Util.Content.isSlabHole(e)
})),
s = e.some((function(e) {

    return HSCore.Util.Content.isWallNiche(e)
})),
c = e.some((function(e) {

    return HSCore.Util.Content.isSlabNiche(e)
})),
u = HSApp.Util.Entity.isTypeOf(HSCore.Model.Group, e),
p = this.isForbidCustomizedModelProperty(e[0]);
(u  ||  p)  &&  (i = !1, r = !1, l = !1);
var d = "",
g = "",
f = "",
m = e[0];
p  ||  u  &&  m.contentType  &&  m.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_SoftCloth)  ||  (i  ||  (d = ResourceManager.getString("plugin_propertybar_unlock_model_disabled_tips")), r  ||  a  ||  (g = ResourceManager.getString("plugin_propertybar_unlock_model_disabled_tips")), l  ||  a  ||  (f = ResourceManager.getString("plugin_propertybar_unlock_model_disabled_tips")));
var h = !0,
y = !1;
HSCore.Util.Content.isSlabNiche(m)  &&  (y = !0);
var v = new E(e, ["XScale", "XLength"], {

    onValueChangeStart: function(a) {

        n.checkMixPaintUtil()  &&  !n.MixPaintUtil.disconnectFaceGroupWithPrompt(e)  &&  n._resizeContents(void 0, w.x, e, t)
    },
onValueChanged: function(e) {

    t.receive("sliderdragmove", {

        resize: !0,
        value: e.detail.value,
        type: w.x
    })
},
onValueChangeEnd: function(e) {

    t.receive("sliderdragend")
}
}),
C = new E(e, ["YScale", "YLength"], {

    onValueChangeStart: function(a) {

        n.checkMixPaintUtil()  &&  !n.MixPaintUtil.disconnectFaceGroupWithPrompt(e)  &&  n._resizeContents(void 0, w.y, e, t)
    },
onValueChanged: function(e) {

    t.receive("sliderdragmove", {

        resize: !0,
        value: e.detail.value,
        type: w.y
    })
},
onValueChangeEnd: function(e) {

    t.receive("sliderdragend")
}
}),
_ = new E(e, ["ZScale", "ZLength"], {

    onValueChangeStart: function(a) {

        n.checkMixPaintUtil()  &&  !n.MixPaintUtil.disconnectFaceGroupWithPrompt(e)  &&  n._resizeContents(void 0, w.z, e, t)
    },
onValueChanged: function(e) {

    t.receive("sliderdragmove", {

        resize: !0,
        value: e.detail.value,
        type: w.z
    })
},
onValueChangeEnd: function(e) {

    t.receive("sliderdragend")
}
});
this.controllers.push(v), this.controllers.push(C), this.controllers.push(_);
var S = [{

        id: "widthInput",
        type: PropertyBarControlTypeEnum.sliderInput,
        order: 110,
        data: {

            label: ResourceManager.getString("plugin_scalecontent_length"),
            name: "width",
            options: this._getInputOptions(h, y, i, o.minSize.x, o.maxsize.x, void 0, d),
            value: o.x,
            controller: v
        }
}, {

id: "lengthInput",
type: PropertyBarControlTypeEnum.sliderInput,
order: 130,
data: {

    label: ResourceManager.getString("plugin_scalecontent_width"),
    name: "length",
    options: this._getInputOptions(h, y, r, o.minSize.y, o.maxsize.y, s, g),
    value: o.y,
    controller: C
}
}, {

id: "heightInput",
type: PropertyBarControlTypeEnum.sliderInput,
order: 150,
data: {

    label: ResourceManager.getString("plugin_scalecontent_height"),
    name: "height",
    options: this._getInputOptions(h, y, l, o.minSize.z, o.maxsize.z, c, f),
    value: o.z,
    controller: _
}
}],
b = HSApp.Util.Entity.getEntitiesProperty(e, (function(e) {

    return e.metadata.isScalable
}));
return p  ||  u  ||  b  ||  a  ||  !HSApp.Util.Entity.isTypeOf(HSCore.Model.Content, e)  ||  (S = S.concat(this.unlockDim(e))), S
}
}, {

key: "_getOpeningPropertyBarItems",
value: function(e, t) {

    var n = this,
    a = e[0].metadata.contentType,
    o = H(e),
    i = o.isScalable;
    if (a.isTypeOf(HSCatalog.ContentTypeEnum.AirConditionHoleOpening)) return [{

            id: "widthInput",
            type: PropertyBarControlTypeEnum.sliderInput,
            order: 110,
            data: {

                label: ResourceManager.getString("plugin_scaleopening_diameter"),
                name: "width",
                options: this._getInputOptions(true, !1, !i, o.minSize.x, .2),
                value: o.x,
                controller: {

                    onValueChanged: function(a) {

                        n._resizeContents(a.detail.value, w.x, e, t), n._resizeContents(a.detail.value, w.z, e, t)
                    }
            }
    }
}];
var r = this._getDefaultPropertyBarItems(e, t, !0),
l = e[0];
if (!l  ||  !(l instanceof HSCore.Model.Window)  ||  l.contentType.isTypeOf(HSCatalog.ContentTypeEnum.BayWindow)) return r;
var s = HSApp.Util.Entity.getEntitiesProperty(e, (function(e) {

    return e.indent
})),
c = l.thickness - l.frameWidth / 2,
u = l.frameWidth / 2;
if (c  <=  u) return r;
var p = {

    id: "indentInput",
    type: PropertyBarControlTypeEnum.sliderInput,
    order: 170,
    data: {

        label: ResourceManager.getString("plugin_cornerwindow_propertybar_indent"),
        name: "indent",
        options: this._getInputOptions(true, !0, i, u, c),
        value: s  ||  0,
        controller: {

            onValueChangeStart: function(n) {

                var a = t.createCommand(HSFPConstants.CommandType.ChangeWindowIndent, [e, n.detail.value]);
                t.execute(a)
            },
        onValueChanged: function(e) {

            t.receive("sliderdragmove", {

                value: e.detail.value
            })
    },
onValueChangeEnd: function(e) {

    t.receive("sliderdragend")
}
}
}
};
return r.concat(p)
}
}, {

key: "isForbidCustomizedModelProperty",
value: function(e) {

    return e instanceof HSCore.Model.CustomizedFeatureModel  ||  e instanceof HSCore.Model.CustomizedModel  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  &&  this.isCustomizedFeaturenModelEnv()
}
}, {

key: "isCustomizedFeaturenModelEnv",
value: function() {

    return HSApp.App.getApp().environmentManager.isWallCeilingPlatformEnv()
}
}, {

key: "_getFixedThicknessPropertyBarItems",
value: function(e, t) {

    var n = this,
    a = H(e),
    o = a.isScalable,
    i = new E(e, ["XScale", "XLength"], {

        onValueChanged: function(a) {

            n._resizeContents(a.detail.value, w.x, e, t)
        }
});
return this.controllers.push(i), [{

        id: "lengthInput",
        type: PropertyBarControlTypeEnum.sliderInput,
        order: 110,
        data: {

            label: ResourceManager.getString("plugin_scalecontent_curtain_length"),
            name: "length",
            options: this._getInputOptions(true, false, o, a.minSize.x),
            value: a.x,
            controller: i
        }
}, {

id: "thicknessInput",
type: PropertyBarControlTypeEnum.sliderInput,
order: 120,
data: {

    label: ResourceManager.getString("plugin_scalecontent_thickness"),
    name: "thickness",
    options: x.set("readOnly", !0).toJS(),
    value: a.y
}
}, {

id: "heightInput",
type: PropertyBarControlTypeEnum.sliderInput,
order: 130,
data: {

    label: ResourceManager.getString("plugin_scalecontent_height"),
    name: "height",
    options: this._getInputOptions(true, false, o, a.minSize.z),
    value: a.z,
    controller: {

        onValueChanged: function(a) {

            n._resizeContents(a.detail.value, w.z, e, t)
        }
}
}
}]
}
}, {

key: "_getInputOptions",
value: function(e, t, n, a, o, i) {

    var r = arguments.length > 6  &&  void 0  ! ==   arguments[6] ? arguments[6] : "";
    return x.withMutations((function(l) {

        l.setIn(["rules", "range", "checkMin"], e).setIn(["rules", "range", "checkMax"], t).set("readOnly", !n).setIn(["rules", "range", "min"], a).setIn(["rules", "range", "max"], o).set("maxCheck", i).set("tips", r)
    })).toJS()
}
}, {

key: "_setDefaultScale",
value: function(e, t) {

    var n = this,
    a = e[0],
    i = {

        x: a.metadata.XLength,
        y: a.metadata.YLength,
        z: a.metadata.ZLength,
        v: 0
    };
if (a.instanceOf(HSConstants.ModelClass.NgOpening)) {

    var r = a.getHost();
    r  &&  r.instanceOf(HSConstants.ModelClass.NgWall)  &&  r.__width  &&  (i.y = r.__width)
}
return HSApp.Util.Entity.isTypeOf(HSCore.Model.CustomizedModel, e)  &&  (i.x = a.initialXLength, i.y = a.initialYLength, i.z = a.initialZLength), [{

        id: "scaleRecoverSize",
        type: PropertyBarControlTypeEnum.linkButton,
        order: 252,
        data: {

            className: "scale_recover_size",
            text: ResourceManager.getString("plugin_scalecontent_recover"),
            onclick: function(a) {

                n._resetLockedStatus(e);
                for (var r = 0, l = Object.entries(i); r < l.length; r++) {

                    var s = (0, o.default)(l[r], 2),
                    c = s[0],
                    u = s[1];
                    "v"   == =  c  ||  n._resizeContents(u, c, e, t)
                }
        }
}
}]
}
}, {

key: "_getProportionsLockBtn",
value: function(e, t) {

    e.forEach((function(e) {

        e instanceof HSCore.Model.CustomizedPMInstanceModel  &&  !e.isFlagOn(HSCore.Model.ContentFlagEnum.ProportionsLocked)  &&  e.setFlagOn(HSCore.Model.ContentFlagEnum.ProportionsLocked)
    }));
var n = HSApp.Util.Entity.getEntitiesProperty(e, (function(e) {

    return e.isFlagOn(HSCore.Model.ContentFlagEnum.ProportionsLocked)
}));
return [{

        id: "widthLengthHeightLockcheckbox",
        type: PropertyBarControlTypeEnum.checkbox,
        order: 251,
        data: {

            className: "checkbox_lock_scale",
            status: n ? CCheckBox.StatusEnum.checked : CCheckBox.StatusEnum.unchecked,
            tooltip: ResourceManager.getString("plugin_scalecontent_su"),
            text: ResourceManager.getString("plugin_scalecontent_su"),
            disabled: !HSApp.Util.Entity.getEntitiesProperty(e, (function(e) {

                return e.isScalable
            }))  ||  e.some((function(e) {

            return e instanceof HSCore.Model.CustomizedPMInstanceModel
        })),
    onclick: function() {

        n ? e.forEach((function(e) {

            e.setFlagOff(HSCore.Model.ContentFlagEnum.ProportionsLocked), e.setFlagOff(HSCore.Model.ContentFlagEnum.LengthWidthLocked)
        })) : e.forEach((function(e) {

        e.setFlagOn(HSCore.Model.ContentFlagEnum.ProportionsLocked), e.setFlagOn(HSCore.Model.ContentFlagEnum.LengthWidthLocked)
    }))
}
}
}]
}
}, {

key: "_resetLockedStatus",
value: function(e) {

    HSApp.Util.Entity.getEntitiesProperty(e, (function(e) {

        return e.isFlagOn(HSCore.Model.ContentFlagEnum.ProportionsLocked)
    }))  &&  e.forEach((function(e) {

    e.setFlagOff(HSCore.Model.ContentFlagEnum.ProportionsLocked), e.setFlagOff(HSCore.Model.ContentFlagEnum.LengthWidthLocked)
}))
}
}, {

key: "_isElevationReadOnly",
value: function(e) {

    return !!e.some((function(e) {

        return HSCore.Util.Content.isSlabOpening(e)
    }))  ||  HSApp.App.getApp().is3DViewActive()  &&  e.some((function(e) {

    return e instanceof HSCore.Model.Beam  ||  e instanceof HSCore.Model.NCustomizedBeam
}))
}
}, {

key: "onContentFieldChanged_",
value: function(e, t, n) {

    var a = e.target;
    return M.includes(a.fieldName) ? this.getPropertyBarItems_(t, n) : []
}
}, {

key: "_moveContent",
value: function(e, t, n) {

    if (!isNaN(e))
    if (n.current  &&  n.current.type  ! ==   HSFPConstants.CommandType.SmartReplaceContent  &&  n.cancel(), t.some((function(e) {

        return e instanceof HSCore.Model.CustomizedPMInstanceModel
    }))) {

    if (1   == =  t.length  &&  t[0] instanceof HSCore.Model.CustomizedPMInstanceModel) {

        var a = n.createCommand(HSFPConstants.CommandType.MoveCustomizedPMInstanceModel, [t[0], e]);
        a.showGizmo = !1, n.execute(a), n.receive("moveto", {

            position: {

                z: e
            },
        key: {

            ctrl: !1
        }
}), n.complete()
}
} else {

var o, i;
1   == =  t.length ? (o = HSFPConstants.CommandType.MoveContent, i = t[0]) : (o = HSFPConstants.CommandType.MoveContents, i = t);
var r = {

    wallSnapEnable: !1,
    ceilingSnapEnable: !1,
    autoFitDirectionEnable: !1,
    floorSnapEnable: !1,
    contentSnapEnable: !1,
    contentFaceSnappingEnable: !1,
    constraintInRoom: !1
},
l = n.createCommand(o, [i, void 0, r]);
l.showGizmo = !1, n.execute(l, r), n.receive("moveto", {

    position: {

        z: e
    },
key: {

    ctrl: !1
}
}), n.complete(l)
}
}
}, {

key: "_resizeContents",
value: function(e, t, n, a) {

    var o = {
    };
o[t] = e, isNaN(e)  &&  (o = void 0);
var i = a.createCommand(HSFPConstants.CommandType.ResizeContents, [n, o, d.getResizeRequestType]);
a.execute(i), void 0  ! ==   o  &&  a.complete(i)
}
}])
}(b(p.default).with(f.CustomizedMoldingPropertyBarHandler))
}
