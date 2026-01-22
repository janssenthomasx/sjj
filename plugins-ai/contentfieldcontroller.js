/**
 * Module: ContentFieldController
 * Original ID: 904171
 * Exports: StairContentFieldController, ContentPropertyBarHandler, ContentFieldController
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.StairContentFieldController = t.ContentPropertyBarHandler = t.ContentFieldController = void 0;
var o = a(n(797560)),
i = a(n(420799)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(126007)),
c = a(n(474653)),
u = a(n(690294)),
p = a(n(326845)),
d = n(527821),
g = a(n(522039)),
f = n(946037),
m = n(779501),
h = n(621012),
y = n(714249),
v = n(138673),
C = n(659560),
_ = n(874127),
S = n(635589),
b = n(704124),
M = a(n(565274)),
P = n(506246),
x = n(148060),
w = n(745068),
T = n(893842),
H = n(119621),
k = n(493196),
E = n(903596);

function R(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function A(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, I() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function I() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (I = function() {

    return !!e
})()
}
var z = function(e) {

    return e.RED = "red",
    e.BLUE = "blue",
    e.GREEN = "green",
    e
}(z  ||  {
}),
O = new HSApp.Util.Storage(HSFPConstants.PluginType.ContentManipulation),
F = p.default.fromJS({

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
B = {

    x: "x",
    y: "y",
    z: "z"
},
D = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    return e.map((function(e) {

        return t ? (0, d.getMaxmumValidSize)(e) : (0, d.getMinimumValidSize)(e)
    })).reduce((function(e, t) {

    return Object.keys(B).forEach((function(n) {

        t[n] > e[n]  &&  (e[n] = t[n])
    })), e
}))
},
N = function(e) {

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
minSize: D(e),
maxsize: D(e, !0)
}
},
L = {

    XScale: "x",
    YScale: "y",
    ZScale: "z",
    XLength: "x",
    YLength: "y",
    ZLength: "z"
},
U = function(e) {

    return (e %= 360) > 180 ? e  -=  360 : e < -180  &&  (e  +=  360),
    arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1] ? +e.toFixed(0) : e
},
V = t.ContentFieldController = function(e) {

    function t(e, n, a) {

        var o;
        return (0, r.default)(this, t),
        (o = A(this, t, [a])).entities = void 0,
        o.fieldNames = void 0,
        o._contentSignalHook = void 0,
        o.entities = e,
        o.fieldNames = n,
        o._contentSignalHook = new S.HSCore.Util.SignalHook(o),
        e.forEach((function(e) {

            o._contentSignalHook.listen(e.signalFieldChanged, o.onEntityFieldChange)
        })),
    o
}
return (0, u.default)(t, e),
(0, l.default)(t, [{

        key: "onEntityFieldChange",
        value: function(e) {

            var t = this;
            e  &&  e.data  &&  (M.default.MathUtils.nearlyEqual(e.data.oldValue, e.data.newValue)  ||  this.fieldNames.forEach((function(n) {

                if (n  ==  e.data.fieldName) {

                    var a = {

                        overridable: !0,
                        taskId: "update".concat(n),
                        delayLimits: 20
                    };
                if (["x", "y", "z", "XRotation", "YRotation", "ZRotation"].includes(e.data.fieldName)) {

                    var o = e.data.newValue;
                    ["XRotation", "YRotation", "ZRotation"].includes(e.data.fieldName)  &&  (o = U(o)), runInUIThread ? runInUIThread((function() {

                        t.setValue(o)
                    }), a) : t.setValue(o)
            } else if (["XScale", "YScale", "ZScale", "XLength", "YLength", "ZLength"].includes(e.data.fieldName)) {

            ["XScale", "XLength"].includes(n) ? a.taskId = "updateXSize" : ["YScale", "YLength"].includes(n) ? a.taskId = "updateYSize" : ["ZScale", "ZLength"].includes(n)  &&  (a.taskId = "updateZSize");
            var i = N(t.entities),
            r = L[e.data.fieldName];
            runInUIThread ? runInUIThread((function() {

                t.setValue(i[r])
            }), a) : t.setValue(i[r])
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
}(g.default),
W = t.StairContentFieldController = function(e) {

    function t(e, n, a) {

        var o;
        return (0, r.default)(this, t),
        (o = A(this, t, [a])).fieldName = void 0,
        o._contentSignalHook = void 0,
        o.fieldName = n,
        o._contentSignalHook = new S.HSCore.Util.SignalHook(o),
        e.forEach((function(e) {

            o._contentSignalHook.listen(e.signalFieldChanged, o.onEntityFieldChange)
        })),
    o
}
return (0, u.default)(t, e),
(0, l.default)(t, [{

        key: "onEntityFieldChange",
        value: function(e) {

            var t = this;
            if (e  &&  e.data  &&  ["XScale", "YScale", "ZScale"].includes(e.data.fieldName)  &&  {

                XScale: "width",
                YScale: "length",
                ZScale: "height"
            }[e.data.fieldName]   == =  this.fieldName  &&  null  !=  e  &&  e.target) {

            var n, a, o, i = (null   == =  (a = (null  ==  e  ||  null   == =  (n = e.target)  ||  void 0   == =  n ? void 0 : n.getPropertyMap()).get(this.fieldName))  ||  void 0   == =  a ? void 0 : a.value) / 1e3 * (null  ==  e  ||  null   == =  (o = e.data)  ||  void 0   == =  o ? void 0 : o.newValue),
            r = "update".concat(this.fieldName);
            runInUIThread ? runInUIThread((function() {

                t.setValue(i)
            }), {

            overridable: !0,
            taskId: r,
            delayLimits: 20
        }) : this.setValue(i)
}
}
}, {

key: "deactive",
value: function() {

    this._contentSignalHook.dispose(), this._contentSignalHook = void 0
}
}])
}(g.default);
t.ContentPropertyBarHandler = function() {

    return (0, l.default)((function e() {

        var t = this;
        (0, r.default)(this, e), this._entities = void 0, this.controllers = void 0, this.MixPaintUtil = void 0, this.app = void 0, this.cmdMgr = void 0, this.customizedMoldingPropertyBarHandler = void 0, this.customizedLightSlotPropertyBarHandler = void 0, this.CustomizedLightBandPropertyBarHandler = void 0, this.nCustomizedModelMoldingPropertyBarHandler = void 0, this.NCustomizedLightBandPropertyBarHandler = void 0, this.NCustomizedLightSlotPropertyBarHandler = void 0, this.nCustomizedStructurePropertyBarHandler = void 0, this.columnPropertyBarHandler = void 0, this.nCustomizedBeamPropertyBarHandler = void 0, this.NCPBackgroundWallBasePropertyBarHandler = void 0, this.parametricContentBasePropertyBarHandler = void 0, this.NCPCeilingPropertyBarHandler = void 0, this._getEntityLogType = function(e) {

            var t = [];
            return e.forEach((function(e) {

                var n = [S.HSCatalog.ContentTypeEnum.CeilingMolding, S.HSCatalog.ContentTypeEnum.SmartCustomizedCeiling, S.HSCatalog.ContentTypeEnum.ExtrusionCustomizedPMCeilingModel, S.HSCatalog.ContentTypeEnum.ExtrusionCustomizedCeilingModel],
                a = e.contentType,
                o = S.HSCore.Model;
                a  &&  function(e, t) {

                    return t.some((function(t) {

                        return e.isTypeOf(t)
                    }))
            }(a, n) ? t.push("ceiling") : e instanceof o.CustomizedModel ? t.push("diy1.0") : e instanceof o.Opening ? t.push("opening") : e instanceof o.Group ? t.push("group") : e instanceof o.Content ? t.push("content") : t.push("others")
    })), t.join(", ")
}, this._addLog = function(e) {

try {

    var n = e.description,
    a = e.actionType,
    o = e.type,
    i = e.entities,
    r = o;
    r  ||  (r = t._getEntityLogType(i  ||  []));
    var l = {

        description: n,
        group: HSFPConstants.LogGroupTypes.ContentOperation,
        type: r
    };
t.app.userTrackLogger.push(a, l)
} catch (e) {
}
}, this.onRestore = function() {

var e, n = HSApp.App.getApp().selectionManager.selected(),
a = t.isSmartCustomizedModelOrMolding(n),
o = t.isCustomizedMolding(n),
i = t.isNCustomizedMolding(n),
r = n[0] instanceof S.HSCore.Model.Molding,
l = !1;
if (t.app.isUnderDefaultEnvironment()) {

    var s = n[0]  &&  n[0].contentType  &&  n[0].contentType.isTypeOf(S.HSCatalog.ContentTypeEnum.ext_CustomizedCabinetModel),
    c = n[0]  &&  n[0].contentType  &&  n[0].contentType.isTypeOf(S.HSCatalog.ContentTypeEnum.ext_Wainscot);
    l = !s  &&  HSApp.Util.Entity.isTypeOf(S.HSCore.Model.Content, n)  &&  !c
}(t.app.activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedCeilingModel  ||  t.app.activeEnvironmentId   == =  HSFPConstants.Environment.NCustomizedCeilingModel)  &&  n.length > 0  &&  (l = n[0].contentType  &&  n[0].contentType.isTypeOf(S.HSCatalog.ContentTypeEnum.ext_CeilingAttachedLighting));
var u = function(e) {

    var n = e.type,
    a = e.entities;
    n ? t._addLog({

        actionType: "restore",
        description: "恢复默认",
        type: n
    }) : t._addLog({

    actionType: "restore",
    description: "恢复默认",
    entities: a
})
};
return a ? e = function() {

    t._recoverCeilingParameter(n), u({

        type: "ceiling"
    })
} : o ? e = function() {

t._recoverCustomizedMoldingParameter(n), u({

    type: "molding"
})
} : i ? e = function() {

t._recoverNCustomizedMoldingParameter(n), u({

    type: "molding"
})
} : r ? e = function() {

t._recoverMoldingParameter(n), u({

    type: "molding"
})
} : !l  ||  n  &&  n[0]  &&  (n[0] instanceof S.HSCore.Model.CustomizedFeatureModel  ||  n[0] instanceof S.HSCore.Model.NCustomizedSketchModel)  ||  (e = function() {

var e = HSApp.PaintPluginHelper.Util.MixPaintUtil;
e  &&  !e.disconnectFaceGroupWithPrompt(n, void 0, t.setDefaultScale.bind(t), n)  &&  (t.setDefaultScale(n), u({

    entities: n
}))
}), e
}, this.getEntityDefaultHeight = function(e) {

var n = e.metadata,
a = n  &&  n.defaultHeight  ||  0,
o = n  &&  n.contentType;
if (S.HSCore.Util.Math.nearlyEquals(0, a)  &&  o)
if (o.isTypeOf(S.HSCatalog.ContentTypeEnum.ext_Ventilation)) a = S.HSConstants.Constants.DEFAULT_VENTILATION_Z;
else if (o.isTypeOf(S.HSCatalog.ContentTypeEnum.ext_CeilingAttached)) {

    a = t.app.floorplan.scene.activeLayer.height - n.ZLength
} else o.isTypeOf(S.HSCatalog.ContentTypeEnum.ArtWallAttached)  &&  (a = S.HSConstants.Constants.DEFAULT_WALL_3D_HEIGHT / 2);
return a
}, this.controllers = [], this.MixPaintUtil = void 0, this.app = HSApp.App.getApp(), this.cmdMgr = this.app.cmdManager, this.customizedMoldingPropertyBarHandler = new f.CustomizedMoldingPropertyBarHandler, this.customizedLightSlotPropertyBarHandler = new m.CustomizedLightSlotPropertyBarHandler, this.CustomizedLightBandPropertyBarHandler = new h.CustomizedLightBandPropertyBarHandler, this.nCustomizedModelMoldingPropertyBarHandler = new y.NCustomizedMoldingPropertyBarHandler, this.NCustomizedLightBandPropertyBarHandler = new C.NCustomizedLightBandPropertyBarHandler, this.NCustomizedLightSlotPropertyBarHandler = new v.NCustomizedLightSlotPropertyBarHandler, this.nCustomizedStructurePropertyBarHandler = new P.NCustomizedStructurePropertyBarHandler, this.columnPropertyBarHandler = new x.ColumnPropertyBarHandler, this.nCustomizedBeamPropertyBarHandler = new w.NCustomizedBeamPropertyBarHandler, this.NCPBackgroundWallBasePropertyBarHandler = new _.NCPBackgroundWallBasePropertyBarHandler, this.parametricContentBasePropertyBarHandler = new H.ParametricContentBasePropertyBarHandler, this.NCPCeilingPropertyBarHandler = new T.NCPCeilingPropertyBarHandler
}), [{

    key: "onPopulatePropertyBar",
    value: function(e) {

        var t = this,
        n = HSApp.App.getApp(),
        a = e.data,
        o = n.selectionManager.selected(!0);
        if (0  ! ==   o.length  &&  !HSApp.Util.Content.isCustomModel(o[0])  &&  (HSApp.Util.Entity.isTypeOf(S.HSCore.Model.Content, o)  ||  HSApp.Util.Entity.isTypeOf(S.HSCore.Model.CustomizedModelMolding, o)  ||  HSApp.Util.Entity.isTypeOf(S.HSCore.Model.CustomizedModelLightSlot, o)  ||  HSApp.Util.Entity.isTypeOf(S.HSCore.Model.CustomizedModelLightBand, o)  ||  HSApp.Util.Entity.isTypeOf(S.HSCore.Model.NCustomizedModelMolding, o)  ||  HSApp.Util.Entity.isTypeOf(S.HSCore.Model.NCustomizedModelLightSlot, o)  ||  HSApp.Util.Entity.isTypeOf(S.HSCore.Model.NCustomizedModelLightBand, o)  ||  HSApp.Util.Entity.isTypeOf(S.HSCore.Model.CustomizedPMInstanceModel, o))  &&  !HSApp.Util.Entity.isTypeOf(S.HSConstants.ModelClass.NgCornerWindow, o)  &&  ![HSFPConstants.Environment.ContentMaterialReplace, HSFPConstants.Environment.ContentPartMaterialReplace].includes(n.activeEnvironmentId)) {

            var i = o.slice(0);
            this._entities = i[0];
            var r = HSApp.Util.NCustomizedFeatureModel.isCeilingVersionTwo(i[0]);
            if (!this._entities.contentType  ||  !this._entities.contentType.isTypeOf(S.HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  &&  !this._entities.contentType.isTypeOf(S.HSCatalog.ContentTypeEnum.SmartCustomizedPMCeiling)  ||  n.activeEnvironmentId  ! ==   HSFPConstants.Environment.CustomizedCeilingModel  &&  n.activeEnvironmentId  ! ==   HSFPConstants.Environment.NCustomizedCeilingModel  ||  r) {

                for (var l = i.length, s = !1, c = 0; c < l; c++)
                if (i[c] instanceof S.HSCore.Model.PAssembly) {

                    s = !0;
                    break
                }
            if (!s) {

                var u = i.length > 1  &&  i.every(this._isProductContent),
                p = i.length > 1,
                d = this.app.selectionManager.selected();
                if (d.length > 0  &&  d[0].contentType  &&  (d[0].contentType.isTypeOf(S.HSCatalog.ContentTypeEnum.ext_customized)  ||  d[0].contentType.isTypeOf(S.HSCatalog.ContentTypeEnum.ext_ncustomized))  &&  (p = !0), d.length > 0  &&  !(d[0] instanceof S.HSCore.Model.NCPBackgroundWallBase  ||  d[0] instanceof S.HSCore.Model.NCustomizedParametricCeiling  &&  r  ||  d[0] instanceof S.HSCore.Model.ParametricContentBase)) {

                    var g = d[0] instanceof S.HSCore.Model.Group;
                    a.push({

                        type: HSFPConstants.PropertyBarType.PropertyBar,
                        enableDetailsInfo: !p,
                        uiMode: [HSFPConstants.UIMode.layoutDesignMode],
                        label: u ? ResourceManager.getString("plugin_propertybar_multi_selected") : void 0,
                        editable: g,
                        onTitleChange: g ? function(e) {

                            return t._changeGroupTitle(e, d[0])
                        } : void 0
                }), a.push({

                id: "parameter-setting-first-level",
                label: ResourceManager.getString("plugin_propertybar_parameter_setting"),
                type: HSFPConstants.PropertyBarType.FirstLevelNode,
                items: [],
                order: 10,
                uiMode: [HSFPConstants.UIMode.layoutDesignMode]
            }), a.push({

            id: "content-base-property",
            parentId: "parameter-setting-first-level",
            label: ResourceManager.getString("plugin_propertybar_base_property"),
            type: HSFPConstants.PropertyBarType.SecondLevelNode,
            items: [],
            resetItem: {

                text: ResourceManager.getString("plugin_scalecontent_recover"),
                onResetClick: u ? this._onRestoreMultiSelected.apply(this) : this.onRestore()
            },
        order: 10,
        uiMode: [HSFPConstants.UIMode.layoutDesignMode]
    })
}
var f = u ? this._getMultiSelectedPropertyBarItems(i) : this._getPropertyBarItems(i);
a.xInsertCollection(0, f)
}
}
}
}
}, {

key: "_getPropertyBarItems",
value: function(e) {

    var t, n = this;
    this.cleanControllers();
    var a, o = [],
    r = HSApp.App.getApp(),
    l = r.cmdManager,
    s = r.selectionManager.selected(!0);
    if (s.length > 0) {

        if (s[0] instanceof S.HSCore.Model.CustomizedModelMolding) return this.customizedMoldingPropertyBarHandler.getCustomizedMoldingItems(s[0].getUniqueParent(), s[0].moldingId);
        if (s[0] instanceof S.HSCore.Model.CustomizedModelLightSlot) return this.customizedLightSlotPropertyBarHandler.getCustomizedLightSlotItems(s[0].getUniqueParent(), s[0].lightSlotId);
        if (s[0] instanceof S.HSCore.Model.CustomizedModelLightBand) return this.CustomizedLightBandPropertyBarHandler.getCustomizedLightBandItems(s[0].getUniqueParent(), s[0].lightBandId);
        if (s[0] instanceof S.HSCore.Model.NCustomizedModelMolding) return this.nCustomizedModelMoldingPropertyBarHandler.getNCustomizedMoldingItems(s[0].getUniqueParent(), s[0].id);
        if (s[0] instanceof S.HSCore.Model.NCustomizedModelLightSlot) return this.NCustomizedLightSlotPropertyBarHandler.getNCustomizedLightSlotItems(s[0].getUniqueParent(), s[0].lightSlotId);
        if (s[0] instanceof S.HSCore.Model.NCustomizedModelLightBand) return this.NCustomizedLightBandPropertyBarHandler.getCustomizedLightBandItems(s[0].getUniqueParent(), s[0].lightBandId);
        if (s[0] instanceof S.HSCore.Model.NCustomizedParametricBackgroundWall  ||  s[0] instanceof S.HSCore.Model.NCPBackgroundWallUnit) return this.NCPBackgroundWallBasePropertyBarHandler.getPropertyBarItems(s[0]);
        if (s[0] instanceof S.HSCore.Model.NCustomizedParametricCeiling  &&  HSApp.Util.NCustomizedFeatureModel.isCeilingVersionTwo(s[0])) return this.NCPCeilingPropertyBarHandler.getPropertyBarItems(s[0]);
        if (s[0] instanceof S.HSCore.Model.ParametricContentBase) return this.parametricContentBasePropertyBarHandler.getPropertyBarItems(s[0])
    }
s.length > 0  &&  (s[0] instanceof S.HSCore.Model.NCustomizedSquareColumn  ||  s[0] instanceof S.HSCore.Model.NCustomizedCircleColumn)  &&  o.push.apply(o, (0, i.default)(this.nCustomizedStructurePropertyBarHandler.getNCustomizedStructureItems(s[0]))), s.length > 0  &&  s[0] instanceof S.HSCore.Model.Column  &&  o.push.apply(o, (0, i.default)(this.columnPropertyBarHandler.getColumnItems(s[0]))), s.length > 0  &&  s[0] instanceof S.HSCore.Model.NCustomizedBeam  &&  o.push.apply(o, (0, i.default)(this.nCustomizedBeamPropertyBarHandler.getNCustomizedBeamItems(s[0])));
var c = HSApp.Util.Entity.getEntitiesProperty(e, "z");
!c  &&  e[0].contentType.isTypeOf(S.HSCatalog.ContentTypeEnum.ArtWallAttached)  &&  (c = S.HSConstants.Constants.DEFAULT_WALL_3D_HEIGHT / 2);
var u = this.isForbidCustomizedModelProperty(e[0]),
p = this._isElevationReadOnly(e)  ||  u,
g = !0,
f = new V(e, ["z"], {

    onValueChanged: function(t) {

        var a = function() {

            var a = t.detail.value;
            n._moveContent(a, e, l)
        };
    n.checkMixPaintUtil()  &&  !n.MixPaintUtil.disconnectFaceGroupWithPrompt(e, void 0, a.bind(n))  &&  a()
},
onValueChangeEnd: function(t) {

    var a = t.detail.value,
    o = e[0];
    if (o  &&  (o instanceof S.HSCore.Model.Window  ||  o instanceof S.HSCore.Model.Door)) {

        var i = ResourceManager.getString("plugin_content_applyAll_door_title");
        o instanceof S.HSCore.Model.Window  &&  (i = ResourceManager.getString("plugin_content_applyAll_window_title"));
        var r = '<span class="action">'.concat(ResourceManager.getString("apply_all_btn"), "</span>");
        LiveHint.show(i, 5e3, (function() {

            n._applyParamsToSameOpening(e)
        }), {

        append: r,
        canclose: !0,
        status: "success"
    })
}(e  &&  e[0] instanceof S.HSCore.Model.Opening  &&  0   == =  a  ||  0   == =  c)  &&  (n.app.signalPropertyBarRefresh.dispatch(), e[0] instanceof S.HSCore.Model.Hole  &&  (e[0].bottomFaceMaterial = void 0))
}
});
this.controllers.push(f);
var m = (0, d.getSizeType)(e),
h = HSApp.Util.Entity.isTypeOf(S.HSCore.Model.Group, e),
y = HSApp.Util.Entity.getEntitiesProperty(e, (function(e) {

    return e.metadata.isScalable
})),
v = HSApp.Util.Content.getContentAttribute(e[0], "attr-size-lock"),
C = m   == =  d.SizeType.Default  ||  m   == =  d.SizeType.Stair,
_ = HSApp.Util.Entity.getEntityCustomizeSize(e[0].metadata),
b = !h  &&  !y  &&  !v  &&  C  &&  HSApp.Util.Entity.isTypeOf(S.HSCore.Model.Content, e)  &&  !(e[0].contentType  &&  e[0].contentType.isTypeOf(S.HSCatalog.ContentTypeEnum.ext_SoftCloth));
switch (m) {

    case d.SizeType.Default:
    t = this._getDefaultPropertyBarItems(e, l, !1, b);
    break;
    case d.SizeType.Opening:
    t = this._getOpeningPropertyBarItems(e, l, b);
    break;
    case d.SizeType.FixedThickness:
    t = this._getFixedThicknessPropertyBarItems(e, l);
    break;
    case d.SizeType.Stair:
    t = this._getStairPropertyBarItems(e, l, b);
    case d.SizeType.Mixed:
}
if (t) {

    var M = e[0]  &&  e[0].isScalable;
    o.push({

        id: "sizeCard",
        parentId: "content-base-property",
        type: HSFPConstants.PropertyBarType.ThirdLevelNode,
        rightStatus: M,
        onRightStatusChange: b ? function(t) {

            if (!_  ||  _.enableScale) {

                var a = e[0];
                e.forEach((function(e) {

                    return e.isScalable = t
                }));
            var o = HSApp.App.getApp();
            o.selectionManager.unselect(e), o.selectionManager.select(e), o.signalContextualtoolRefresh.dispatch(), t  &&  (a instanceof S.HSCore.Model.Group  &&  (a.setFlagOn(S.HSCore.Model.ContentFlagEnum.ProportionsLocked, !1), a.setFlagOn(S.HSCore.Model.ContentFlagEnum.LengthWidthLocked, !1)), a.Class  ! ==   S.HSConstants.ModelClass.MeshContent  &&  n.showLiveHintForUnlockModel()), n._addLog({

                actionType: "unlockDimension",
                description: "解锁尺寸",
                type: "content"
            })
    }
} : void 0,
order: 30,
label: ResourceManager.getString("catalog_product_item_size"),
uiMode: [HSFPConstants.UIMode.layoutDesignMode]
}), HSFPConstants.Environment.MixPaint   == =  r.activeEnvironmentId  ||  e[0] instanceof S.HSCore.Model.CustomizedFeatureModel  ||  e[0] instanceof S.HSCore.Model.NCustomizedFeatureModel  ||  (t.proportionalOption = this._getProportionsLockBtn(e), t.proportionalOption.disabled  &&  b  &&  (t.parentTips = ResourceManager.getString("plugin_propertybar_unlock_model_disabled_tips_parent")));
var P = {

    id: "size-group",
    parentId: "sizeCard",
    order: 35,
    type: HSFPConstants.PropertyBarType.SliderInputGroup,
    data: t,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode]
};
if (o.push(P), m   == =  d.SizeType.Opening  &&  !e[0].metadata.contentType.isTypeOf(S.HSCatalog.ContentTypeEnum.AirConditionHoleOpening)) {

    var x = e[0],
    w = N(e).isScalable;
    if (x instanceof S.HSCore.Model.Opening  &&  S.HSCore.Util.Content.isWallOpening(x)  &&  x.supportPM()) {

        var T = t.sliderInputOptions.find((function(e) {

            return "height"   == =  e.name
        }));
    T  &&  T.options  &&  T.options.rules  &&  T.options.rules.range  &&  (T.options.rules.range.min  +=  x.archHeight);
    var H = {

        label: ResourceManager.getString("plugin_opening_archheight"),
        name: "archHeight",
        options: this._getInputOptions(g, !0, w, 0, Math.floor(1e3 * x.XSize / 2) / 1e3, void 0),
        value: x.archHeight,
        controller: new V(e, [], {

            onValueChangeEnd: function(e) {

                if (e.detail.value  ! ==   x.archHeight) {

                    var t = HSApp.App.getApp().transManager.createRequest(HSFPConstants.RequestType.ResizeOpeningProfile, [x]);
                    t.receive("archHeight", e.detail.value), HSApp.App.getApp().transManager.commit(t), HSApp.App.getApp().signalPropertyBarRefresh.dispatch()
                }
        }
})
};
o.push({

    id: "content-manipulation-size-archHeight",
    parentId: "sizeCard",
    type: HSFPConstants.PropertyBarType.SliderInput,
    data: H,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode]
})
}
var R = e[0];
if (R  &&  R instanceof S.HSCore.Model.Window  &&  !R.contentType.isTypeOf(S.HSCatalog.ContentTypeEnum.BayWindow)) {

    var A = HSApp.Util.Entity.getEntitiesProperty(e, (function(e) {

        return e.indent
    })),
I = R.thickness - R.frameWidth / 2,
O = R.frameWidth / 2;
if (I > O) {

    var F = {

        label: ResourceManager.getString("plugin_cornerwindow_propertybar_indent"),
        name: "indent",
        options: this._getInputOptions(g, !0, w, O, I, void 0),
        value: A  ||  0,
        controller: new V(e, ["indent"], {

            onValueChangeStart: function(t) {

                var n = l.createCommand(HSFPConstants.CommandType.ChangeWindowIndent, [e, t.detail.value]);
                l.execute(n)
            },
        onValueChanged: function(e) {

            l.receive("sliderdragmove", {

                value: e.detail.value
            })
    },
onValueChangeEnd: function(e) {

    l.receive("sliderdragend")
}
})
};
o.push({

    id: "content-manipulation-size-indent",
    parentId: "sizeCard",
    type: HSFPConstants.PropertyBarType.SliderInput,
    data: F,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode]
})
}
}
}
var B = e[0],
D = !1;
(0, d.envNeedDealCookSinkDimension)()  &&  (0, d.ContentisCookSink)(B)  &&  (D = !0);
var L = e.every((function(e) {

    return !(e instanceof S.HSCore.Model.Obstacle  ||  e instanceof S.HSCore.Model.Opening  &&  e.getHost() instanceof S.HSCore.Model.NCustomizedParametricRoof  ||  e instanceof S.HSCore.Model.Hole  &&  (e.contentType.isTypeOf(S.HSCatalog.ContentTypeEnum.SlabNiche)  ||  e.contentType.isTypeOf(S.HSCatalog.ContentTypeEnum.SlabOpening))  ||  e instanceof S.HSCore.Model.NCustomizedBeam  ||  e instanceof S.HSCore.Model.NCustomizedStructure)
}))  &&  !D,
W = (e[0].Class   == =  S.HSConstants.ModelClass.NgContent  ||  e[0].Class   == =  S.HSConstants.ModelClass.MeshContent  ||  e[0] instanceof S.HSCore.Model.Group  ||  e[0] instanceof S.HSCore.Model.NCustomizedParametricStairs)  &&  !D;
if ((L  ||  W)  &&  o.push({

    id: "positionCard",
    parentId: "content-base-property",
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    order: 40,
    label: ResourceManager.getString("plugin_propertybar_position_setting"),
    uiMode: [HSFPConstants.UIMode.layoutDesignMode]
}), L) {

var j = r.floorplan.scene.activeLayer.height;
a = {

    label: ResourceManager.getString("plugin_elevation"),
    name: "elevationInput",
    options: {

        showTunningButtons: !0,
        rules: {

            range: {

                min: 0,
                max: j,
                checkMin: g,
                checkMax: !1
            },
        positiveOnly: !0
    },
includeUnit: !0,
readOnly: p
},
controller: f,
value: c
}, o.push({

id: "content-manipulation-size-elevation",
parentId: "positionCard",
type: HSFPConstants.PropertyBarType.SliderInput,
data: a,
uiMode: [HSFPConstants.UIMode.layoutDesignMode]
})
}(B instanceof S.HSCore.Model.NCustomizedFlue  ||  B instanceof S.HSCore.Model.NCustomizedBeam  ||  B instanceof S.HSCore.Model.NCustomizedSquareColumn  ||  B instanceof S.HSCore.Model.NCustomizedCircleColumn  ||  B instanceof S.HSCore.Model.Hole  &&  !S.HSCore.Util.Content.isWallNiche(B)  &&  !S.HSCore.Util.Content.isWallOpening(B)  ||  B instanceof S.HSCore.Model.NCustomizedRiser  ||  B instanceof S.HSCore.Model.NCustomizedOutlet)  &&  o.push({

id: "positionCard",
parentId: "content-base-property",
type: HSFPConstants.PropertyBarType.SliderInput,
order: 10,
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
displayDigits: 0
},
value: B.ZRotation ? (B.ZRotation + 180) % 360 - 180 : 0,
controller: new k.ContentRotateController(B, {

    onValueChangeStart: function(e) {

        var t;
        B instanceof S.HSCore.Model.NCustomizedStructure ? t = l.createCommand(HSFPConstants.CommandType.RotateStructure, [B, "xy"]) : B instanceof S.HSCore.Model.NCustomizedBeam ? t = l.createCommand(HSFPConstants.CommandType.RotateBeam, [B, "xy"]) : B instanceof S.HSCore.Model.Hole  &&  (t = l.createCommand(HSFPConstants.CommandType.RotateHole, [B, "xy"])), l.execute(t)
    },
onValueChanged: function(e) {

    var t = (e.detail.value - B.ZRotation) % 360;
    l.receive("dragmove", {

        delta: t,
        offset: 0
    })
},
onValueChangeEnd: function(e) {

    l.receive("mouseup");
    var t = n.cmdMgr.current;
    !t  ||  t.type  ! ==   HSFPConstants.CommandType.RotateCustomizedPMInstanceModel  &&  t.type  ! ==   HSFPConstants.CommandType.RotateStructure  &&  t.type  ! ==   HSFPConstants.CommandType.RotateBeam  &&  t.type  ! ==   HSFPConstants.CommandType.RotateHole  ||  n.cmdMgr.complete()
}
})
}
}), W  &&  o.push({

id: "axis-rotation",
parentId: "positionCard",
type: HSFPConstants.PropertyBarType.AxialRotation,
uiMode: [HSFPConstants.UIMode.layoutDesignMode],
data: {

    label: ResourceManager.getString("plugin_propertybar_axial_rotation"),
    valueData: [U(e[0].XRotation, !0), U(e[0].ZRotation, !0), U(e[0].YRotation, !0)],
    labelData: [ResourceManager.getString("plugin_manuallighting_attr_axis_red"), ResourceManager.getString("plugin_manuallighting_attr_axis_blue"), ResourceManager.getString("plugin_manuallighting_attr_axis_green")],
    onValueChangeStart: function(t, a) {

        var o = "xz";
        switch (t) {

            case z.RED:
            o = "xz";
            break;
            case z.BLUE:
            o = "xy";
            break;
            case z.GREEN:
            o = "yz"
        }
    var i = l.createCommand(HSFPConstants.CommandType.RotateContent, [e[0], o, !1]);
    n.cmdMgr.execute(i)
},
onValueChanged: function(e, t) {

    if (t  &&  3   == =  t.length) {

        var a = 0;
        switch (e) {

            case z.RED:
            a = 0;
            break;
            case z.BLUE:
            a = 1;
            break;
            case z.GREEN:
            a = 2
        }
    var o = t[a];
    n.cmdMgr.receive("sliderdragmove", {

        value: o
    }), n.app.signalPropertyBarRefresh.dispatch()
}
},
onValueChangeEnd: function(e, t) {

    n.cmdMgr.receive("sliderdragend"), n.app.signalPropertyBarRefresh.dispatch()
}
}
})
}
return adskUser.liveDesignOperation  &&  E.Utils.isFurnish(e)  &&  o.push({

    id: "content-ue-point-property",
    parentId: "parameter-setting-first-level",
    label: ResourceManager.getString("plugin_propertybar_ue_point_property"),
    type: HSFPConstants.PropertyBarType.SecondLevelNode,
    items: [{

            id: "ue-mark-point-property",
            type: HSFPConstants.PropertyBarType.CheckBox,
            order: 10,
            data: {

                className: "checkbox_ue_mark_point",
                text: ResourceManager.getString("plugin_propertybar_ue_mark_point_property"),
                status: e[0].isFlagOn(S.HSCore.Model.ContentFlagEnum.uepointflag) ? CCheckBox.StatusEnum.checked : CCheckBox.StatusEnum.unchecked,
                disabled: !1,
                onClick: function(t) {

                    t.target.checked ? e[0].setFlagOn(S.HSCore.Model.ContentFlagEnum.uepointflag) : e[0].setFlagOff(S.HSCore.Model.ContentFlagEnum.uepointflag)
                }
        }
}],
order: 100,
uiMode: [HSFPConstants.UIMode.layoutDesignMode]
}), o
}
}, {

key: "_getDefaultPropertyBarItems",
value: function(e, t) {

    var n = this,
    a = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
    o = HSApp.Util.Entity.getEntityCustomizeSize(e[0].metadata);
    if (o) return this._getPartMaterialPropertyBarItems(e, t, o);
    var i = N(e),
    r = i.isScalable  ||  a,
    l = r  &&  !e.some((function(e) {

        return S.HSCore.Util.Content.isWallOpening(e)  &&  !S.HSCore.Util.Content.isWallNiche(e)
    })),
s = r  &&  !e.some((function(e) {

    return S.HSCore.Util.Content.isSlabHole(e)
})),
c = e.some((function(e) {

    return S.HSCore.Util.Content.isWallNiche(e)
})),
u = e.some((function(e) {

    return S.HSCore.Util.Content.isSlabNiche(e)
})),
p = HSApp.Util.Entity.isTypeOf(S.HSCore.Model.Group, e),
d = this.isForbidCustomizedModelProperty(e[0]);
(p  ||  d)  &&  (r = !1, l = !1, s = !1);
var g = e[0],
f = !0,
m = !1;
S.HSCore.Util.Content.isSlabNiche(g)  &&  (m = !0);
var h = new V(e, ["XScale", "XLength"], {

    onValueChangeStart: function(a) {

        n.checkMixPaintUtil()  &&  !n.MixPaintUtil.disconnectFaceGroupWithPrompt(e)  &&  n._resizeContents(NaN, B.x, e, t)
    },
onValueChanged: function(e) {

    t.receive("sliderdragmove", {

        resize: !0,
        value: e.detail.value,
        type: B.x
    }), HSApp.App.getApp().signalPropertyBarRefresh.dispatch()
},
onValueChangeEnd: function(e) {

    t.receive("sliderdragend"), HSApp.App.getApp().signalPropertyBarRefresh.dispatch()
}
}),
y = new V(e, ["YScale", "YLength"], {

    onValueChangeStart: function(a) {

        n.checkMixPaintUtil()  &&  !n.MixPaintUtil.disconnectFaceGroupWithPrompt(e)  &&  n._resizeContents(NaN, B.y, e, t)
    },
onValueChanged: function(e) {

    t.receive("sliderdragmove", {

        resize: !0,
        value: e.detail.value,
        type: B.y
    })
},
onValueChangeEnd: function(e) {

    t.receive("sliderdragend")
}
}),
v = new V(e, ["ZScale", "ZLength"], {

    onValueChangeStart: function(a) {

        n.checkMixPaintUtil()  &&  !n.MixPaintUtil.disconnectFaceGroupWithPrompt(e)  &&  n._resizeContents(NaN, B.z, e, t)
    },
onValueChanged: function(e) {

    t.receive("sliderdragmove", {

        resize: !0,
        value: e.detail.value,
        type: B.z
    })
},
onValueChangeEnd: function(e) {

    t.receive("sliderdragend")
}
});
this.controllers.push(h), this.controllers.push(y), this.controllers.push(v);
var C = {

    sliderInputOptions: [{

            label: ResourceManager.getString("plugin_scalecontent_width"),
            name: "width",
            options: this._getInputOptions(f, m, r, i.minSize.x, i.maxsize.x, void 0),
            value: i.x,
            controller: h
        }, {

        label: ResourceManager.getString("plugin_scalecontent_depth"),
        name: "length",
        options: this._getInputOptions(f, m, l, i.minSize.y, i.maxsize.y, c),
        value: i.y,
        controller: y
    }, {

    label: ResourceManager.getString("plugin_scalecontent_height"),
    name: "height",
    options: this._getInputOptions(f, m, s, i.minSize.z, i.maxsize.z, u),
    value: i.z,
    controller: v
}],
lockBtnOption: void 0,
proportionalOption: void 0
};
return C
}
}, {

key: "_getStairPropertyBarItems",
value: function(e, t) {

    var n = this,
    a = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
    o = e[0],
    i = !0,
    r = !0,
    l = N(e).isScalable  ||  a,
    s = S.HSCore.Model.ParametricStairPropertyTypeEnum,
    c = this.getPropertyValue(e[0], s.WIDTH),
    u = this.getPropertyValue(e[0], s.LENGTH),
    p = this.getPropertyValue(e[0], s.HEIGHT),
    d = this.getPropertyValue(e[0], s.WIDTH, "minMax"),
    g = this.getPropertyValue(e[0], s.LENGTH, "minMax"),
    f = this.getPropertyValue(e[0], s.HEIGHT, "minMax"),
    m = o.parameters.stairsType,
    h = m   == =  S.HSCore.Model.ParametricStairTypeEnum.DOUBLE_RUN_HALF_TURN_STAIRS  ||  m   == =  S.HSCore.Model.ParametricStairTypeEnum.DOUBLE_RUN_QUARTER_TURN_STAIRS  ||  m   == =  S.HSCore.Model.ParametricStairTypeEnum.SPIRAL_STAIRS,
    y = m   == =  S.HSCore.Model.ParametricStairTypeEnum.DOUBLE_RUN_STRAIGHT_STAIRS  ||  m   == =  S.HSCore.Model.ParametricStairTypeEnum.DOUBLE_RUN_HALF_TURN_STAIRS  ||  m   == =  S.HSCore.Model.ParametricStairTypeEnum.DOUBLE_RUN_QUARTER_TURN_STAIRS  ||  m   == =  S.HSCore.Model.ParametricStairTypeEnum.SPIRAL_STAIRS,
    v = new W(e, "width", {

        onValueChangeStart: function(a) {

            n._resizeContents(NaN, B.x, e, t)
        },
    onValueChanged: function(e) {

        t.receive("sliderdragmove", {

            resize: !0,
            value: e.detail.value,
            type: B.x
        }), n.app.signalPropertyBarRefresh.dispatch()
},
onValueChangeEnd: function(e) {

    t.receive("sliderdragend"), n.app.signalPropertyBarRefresh.dispatch()
}
}),
C = new W(e, "length", {

    onValueChangeStart: function(a) {

        n._resizeContents(NaN, B.y, e, t)
    },
onValueChanged: function(e) {

    t.receive("sliderdragmove", {

        resize: !0,
        value: e.detail.value,
        type: B.y
    }), n.app.signalPropertyBarRefresh.dispatch()
},
onValueChangeEnd: function(e) {

    t.receive("sliderdragend"), n.app.signalPropertyBarRefresh.dispatch()
}
}),
_ = new W(e, "height", {

    onValueChangeStart: function(a) {

        n._resizeContents(NaN, B.z, e, t)
    },
onValueChanged: function(e) {

    t.receive("sliderdragmove", {

        resize: !0,
        value: e.detail.value,
        type: B.z
    }), n.app.signalPropertyBarRefresh.dispatch()
},
onValueChangeEnd: function(e) {

    t.receive("sliderdragend", {

        value: e.detail.value,
        type: B.z
    }), n.app.signalPropertyBarRefresh.dispatch()
}
});
return {

    sliderInputOptions: [{

            label: ResourceManager.getString("plugin_scalecontent_width"),
            name: "width",
            options: this._getInputOptions(i, r, l  &&  !h, d[0] / 1e3, d[1] / 1e3, !1),
            value: c / 1e3 * o.XScale,
            controller: v
        }, {

        label: ResourceManager.getString("plugin_scalecontent_depth"),
        name: "length",
        options: this._getInputOptions(i, r, l  &&  !y, g[0] / 1e3, g[1] / 1e3, !1),
        value: u / 1e3 * o.YScale,
        controller: C
    }, {

    label: ResourceManager.getString("plugin_scalecontent_height"),
    name: "height",
    options: this._getInputOptions(i, r, l, f[0] / 1e3, f[1] / 1e3, !1),
    value: p / 1e3 * o.ZScale,
    controller: _
}],
lockBtnOption: void 0,
proportionalOption: void 0
}
}
}, {

key: "getPropertyValue",
value: function(e, t, n) {

    var a = e.getPropertyMap();
    if (a) {

        var o = a.get(t);
        return o ? o[n  ||  "value"] : ""
    }
}
}, {

key: "_getPartMaterialPropertyBarItems",
value: function(e, t, n) {

    var a = this,
    o = n.ySize,
    i = n.zSize,
    r = n.xSize,
    l = n.step,
    s = e[0],
    c = N(e),
    u = e[0]  &&  e[0].isScalable,
    p = u  &&  !e.some((function() {

        return u  &&  !(null  !=  r  &&  r.isScalable)
    })),
d = u  &&  !e.some((function() {

    return u  &&  !(null  !=  o  &&  o.isScalable)
})),
g = u  &&  !e.some((function() {

    return u  &&  !(null  !=  i  &&  i.isScalable)
})),
f = new V(e, ["XScale", "XLength"], {

    onValueChangeStart: function(n) {

        a.checkMixPaintUtil()  &&  !a.MixPaintUtil.disconnectFaceGroupWithPrompt(e)  &&  a._resizeContents(NaN, B.x, e, t)
    },
onValueChanged: function(e) {

    var n = (0, b.getNumberWithStep)(e.detail.value, l, r.range);
    t.receive("sliderdragmove", {

        resize: !0,
        value: n,
        type: B.x
    })
},
onValueChangeEnd: function(e) {

    t.receive("sliderdragend"), HSApp.App.getApp().signalPropertyBarRefresh.dispatch()
}
}),
m = new V(e, ["YScale", "YLength"], {

    onValueChangeStart: function(n) {

        a.checkMixPaintUtil()  &&  !a.MixPaintUtil.disconnectFaceGroupWithPrompt(e)  &&  a._resizeContents(NaN, B.y, e, t)
    },
onValueChanged: function(e) {

    var n = (0, b.getNumberWithStep)(e.detail.value, l, o.range);
    t.receive("sliderdragmove", {

        resize: !0,
        value: n,
        type: B.y
    })
},
onValueChangeEnd: function(e) {

    t.receive("sliderdragend"), a.app.signalPropertyBarRefresh.dispatch()
}
}),
h = new V(e, ["ZScale", "ZLength"], {

    onValueChangeStart: function(n) {

        a.checkMixPaintUtil()  &&  !a.MixPaintUtil.disconnectFaceGroupWithPrompt(e)  &&  a._resizeContents(NaN, B.z, e, t)
    },
onValueChanged: function(e) {

    var n = (0, b.getNumberWithStep)(e.detail.value, l, i.range);
    t.receive("sliderdragmove", {

        resize: !0,
        value: n,
        type: B.z
    })
},
onValueChangeEnd: function(e) {

    t.receive("sliderdragend"), HSApp.App.getApp().signalPropertyBarRefresh.dispatch()
}
});
return this.controllers.push(f), this.controllers.push(m), this.controllers.push(h), {

    sliderInputOptions: [{

            label: ResourceManager.getString("plugin_scalecontent_length"),
            name: "width",
            options: this._getInputOptions(!0, !0, p, r.range.min, r.range.max, !0, void 0),
            value: c.x  ||  s.XLength,
            lengthStep: Math.pow(10, 3) * l,
            controller: f
        }, {

        label: ResourceManager.getString("plugin_scalecontent_width"),
        name: "length",
        options: this._getInputOptions(!0, !0, d, o.range.min, o.range.max, !0, void 0),
        value: c.y  ||  s.YLength,
        lengthStep: Math.pow(10, 3) * l,
        controller: m
    }, {

    label: ResourceManager.getString("plugin_scalecontent_height"),
    name: "height",
    options: this._getInputOptions(!0, !0, g, i.range.min, i.range.max, !0, void 0),
    value: c.z  ||  s.ZLength,
    lengthStep: Math.pow(10, 3) * l,
    controller: h
}],
lockBtnOption: void 0,
proportionalOption: void 0
}
}
}, {

key: "_getOpeningPropertyBarItems",
value: function(e, t) {

    var n = this,
    a = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2],
    o = e[0].metadata.contentType,
    i = N(e),
    r = i.isScalable;
    return o.isTypeOf(S.HSCatalog.ContentTypeEnum.AirConditionHoleOpening) ? {

        sliderInputOptions: [{

                label: ResourceManager.getString("plugin_scaleopening_diameter"),
                name: "width",
                options: this._getInputOptions(!0, !1, !r, i.minSize.x, .2, void 0, void 0),
                value: i.x,
                controller: {

                    onValueChanged: function(a) {

                        n._resizeContents(a.detail.value, B.x, e, t), n._resizeContents(a.detail.value, B.z, e, t)
                    }
            }
    }]
} : this._getDefaultPropertyBarItems(e, t, !0, a)
}
}, {

key: "_getFixedThicknessPropertyBarItems",
value: function(e, t) {

    var n = this,
    a = N(e),
    o = a.isScalable,
    i = new V(e, ["XScale", "XLength"], {

        onValueChanged: function(a) {

            n._resizeContents(a.detail.value, B.x, e, t)
        }
});
return this.controllers.push(i), {

    sliderInputOptions: [{

            label: ResourceManager.getString("plugin_scalecontent_curtain_length"),
            name: "length",
            options: this._getInputOptions(true, false, o, a.minSize.x, void 0, void 0),
            value: a.x,
            controller: i
        }, {

        label: ResourceManager.getString("plugin_scalecontent_thickness"),
        name: "thickness",
        options: F.set("readOnly", !0).toJS(),
        value: a.y
    }, {

    label: ResourceManager.getString("plugin_scalecontent_height"),
    name: "height",
    options: this._getInputOptions(true, false, o, a.minSize.z, void 0, void 0),
    value: a.z,
    controller: {

        onValueChanged: function(a) {

            n._resizeContents(a.detail.value, B.z, e, t)
        }
}
}]
}
}
}, {

key: "unlockDim",
value: function(e) {

    var t = this,
    n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : void 0,
    a = e[0],
    o = a  &&  a.isScalable;
    if (void 0  ! ==   n  &&  (o = n), !a.contentType  ||  !a.contentType.isTypeOf(S.HSCatalog.ContentTypeEnum.ext_SoftCloth)) return {

        className: "model-unlock-dimension",
        text: ResourceManager.getString("plugin_propertybar_edit_model_size_button_label"),
        disabled: o,
        onClick: function() {

            a.isScalable = !o;
            var i = HSApp.App.getApp();
            if (i.selectionManager.unselect(a), i.selectionManager.select(a), i.signalContextualtoolRefresh.dispatch(), !1   == =  n)
            for (var r = e[0].toFlatMemberList(), l = r.length, s = 0; s < l; s++) r[s]  &&  !1   == =  r[s].isScalable  &&  (r[s].isScalable = !0);
            o  ||  (a instanceof S.HSCore.Model.Group  &&  (a.setFlagOn(S.HSCore.Model.ContentFlagEnum.ProportionsLocked, !1), a.setFlagOn(S.HSCore.Model.ContentFlagEnum.LengthWidthLocked, !1)), a.Class  ! ==   S.HSConstants.ModelClass.MeshContent  &&  t.showLiveHintForUnlockModel()), t._addLog({

                actionType: "unlockDimension",
                description: "解锁尺寸",
                type: "content"
            })
    }
}
}
}, {

key: "_getProportionsLockBtn",
value: function(e) {

    var t = this,
    n = !1;
    return (e[0] instanceof S.HSCore.Model.CustomizedPMInstanceModel  ||  S.HSCore.Util.Content.isDiy1Content(e[0]))  &&  (e[0].setFlagOn(S.HSCore.Model.ContentFlagEnum.ProportionsLocked), n = !0), {

        className: "checkbox_lock_scale",
        checked: !!HSApp.Util.Entity.getEntitiesProperty(e, (function(e) {

            return e.isFlagOn(S.HSCore.Model.ContentFlagEnum.ProportionsLocked)
        })),
    tooltip: ResourceManager.getString("plugin_scalecontent_su"),
    showTooltip: !!e[0].isScalable  &&  !n,
    text: ResourceManager.getString("plugin_scalecontent_su"),
    disabled: !HSApp.Util.Entity.getEntitiesProperty(e, (function(e) {

        return e.isScalable
    }))  ||  e.some((function(e) {

    return e instanceof S.HSCore.Model.CustomizedPMInstanceModel
})),
onChange: function(n) {

    n ? e.forEach((function(e) {

        e.setFlagOn(S.HSCore.Model.ContentFlagEnum.ProportionsLocked), e.setFlagOn(S.HSCore.Model.ContentFlagEnum.LengthWidthLocked)
    })) : e.forEach((function(e) {

    e.setFlagOff(S.HSCore.Model.ContentFlagEnum.ProportionsLocked), e.setFlagOff(S.HSCore.Model.ContentFlagEnum.LengthWidthLocked)
}));
var a = t.app.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar);
a  &&  a.update(), t._addLog({

    actionType: "scaleContent",
    description: "等比缩放",
    entities: e
})
}
}
}
}, {

key: "cleanControllers",
value: function() {

    this.controllers.forEach((function(e) {

        e.deactive()
    })), this.controllers.length = 0
}
}, {

key: "showLiveHintForUnlockModel",
value: function() {

    !0  ! ==   O.get("unlock_model_can_not_buy_product")  &&  "fp"  ! ==   HSApp.Config.TENANT  &&  LiveHint.show(ResourceManager.getString("plugin_propertybar_unlock_model_livehint_can_not_bug"), void 0, (function() {

        LiveHint.hide(), O.set("unlock_model_can_not_buy_product", !0)
    }), {

    canclose: !0
})
}
}, {

key: "checkMixPaintUtil",
value: function() {

    return !!this.MixPaintUtil  ||  (this.MixPaintUtil = HSApp.PaintPluginHelper.Util.MixPaintUtil, !!this.MixPaintUtil)
}
}, {

key: "_isElevationReadOnly",
value: function(e) {

    return !!e.some((function(e) {

        return S.HSCore.Util.Content.isSlabOpening(e)
    }))  ||  HSApp.App.getApp().is3DViewActive()  &&  e.some((function(e) {

    return e instanceof S.HSCore.Model.Beam  ||  e instanceof S.HSCore.Model.NCustomizedBeam
}))
}
}, {

key: "isForbidCustomizedModelProperty",
value: function(e) {

    return e instanceof S.HSCore.Model.CustomizedFeatureModel  ||  e instanceof S.HSCore.Model.NCustomizedFeatureModel  &&  !(e instanceof S.HSCore.Model.NCustomizedParametricStairs)  ||  e instanceof S.HSCore.Model.CustomizedModel  &&  e.contentType.isTypeOf(S.HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  &&  this.isCustomizedFeaturenModelEnv()
}
}, {

key: "isCustomizedFeaturenModelEnv",
value: function() {

    return HSApp.App.getApp().environmentManager.isWallCeilingPlatformEnv()
}
}, {

key: "_getInputOptions",
value: function(e, t, n, a, o, i) {

    return F.withMutations((function(r) {

        r.setIn(["rules", "range", "checkMin"], e).setIn(["rules", "range", "checkMax"], t).set("readOnly", !n).setIn(["rules", "range", "min"], a).setIn(["rules", "range", "max"], o).set("maxCheck", i)
    })).toJS()
}
}, {

key: "_applyParamsToSameOpening",
value: function(e) {

    var t = HSApp.App.getApp().cmdManager,
    n = e  &&  e[0],
    a = t.createCommand(HSFPConstants.CommandType.ApplyParamsToAllOpening, [n]);
    t.execute(a), t.complete(a)
}
}, {

key: "_moveContent",
value: function(e, t, n) {

    if (!isNaN(e))
    if (n.current  &&  n.current.type  ! ==   HSFPConstants.CommandType.SmartReplaceContent  &&  n.cancel(), t.some((function(e) {

        return e instanceof S.HSCore.Model.CustomizedPMInstanceModel
    }))) {

    if (1   == =  t.length  &&  t[0] instanceof S.HSCore.Model.CustomizedPMInstanceModel) {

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
1   == =  t.length ? (o = t[0] instanceof S.HSCore.Model.Opening  ||  t[0] instanceof S.HSCore.Model.ParametricOpening ? HSFPConstants.CommandType.MoveOpening : HSFPConstants.CommandType.MoveContent, i = t[0]) : t[0] instanceof S.HSCore.Model.Opening  ||  t[0] instanceof S.HSCore.Model.ParametricOpening ? (o = HSFPConstants.CommandType.MoveOpening, i = t[0]) : (o = HSFPConstants.CommandType.MoveContent, i = t);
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

    var o, i = {
    };
i[t] = e, isNaN(e)  &&  (i = void 0), n[0] instanceof S.HSCore.Model.Opening  ||  n[0] instanceof S.HSCore.Model.ParametricOpening ? (o = a.createCommand(HSFPConstants.CommandType.MoveOpening, [n[0]]), a.execute(o), a.receive("resize", i)) : (o = a.createCommand(HSFPConstants.CommandType.ResizeContents, [n, i, d.getResizeRequestType]), a.execute(o)), void 0  ! ==   i  &&  a.complete(o)
}
}, {

key: "_changeGroupTitle",
value: function(e, t) {

    if (e  ! ==   t.displayName) {

        var n = this.app.transManager,
        a = n.createRequest(HSFPConstants.RequestType.RenameContent, [t, e]);
        n.commit(a)
    }
this.app.signalPropertyBarRefresh.dispatch()
}
}, {

key: "isSmartCustomizedModelOrMolding",
value: function(e) {

    if (!e  ||  0   == =  e.length  ||  !e[0].contentType) return !1;
    var t = this.app.selectionManager.selected(!0);
    if (!t.length) return !1;
    var n = this.app.activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedCeilingModel  ||  this.app.activeEnvironmentId   == =  HSFPConstants.Environment.NCustomizedCeilingModel,
    a = e[0].contentType.isTypeOf(S.HSCatalog.ContentTypeEnum.SmartCustomizedCeiling);
    if (n  &&  a) return !0;
    if (t[0].instanceOf(S.HSConstants.ModelClass.CustomizedModelMolding)) {

        var o = t[0].moldingId,
        i = o  &&  o.includes("manualAddMolding"),
        r = e[0].getUniqueParent();
        if (r  &&  r.contentType.isTypeOf(S.HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)  &&  o  &&  !i) return !0
    }
return !1
}
}, {

key: "isCustomizedMolding",
value: function(e) {

    if (!e  ||  0   == =  e.length  ||  !e[0].contentType) return !1;
    var t = this.app.selectionManager.selected(!0);
    if (!t.length  ||  !t[0].instanceOf(S.HSConstants.ModelClass.CustomizedModelMolding)) return !1;
    var n = t[0].moldingId,
    a = e[0].getUniqueParent(),
    o = a  &&  a.contentType.isTypeOf(S.HSCatalog.ContentTypeEnum.SmartCustomizedCeiling),
    i = n  &&  n.includes("manualAddMolding");
    return !!(a  &&  a instanceof S.HSCore.Model.CustomizedModel  &&  !o  &&  n)  ||  i
}
}, {

key: "isNCustomizedMolding",
value: function(e) {

    if (!e  ||  0   == =  e.length  ||  !e[0].contentType) return !1;
    var t = this.app.selectionManager.selected(!0);
    if (!t.length  ||  !t[0].instanceOf(S.HSConstants.ModelClass.NCustomizedModelMolding)) return !1;
    var n = t[0].moldingId,
    a = e[0].getUniqueParent(),
    o = a  &&  a.contentType.isTypeOf(S.HSCatalog.ContentTypeEnum.SmartCustomizedPMCeiling)  &&  n  &&  n.includes("parametricCeilingAddMolding"),
    i = a instanceof S.HSCore.Model.NCustomizedFeatureModel  &&  n  &&  n.includes("manualAddMolding");
    return !(!o  &&  !i)
}
}, {

key: "_recoverCeilingParameter",
value: function(e) {

    var t = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedFeatureModel);
    t  &&  e  &&  e.length > 0  &&  t.doAction("recoverCeilingParameter", e[0])
}
}, {

key: "_recoverCustomizedMoldingParameter",
value: function(e) {

    if (e  &&  e.length > 0) {

        var t = e[0],
        n = this.app.selectionManager.selected(!0);
        if (!n.length  ||  !n[0].instanceOf(S.HSConstants.ModelClass.CustomizedModelMolding)) return;
        var a = n[0],
        o = a.moldingId,
        i = a.getParameters();
        if (i  &&  -1   == =  i.error  &&  i.profileData) {

            var r = this.app.cmdManager,
            l = r.createCommand(HSFPConstants.CommandType.EditCustomizedMolding, [t.getUniqueParent(), o]),
            s = i.profileData.profileSizeX,
            c = i.profileData.profileSizeY;
            r.execute(l), r.receive("ceilingchangebegin"), r.receive("ceilingchanging", {

                profileWidth: s,
                profileHeight: c,
                offsetX: 0,
                offsetY: 0,
                flipHorizontal: !1,
                flipNormal: !1
            }), r.receive("ceilingchangeend"), r.complete()
    }
}
}
}, {

key: "_recoverNCustomizedMoldingParameter",
value: function(e) {

    if (e  &&  e.length > 0) {

        var t = e[0],
        n = this.app.selectionManager.selected(!0);
        if (!n.length  ||  !n[0].instanceOf(S.HSConstants.ModelClass.NCustomizedModelMolding)) return;
        var a = n[0],
        i = a.getUniqueParent(),
        r = a.path,
        l = HSApp.Util.NCustomizedFeatureModel.getCoedgesPosition(r, i),
        s = {

            flip: 2   == =  l,
            flipHorizontal: !1,
            flipVertical: 2   == =  l,
            offsetX: 2   == =  l ? a.metadata.profileSizeY : 0
        },
    c = {

        profileHeight: t.YLength,
        profileWidth: t.XLength,
        offsetX: s.offsetX,
        offsetY: 0,
        flipHorizontal: s.flipHorizontal,
        flipVertical: s.flipVertical
    },
u = [a];
i.contentType.isTypeOf(S.HSCatalog.ContentTypeEnum.SmartCustomizedPMCeiling)  &&  JSON.parse(i.metadata.parametricMeta).parametricCeilingType   == =  S.HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.GridCeiling  &&  a.moldingId.includes("parametricCeilingAddMolding")  &&  (u = i.getAllParametricSelfMoldings());
var p = this.app.cmdManager,
d = p.createCommand(HSFPConstants.CommandType.EditNCustomizedMolding, [u]);
p.execute(d), p.receive("onParametersChangeEnd", function(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? R(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : R(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}({
}, c)), p.complete()
}
}
}, {

key: "_recoverMoldingParameter",
value: function(e) {

    if (e  &&  e.length > 0) {

        var t = e[0],
        n = this.app.cmdManager;
        this._launchCmd(n, HSFPConstants.CommandType.ChangeMoldingWidth, t), n.receive("changeWidth", t.XLength), n.complete(), this._launchCmd(n, HSFPConstants.CommandType.ChangeMoldingHeight, t), n.receive("changeHeight", t.YLength), n.complete()
    }
}
}, {

key: "_launchCmd",
value: function(e, t, n) {

    var a = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : void 0,
    o = arguments.length > 4  &&  void 0  ! ==   arguments[4] ? arguments[4] : void 0,
    i = arguments.length > 5  &&  void 0  ! ==   arguments[5] ? arguments[5] : void 0,
    r = e.createCommand(t, [n, a, o, i]);
    return e.execute(r), r
}
}, {

key: "setDefaultScale",
value: function(e) {

    var t, a = this.app.cmdManager,
    o = this.app.transManager,
    i = o.startSession(),
    r = e[0],
    l = {

        x: r.metadata.XLength,
        y: r.metadata.YLength,
        z: r.metadata.ZLength,
        v: 0
    };
if (r.instanceOf(S.HSConstants.ModelClass.NgOpening)) {

    var s = r.getHost();
    s  &&  s.instanceOf(S.HSConstants.ModelClass.NgWall)  &&  s.__width  &&  (l.y = s.__width)
}
if (HSApp.Util.Entity.isTypeOf(S.HSCore.Model.CustomizedModel, e)  &&  (l.x = r.initialXLength, l.y = r.initialYLength, l.z = r.initialZLength), this._resetLockedStatus(e), HSApp.Util.Entity.isTypeOf(S.HSCore.Model.Group, e))
for (var c = e[0].toFlatMemberList(), u = c.length, p = 0; p < u; p++) c[p]  &&  c[p].metadata  &&  void 0  ! ==   c[p].metadata.isScalable  &&  (c[p].isScalable = c[p].metadata.isScalable);
else r.isScalable = r.metadata.isScalable;
if (r instanceof S.HSCore.Model.Opening  ||  r instanceof S.HSCore.Model.ParametricOpening) t = a.createCommand(HSFPConstants.CommandType.MoveOpening, [r]), a.execute(t), a.receive("resize", {

    x: l.x,
    y: l.y,
    z: l.z,
    archHeight: 0
});
else if (r  &&  this._isCustomizationContent(r)) {

    var d = S.HSCore.Util.Object.getValueByPaths(["IHomeEditorConstants", "RequestType", "ResetCabinetSize"], n.g),
    g = o.createRequest(d, [r, l]);
    o.commit(g)
} else if (r instanceof S.HSCore.Model.NCustomizedParametricStairs)
for (var f = null  ==  r ? void 0 : r.getDefaultPropertyValueMap(), m = S.HSCore.Model.ParametricStairPropertyTypeEnum, h = 0, y = [m.WIDTH, m.LENGTH, m.HEIGHT]; h < y.length; h++) {

    var v = y[h],
    C = f.get(v);
    if (void 0  ! ==   C) {

        var _ = a.createCommand(HSFPConstants.CommandType.ChangeParametricStairProperty, [r, v, C]);
        a.execute(_), a.complete(_)
    }
} else {

var b = a.createCommand(HSFPConstants.CommandType.ResizeContents, [e, l, this.getResizeRequestType, !1]);
a.execute(b), a.complete(b)
}
var M = this.getEntityDefaultHeight(e[0]);
if (!t  ||  r.getHost() instanceof S.HSCore.Model.NCustomizedParametricRoof) {

    var P = a.createCommand(HSFPConstants.CommandType.MoveContent, [e[0], {

            x: e[0].x,
            y: e[0].y,
            z: M
        }]);
a.execute(P)
} else a.receive("moveto", {

position: {

    x: r.x,
    y: r.y,
    z: M
}
}), a.complete(t);
var x = a.createCommand(HSFPConstants.CommandType.RotateContent, [e[0], "", !1]);
a.execute(x), a.receive("reset"), i.commit(), this.app.selectionManager.unselect(r), this.app.selectionManager.select(r)
}
}, {

key: "_resetLockedStatus",
value: function(e) {

    HSApp.Util.Entity.getEntitiesProperty(e, (function(e) {

        return e.isFlagOn(S.HSCore.Model.ContentFlagEnum.ProportionsLocked)
    }))  &&  e.forEach((function(e) {

    e.setFlagOff(S.HSCore.Model.ContentFlagEnum.ProportionsLocked), e.setFlagOff(S.HSCore.Model.ContentFlagEnum.LengthWidthLocked)
}))
}
}, {

key: "_isCustomizationContent",
value: function(e) {

    return e instanceof S.HSCore.Model.DAssembly  ||  e instanceof S.HSCore.Model.DContent
}
}, {

key: "getResizeRequestType",
value: function() {

    return HSFPConstants.RequestType.ResizeContent
}
}, {

key: "replaceNCustomizedMoldingType",
value: function(e) {

    var t;
    null   == =  (t = this.nCustomizedModelMoldingPropertyBarHandler)  ||  void 0   == =  t  ||  t.replaceNCustomizedMoldingType(e)
}
}, {

key: "replaceCustomizedMoldingType",
value: function(e, t) {

    var n;
    null   == =  (n = this.customizedMoldingPropertyBarHandler)  ||  void 0   == =  n  ||  n.replaceCustomizedMoldingType(e, t)
}
}, {

key: "_getMultiSelectedPropertyBarItems",
value: function(e) {

    var t = this,
    n = this.app.cmdManager,
    a = this.app.floorplan.scene.activeLayer.height,
    o = e.sort((function(e, t) {

        return e.z - t.z
    }))[0].z,
i = {

    id: "content-manipulation-size-elevation",
    parentId: "positionCard",
    type: HSFPConstants.PropertyBarType.SliderInput,
    data: {

        label: ResourceManager.getString("plugin_elevation"),
        name: "elevationInput",
        options: {

            showTunningButtons: !0,
            rules: {

                range: {

                    min: 0,
                    max: a,
                    checkMin: !0,
                    checkMax: !1
                },
            positiveOnly: !0
        },
    includeUnit: !0
},
value: o,
onValueChange: function(t) {

    var a, o, i = {

        keepRelativePosition: !0,
        position: {

            z: null  ! ==   (a = null  ==  t  ||  null   == =  (o = t.detail)  ||  void 0   == =  o ? void 0 : o.value)  &&  void 0  ! ==   a ? a : 0
        },
    key: {

        ctrl: !1
    }
},
r = n.createCommand(HSFPConstants.CommandType.MoveContents, [e]);
n.execute(r), n.receive("moveto", i), n.complete()
},
onValueChangeEnd: function() {

    n.complete()
}
},
uiMode: [HSFPConstants.UIMode.layoutDesignMode]
},
r = {

    id: "axis-rotation",
    parentId: "positionCard",
    type: HSFPConstants.PropertyBarType.AxialRotation,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    data: {

        label: ResourceManager.getString("plugin_propertybar_axial_rotation"),
        valueData: [U(0, !0), U(0, !0), U(0, !0)],
        labelData: [ResourceManager.getString("plugin_manuallighting_attr_axis_red"), ResourceManager.getString("plugin_manuallighting_attr_axis_blue"), ResourceManager.getString("plugin_manuallighting_attr_axis_green")],
        onValueChangeStart: function(a, o) {

            var i = "xz";
            switch (a) {

                case z.RED:
                i = "xz";
                break;
                case z.BLUE:
                i = "xy";
                break;
                case z.GREEN:
                i = "yz"
            }
        var r = n.createCommand(HSFPConstants.CommandType.RotateContents, [e, i, !1]);
        t.cmdMgr.execute(r)
    },
onValueChanged: function(e, n) {

    if (n  &&  3   == =  n.length) {

        var a = 0;
        switch (e) {

            case z.RED:
            a = 0;
            break;
            case z.BLUE:
            a = 1;
            break;
            case z.GREEN:
            a = 2
        }
    var o = n[a];
    t.cmdMgr.receive("drag_move", {

        value: o
    })
}
},
onValueChangeEnd: function(e, n) {

    t.cmdMgr.receive("drag_end")
}
}
};
return [{

        id: "positionCard",
        parentId: "content-base-property",
        type: HSFPConstants.PropertyBarType.ThirdLevelNode,
        order: 40,
        label: ResourceManager.getString("plugin_propertybar_position_setting"),
        uiMode: [HSFPConstants.UIMode.layoutDesignMode]
    }, i, r]
}
}, {

key: "_isProductContent",
value: function(e) {

    if (!(e instanceof S.HSCore.Model.Content)) return !1;
    var t = S.HSCore.Util.Content;
    return !(e instanceof S.HSCore.Model.NCustomizedFeatureModel  ||  t.isDIYContent(e)  ||  t.isCustomizationEntity(e)  ||  t.isOpening(e)  ||  t.isCustomizedFeatureModel(e)  ||  t.isStructure(e)  ||  t.isGenerateModel(e))
}
}, {

key: "_onRestoreMultiSelected",
value: function() {

    var e = this,
    t = this.app.selectionManager.selected();
    return function() {

        var n = e.app.cmdManager,
        a = e.app.transManager.startSession();
        t.forEach((function(t) {

            var a = {

                keepRelativePosition: !0,
                position: {

                    z: e.getEntityDefaultHeight(t)
                },
            key: {

                ctrl: !1
            }
    },
o = n.createCommand(HSFPConstants.CommandType.MoveContent, [t]);
n.execute(o), n.receive("moveto", a), n.complete();
var i = n.createCommand(HSFPConstants.CommandType.RotateContent, [t, "", !1]);
n.execute(i), n.receive("reset"), n.complete()
})), a.commit(), e.app.selectionManager.unselect(t), e.app.selectionManager.select(t)
}
}
}])
}()
}
